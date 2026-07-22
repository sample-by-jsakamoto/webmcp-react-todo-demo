# WebMCP ToDo デモ

React で書いた ToDo アプリを題材に、[WebMCP](https://webmachinelearning.github.io/webmcp/) 経由で AI エージェントが Web ページを操作できることを示すサンプルです。

[Hokkaido.js Vol.07](https://hokkaido-js.connpass.com/event/400328/)（2026年7月22日）の発表デモとして作成しました。

AI チャットに「牛乳を買うのを忘れないようにメモして」「未完了のタスクは？」「完了済みは消して」のように書くと、ページ上の ToDo が実際に操作されます。

## 前提

- Chromium 系ブラウザ **バージョン 150 以上**（2026年7月23日現在）
- ブラウザの実験フラグで、WebMCP 関連の項目をすべて **Enable** にする
- WebMCP に対応した AI チャットのサイドパネル拡張 ([こちら](https://chromewebstore.google.com/detail/bikfklddeekcicbafiejfbbpdjnaaiid)) をインストールし、設定画面で API キー（OpenAI / Azure OpenAI / Anthropic / Google Gemini のいずれか）を登録
- Node.js 環境

## 実行

```bash
npm ci
npm run dev
```

以上でブラウザで ToDo アプリが開きます。前述の AI チャットサイドパネル拡張を開くとアクセス許可を求められるので許可し、あとはチャットで指示するだけです。

ブラウザの開発者ツール → **Application** パネル → **WebMCP** セクションでは、現在有効なツールの一覧・手動実行・エージェントによる呼び出し履歴を確認できます。

## 関連情報

YouTube「Blazor Community Standup」WebMCP 特集回: https://www.youtube.com/live/D0oq45aH0RQ?si=c3fY9Yg-eT3iWAc5

## ライセンス

[The Unlicense](https://unlicense.org/)
