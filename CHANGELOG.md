# AI IMAGE BADGE 変更履歴

## 未リリース

- GitHub公開用ソースに変更履歴を含め、READMEから参照できるようにしました。
- GitHub公開用READMEに利用できるローカル判定モデルと選択方法を追加しました。

## v0.14.8

- 配布パッケージからCommunity Forensics ViTとCapCheck ViT-Base Q4のモデルファイルを除外しました。Community Forensics Frontier、Detectra v3、Distilled ViT Q4を利用できます。
- プライバシーポリシーの適用開始バージョンをv0.14.8と明記し、GitHub公開用ソースと一般配布ZIPに毎回同梱するようにしました。公開用READMEからも参照できます。

## v0.14.7

v0.14.7での変更点と、以前の版で導入された操作をまとめています。

### ローカルモデル

- 「ローカル判定モデル」の選択欄は、v0.14.3で設定画面から拡張機能のポップアップへ移動しました。モデルを選ぶと設定が自動保存され、開いているページの画像を再判定します。
- ポップアップで選択できるモデルを、Community Forensics Frontier、Detectra v3、Distilled ViT Q4の3種類に変更しました。拡張機能の説明と設定画面も、日本語・英語ともに3種類の表記に更新しました。
- 以前にCommunity Forensics ViTまたはCapCheck ViT-Base Q4を選択していた場合、画像の判定とポップアップのモデル状態表示では、既定のCommunity Forensics Frontierを使用します。v0.14.7の配布ZIPには、選択肢から外した2モデルの重みも含まれています。

### デバッグモード

- v0.14.2の配布版には、設定画面に「デバッグモード」が追加されています。オンにして画像のバッジをクリックすると、判定ごとの所要時間とスコア、総合スコア、判定開始から完了までの時間を確認できます。既定はオフです。

### ライセンスと配布

- Community ForensicsのMITライセンスを、Borderless / Ethix R&Dの著作権表示を含む配布元の本文に更新しました。
- Community Forensics FrontierとDetectra v3のMITライセンス本文を追加しました。Distilled ViT Q4のライセンスには、元モデルとONNX変換の配布元を明記しました。
- ONNX Runtime Webに含まれるTensorFlow.js由来のWebGPUコードについて、著作権表示の所在とApache License 2.0本文への参照を第三者通知に追記しました。
- GitHub公開用ソースと一般版Release ZIPの両方にライセンス本文と第三者通知を収録し、ファイルの一致をSHA-256で検証するようにしました。同梱ライセンスは[第三者通知一覧](THIRD_PARTY_NOTICES.md)から参照できます。
