# まなびプラス（社内版）画面サンプル

## 公開URL（2種類）

| 種類 | URL | 配信元 | 見られる人 |
| --- | --- | --- | --- |
| 🔒 合言葉あり | https://manabi-demo.pages.dev/ | Cloudflare Pages（プロジェクト名 `manabi-demo`） | 合言葉を知っている人だけ（ユーザー名は何でも可） |
| 🌐 合言葉なし | https://yu-hr-lab.github.io/manabi-plus/ | GitHub Pages（`main` ブランチの `/docs`） | URL を知っている人なら誰でも |

- 中身はどちらも同じ `docs/index.html` です。`main` に push すると、両方が自動で更新されます。
- 合言葉は Cloudflare の環境変数 `SITE_PASSWORD`（Secret）に保存されていて、ここには書いていません。忘れたときは、Cloudflare の manabi-demo → Settings → Variables and secrets で上書きし、再デプロイすると切り替わります。

Udemy Business の学習を「続ける」ための社内向け学習管理アプリの試作画面です（試作中／2027年春リリース予定）。
表示内容はすべてサンプルデータです。

## 画面と機能

| メニュー | 内容 |
| --- | --- |
| ホーム | 学習ストップウォッチ（開始／終了で記録）、今週の学習時間と週目標までの残り、期限までの日数、次の集まり、先週比グラフ |
| 目標と学習計画 | ステップ1 目標設定（資格と受験日 → 必要な勉強時間・確保できる時間・足りる／足りないの判定、週の学習時間は0.5時間刻み）<br>ステップ2 「おすすめ講座はこちら」でAIが講座と学習項目を順位付け<br>ステップ3 受験日から逆算したガントチャート（週ペースに合わせて自動で組み直し） |
| 仲間とまなぶ | 同じ資格を目指す学習グループ（公式／自由） |
| 場所を予約 | 勉強会・もくもく会の会議室予約 |
| タイムライン | チャンネル別チャット、「今日の学び」投稿 |
| 合格アーカイブ | 合格記（使った講座と評価、学習実績、合格までのスケジュール） |

## AIについて

この画面サンプルは実際のAI（Claude API など）を呼び出しません。
「おすすめ講座はこちら」を押すと、資格ごとにあらかじめ決めた講座と学習項目（ランキング）を表示します。
そのため、誰が操作してもAIの利用料金やトークンは発生しません。

## ファイル

- `project/Main.dc.html` … 画面本体（Claude の Design キャンバス形式）
- `project/canvas.json` … キャンバスの配置情報

- `docs/index.html` … 公開用の単体ページ（Cloudflare Pages と GitHub Pages の両方で配信）。`Main.dc.html` から自動で作ります
- `functions/_middleware.js` … 入口で合言葉を確認する仕組み。合言葉は Cloudflare の環境変数 `SITE_PASSWORD` に設定します（未設定だと誰にも表示されません）
- `tools/build.ps1` … `docs/index.html` を作り直すスクリプト
- `tools/shell.html` … 単体ページの土台（小さな描画エンジン入り）
- `tools/serve.ps1` … 手元で確認するための簡易サーバー（http://localhost:8765/）

`Main.dc.html` を直したら、次のコマンドで公開用ページを作り直してから push します。

```powershell
powershell -ExecutionPolicy Bypass -File tools\build.ps1
```

## 更新履歴

- 2026-12-02 合言葉ありの公開先（Cloudflare Pages）を追加。合言葉なし（GitHub Pages）と2本立てに

- 2026-12-02 GitHub Pages 用の単体ページ（docs/index.html）を追加

- 2026-12-02 講座選定をAIを使わない固定表示であることを画面とREADMEに明記

- 2026-12-02 取材資料（261112_Udemy）の内容に合わせて補完：ホームのストップウォッチ、資格選択と必要時間の判定、AIの講座選定、AIランキング順の学習計画、合格記の数値
- 2026-11-09 初版
