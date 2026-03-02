# LINE Apps 紹介サイト

LINE で使えるアプリ（LIFF・ボット連携）を紹介するサイトです。

## 開発

```bash
npm install
npm run dev
```

## ビルド

```bash
npm run build
```

`dist/` に出力されます。Vercel や Netlify などにデプロイできます。

## 構成

- **トップ** … ヒーロー + 紹介アプリ一覧（シフト管理アプリのカード、準備中カード）
- **シフト管理について** … シフト管理アプリの説明と「アプリを開く」リンク（https://line-shift.vercel.app/）

新しいアプリを追加する場合は `src/App.jsx` の `apps` 配列にオブジェクトを追加してください。
