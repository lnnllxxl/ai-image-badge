(() => {
  const t = (key, fallback, substitutions) => globalThis.AiImageBadgeI18n?.t(key, fallback, substitutions) || fallback;
  function localModelName(result) {
    return result?.analysis?.localModelLabel || t("localModel", "ローカル画像モデル");
  }

  function modelMethod(result) {
    switch (result.basis) {
      case "multiple-signals":
        return t("methodAux", `${localModelName(result)}＋補助解析`, [localModelName(result)]);
      case "explicit-metadata":
        return t("generatedMetadata", "生成AIメタデータ");
      case "openai-provenance":
        return t("officialApi", "OpenAIのContent Provenance API");
      default:
        return localModelName(result);
    }
  }

  function difficultMethod(result) {
    if (result.unavailable) return t("imageUnavailable", "画像取得不能（判定未完了）");
    if (result.c2paDetected) return t("c2paUnconfirmed", "C2PA（生成AI由来の記録を未確認）");
    switch (result.basis) {
      case "pixel-plus-frequency":
        return t("methodFrequency", `${localModelName(result)}＋周波数・ノイズ解析`, [localModelName(result)]);
      case "pixel-model":
        return localModelName(result);
      default:
        return t("combinedAssessment", "総合判定");
    }
  }

  function localModelScore(result) {
    const probability = result?.analysis?.pixelProbability;
    if (!Number.isFinite(probability)) {
      return t("scoreUnavailable", "未取得（ローカルモデル未実行または解析不能）");
    }
    return t("modelScore", `${localModelName(result)}／生成AIらしさ ${Math.round(probability * 100)}%`, [localModelName(result), Math.round(probability * 100)]);
  }

  function getBadgePresentation(result = {}) {
    const status = result.status === "confirmed"
      ? "confirmed"
      : result.status === "likely"
        ? "likely"
        : "undetermined";
    const c2paDetected = Boolean(result.c2paDetected);
    const synthIdDetected = Boolean(result.synthIdDetected);
    const openAiProvenance = result.basis === "openai-provenance";
    const c2paConfirmsAi = c2paDetected && status === "confirmed" && (
      openAiProvenance || result.basis === "explicit-metadata"
    );

    if (synthIdDetected) {
      return {
        kind: "confirmed",
        text: t("badgeSynthId", "AI【SynthID】"),
        method: t("synthIdMethod", "OpenAI SynthID（OpenAIのContent Provenance API）"),
        heading: c2paDetected
          ? t("synthIdC2paHeading", "AI画像と判定しました（SynthIDと信頼済みC2PAを検出）")
          : t("synthIdHeading", "AI画像と判定しました（SynthIDを検出）")
      };
    }

    if (c2paConfirmsAi) {
      return {
        kind: "confirmed",
        text: t("badgeC2pa", "AI【C2PA】"),
        method: openAiProvenance
          ? t("trustedC2paMethod", "信頼済みC2PA（OpenAIのContent Provenance API）")
          : "C2PA / Content Credentials",
        heading: t("c2paHeading", "AI画像と判定しました（C2PAに生成AI由来の記録を検出）")
      };
    }

    if (status === "confirmed") {
      return {
        kind: status,
        text: t("badgeModel", "AI【モデル判定】"),
        method: modelMethod(result),
        heading: t("aiHeading", "AI画像と判定しました")
      };
    }

    if (status === "likely" || result.unavailable || c2paDetected) {
      return {
        kind: "likely",
        text: c2paDetected ? t("badgeMaybeC2pa", "AIかも【C2PA】") : t("badgeMaybe", "AIかも"),
        method: difficultMethod(result),
        heading: t("maybeHeading", "AIかどうかの判定が難しい画像です")
      };
    }

    return {
      kind: status,
      text: t("badgeNonAi", "非生成かも"),
      method: t("noAiMethod", "総合判定（生成AIの根拠なし）"),
      heading: t("nonAiHeading", "非生成の可能性が高い画像です"),
      localScore: localModelScore(result)
    };
  }

  function getDebugReport(result) {
    const debug = result.debug || {};
    const times = debug.timings || {};
    const analysis = result.analysis || {};
    const diagnostic = result.diagnostic || {};
    const demo = Boolean(diagnostic.testFixture);
    const skipped = t("debugSkipped", "未実行");
    const failed = t("debugFailed", "取得失敗");
    const noMatch = t("debugNoMatch", "該当なし");
    const cached = t("debugCached", "キャッシュ");
    const detected = t("debugDetected", "検出");
    const percent = (value) => Number.isFinite(value) ? `${Math.round(value * 1000) / 10}%` : "—";
    const duration = (ms) => Number.isFinite(ms) ? `${ms.toFixed(1)} ms` : "—";
    function measuredScore(score, stage) {
      if (Number.isFinite(score)) return percent(score);
      return times[stage] ? failed : skipped;
    }
    const rows = [];
    function addRow(label, value, timing, reused = debug.shared) {
      const hasTime = Number.isFinite(timing?.ms);
      const elapsed = timing?.end - debug.startedAt;
      rows.push([
        label, value,
        hasTime && reused ? cached : duration(timing?.ms),
        hasTime && !reused && Number.isFinite(elapsed) ? duration(Math.max(0, elapsed)) : "—"
      ]);
    }
    const urlValue = Number.isFinite(debug.urlScore) ? percent(debug.urlScore) : (times.url ? noMatch : skipped);
    addRow(t("debugUrl", "配信元URL（参考）"), urlValue, times.url);
    const metadata = measuredScore(debug.metadataScore, "metadata");
    addRow(t("debugMetadata", "画像メタデータ"), debug.metadataC2pa ? `C2PA · ${metadata}` : metadata, times.metadata);
    if (debug.retry) {
      const retry = debug.retry;
      addRow(t("debugRetry", "ページ内で再確認"), retry.c2pa ? `C2PA · ${percent(retry.score)}` : t("debugNoEvidence", "追加情報なし"), retry, retry.cached);
    }
    let provenance = skipped;
    if (diagnostic.openAiError) provenance = failed;
    if (analysis.openAiChecked) provenance = analysis.openAiDetected ? detected : t("debugNotDetected", "未検出");
    addRow(t("debugProvenance", "OpenAI来歴検証"), provenance, times.provenance, debug.shared || debug.provenanceCached);
    const localReused = debug.shared || debug.localCached;
    const prepareFailed = diagnostic.localError && !times.frequency && !times.model;
    addRow(t("debugPrepare", "画像取得・デコード"), times.prepare ? (prepareFailed ? failed : t("debugDone", "完了")) : skipped, times.prepare, localReused);
    addRow(t("debugFrequency", "周波数の異常度"), measuredScore(analysis.frequencyAnomaly, "frequency"), times.frequency, localReused);
    addRow(analysis.localModelLabel || t("localModel", "ローカル画像モデル"), measuredScore(analysis.pixelProbability, "model"), times.model, localReused);
    addRow(t("debugOverall", "総合スコア"), result.unavailable ? "—" : percent(result.confidence), debug.finalTiming || times.fusion, !debug.finalTiming && debug.shared);
    return {
      rows,
      totalTime: demo ? "—" : duration(debug.totalMs),
      note: demo ? t("debugDemo", "操作テスト用の模擬スコアです。実測時間はありません。") :
        t("debugNote", "総合スコアは判定ルールが採用した値です。根拠がしきい値に届かない場合は0%です。全体の時間には並列処理や待ち時間を含みます。")
    };
  }

  globalThis.AiImageBadgePresentation = Object.freeze({ getBadgePresentation, getDebugReport });
})();
