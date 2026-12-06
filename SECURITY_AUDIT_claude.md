# AI IMAGE BADGE v0.14.8 セキュリティ監査

2026-12-05

## 結論

マルウェア的な挙動（不審な外部送信、難読化、動的コード実行、認証情報の窃取、永続化、ファイル削除）は見つかりませんでした。外部送信先は、ユーザーが明示的に同意しAPIキーを設定した場合の `api.openai.com` のみです。

v0.14.8 の変更は、使われなくなった2モデルを配布物から外したことだけです。JavaScript・HTML・manifest の権限は v0.14.7 と1バイトも変わっていません。そのため **前回の指摘3（未使用モデルの同梱）は解消** しましたが、**指摘1（中）と指摘2（低）は未修正のまま** です。新たな問題は見つかりませんでした。

監査方法：zipを空の隔離ディレクトリに展開し、コードは一切実行せず静的に読みました。v0.14.7 と全ファイルを差分比較し、変更箇所はすべて目視で確認しました。同梱の `vendor/`（ONNX Runtime Web 1.23.0）は、以前 npm 公式パッケージと一致を確認したファイルと SHA-256 が同一です。残る3モデルの SHA-256 も `third_party/MODEL_PROVENANCE.md` の記載と一致しました。

## v0.14.7 からの変更点

| 区分 | 内容 | セキュリティ上の影響 |
| --- | --- | --- |
| モデルの削除 | `model/model.onnx`（Community Forensics ViT、84MB）と `model/capcheck-vit-q4.onnx`（55MB）を削除し、`model/config.json` から `community`・`capcheck` の定義を削除 | 改善。未使用データがなくなり、配布サイズも約139MB減少 |
| ライセンス表記 | `THIRD_PARTY_NOTICES.md`・`third_party/MODEL_PROVENANCE.md` から削除モデルの記載を削除。Apache-2.0 本文のファイル名を `capcheck-Apache-2.0-LICENSE.txt` から `apache-2.0-LICENSE.txt` に変更（中身は同一。ONNX Runtime 内の TensorFlow.js 由来コード用に残置） | なし |
| 変更履歴 | `CHANGELOG.md` を新規追加（説明文書のみ） | なし |
| その他 | `manifest.json` はバージョン番号のみ変更。JavaScript と HTML は変更なし | なし |

## 前回指摘の修正状況

| 指摘 | 状況 |
| --- | --- |
| 指摘1（中）：画像取得が Cookie 付き（`credentials: "include"`） | **未修正**。`background.js` 109〜115行目 |
| 指摘2（低）：OpenAI検証の1ページあたり上限がページ側から迂回できる | **未修正**。`content/content.js` 446〜452行目、757〜767行目 |
| 指摘3（情報）：選択できない2モデルが同梱されたまま | **解消**。ファイルと設定の両方から削除済み |

## 指摘事項（継続中）

### 指摘1：画像取得がCookie付きで行われ、ページから任意URLへの認証付きリクエストを誘発できる

- **ファイル／行**：`background.js` 109〜115行目（`fetchOnce` の `credentials: "include"`）。呼び出し元は `background.js` 465〜497行目のメッセージ受信、送信元は `content/content.js` 463〜475行目
- **危険度**：中
- **理由**：コンテンツスクリプトは全サイト・全フレームで動き、ページ内の `<img>` の `src` をそのまま Service Worker に渡します。Service Worker は全ホストの権限を持つため、CORS を受けずにその URL をユーザーの Cookie 付きで取得します。悪意あるページが社内システムなどを指す `<img>` を置くと、ページ自身ではできない「ログイン状態での GET リクエスト」を拡張機能に代行させられます（Confused Deputy）。レスポンスはページに返らないためデータ漏えいの実害は限定的ですが、GET で状態が変わる API に対しては CSRF の踏み台になり得ます。
- **修正例**：

```js
// background.js fetchOnce
const response = await fetch(url, {
  cache: "force-cache",
  credentials: "omit",   // "include" から変更
  redirect: "follow",
  headers,
  signal: controller.signal
});
```

認証が必要な画像は、ページと同じオリジン制約で動く既存の `content/metadata-fallback.js` にまかせられます。プライベートIPや `localhost` 宛ての URL を `isAllowedImageUrl`（55行目）で拒否するとより安全です。

### 指摘2：OpenAI検証の「1ページあたり上限」がページ側から迂回でき、APIキーの課金を消費させられる

- **ファイル／行**：`content/content.js` 446〜452行目（上限判定）、757〜767行目（`checkPageUrl` が URL 変化のたびにカウンタをクリア）、`background.js` 295〜331行目（バックグラウンド側に上限なし）
- **危険度**：低（OpenAI連携を有効にしたユーザーのみ影響）
- **理由**：上限はコンテンツスクリプト内のカウンタで管理され、`#hash` の変更や `history.pushState` で `location.href` が変わるたびにリセットされます。iframe ごとにも別カウントです。悪意あるページがハッシュ変更と画像差し替えを繰り返すと、ユーザーの API キーで OpenAI API を際限なく呼ばせられます。送信されるのは公開画像で Cookie も付かない（`background.js` 239行目）ため、情報漏えいではなく課金消費の問題です。
- **修正例**：上限を Service Worker 側で、オリジン単位・時間単位に持つ。

```js
// background.js
const openAiBudget = new Map(); // origin -> { count, resetAt }
function takeOpenAiBudget(pageUrl, limit = 20, windowMs = 10 * 60_000) {
  const origin = new URL(pageUrl).origin;
  const now = Date.now();
  const entry = openAiBudget.get(origin);
  if (!entry || entry.resetAt < now) {
    openAiBudget.set(origin, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count += 1;
  return true;
}
// analyzeOpenAiProvenance の冒頭で sender.tab.url を渡して判定し、
// false なら { checked: false, error: "rate-limited" } を返す
```

## 参考情報（問題ではないが記録しておく点）

- **広いホスト権限**（`manifest.json` 11〜14行目、42〜56行目）：全サイト・全フレームへの注入は「ページの画像にバッジを出す」目的上必要で、妥当です。
- **APIキーの平文保存**（`options/options.js` 177〜180行目）：`chrome.storage.local` に平文保存ですが、`background.js` 15行目でコンテンツスクリプトからは読めない設定にしてあり、UI でもその旨が明示されています。
- **ONNX Runtime 内の `new Function`**（`vendor/ort.bundle.min.mjs` 11行目、`vendor/ort-wasm-simd-threaded.jsep.mjs` 58行目）：Microsoft 公式ビルド由来で npm 配布物とハッシュが一致します。CSP に `unsafe-eval` がないため実行もされません。
- **残存する `community` 前処理コード**（`ml/model-detector.js` 55行目）：削除モデル名ではなく前処理方式の名前で、Frontier と Detectra v3 が使っています（`model/config.json` 35・64行目）。不要コードではありません。

## 10項目の確認結果

| # | 項目 | 結果 |
| --- | --- | --- |
| 1 | 外部への不審なデータ送信 | 問題なし。外部送信は同意済み時の `api.openai.com` のみ（画像1枚、Cookieなし）。解析・テレメトリ送信はなし。ただし指摘1・2を参照 |
| 2 | シェル・PowerShell・子プロセス | 該当なし（`nativeMessaging` 権限なし） |
| 3 | eval・exec等の動的コード実行 | 自作コードになし。CSP は `script-src 'self' 'wasm-unsafe-eval'` でリモートスクリプト不可。`chrome.scripting.executeScript` は自前の同梱ファイルのみ注入（`popup/popup.js` 45〜48行目） |
| 4 | Base64・文字列連結による難読化 | なし。`atob`/`btoa` 不使用。`detector.js` 147行目の `String.fromCharCode` は PNG チャンク名の解析で正当 |
| 5 | Cookie・パスワード・APIキー・SSH鍵 | `chrome.cookies` 権限・`document.cookie` 参照なし。ファイルシステムにはアクセスしない。扱うのはユーザー自身が入力した OpenAI API キーのみ |
| 6 | 永続化（スタートアップ・レジストリ・cron） | 該当なし。`alarms` などの権限もなし |
| 7 | 不要なファイル削除・権限変更 | なし。削除は設定画面の「初期化」ボタンで自身の設定を消すのみ（`options/options.js` 186〜190行目） |
| 8 | 危険な依存パッケージ・インストールスクリプト | `package.json`・インストールスクリプトなし。同梱ライブラリは ONNX Runtime Web 1.23.0 のみで公式配布物と一致（変更なし） |
| 9 | SQLi・XSS・コマンドインジェクション | `innerHTML` などの HTML シンクは不使用で、表示はすべて `textContent`／`append(文字列)`。バッジは閉じた Shadow DOM 内。SQL やコマンド実行はなし。URL ルールの正規表現も `escapeRegExp` 済み（`url-rules.js`） |
| 10 | 目的と一致しない処理 | なし。履歴・ダウンロード・`webRequest` などの目的外 API は不使用。権限は `scripting`・`storage`・`offscreen` の3つで前回と同一 |

ほかに問題がないと確認した点：Service Worker のメッセージ受信は `sender.id` を検証しています（`background.js` 466行目）。テスト用の偽判定フック（`test/test-page.js`）は拡張機能のテストページ URL に限定されています。オフスクリーン文書での画像取得は Cookie なしです（`ml/offscreen.js` 11〜14行目）。
