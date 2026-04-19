# Add Select Post

任意の投稿のリンクカードを本文に出力するWordPressカスタムブロック
(AIを利用して制作しました)

## ファイル構成

```
add-select-post/
├── add-select-post.php     # メインプラグインファイル
├── package.json            # npm設定
├── README.md
├── src/
│   ├── block.json          # ブロック定義
│   ├── index.js            # エントリーポイント
│   └── style.scss          # フロントエンドスタイル
└── build/                  # ビルド後のファイル(自動生成)
    ├── block.json
    ├── index.js
    ├── index.asset.php
    └── style-index.css
```

## インストール手順

### 1. 依存関係をインストール

```bash
npm install
```

### 2. ビルド

```bash
npm run build
```

開発中はウォッチモード:

```bash
npm start
```

### 3. プラグインを有効化

WordPress管理画面 → プラグイン → 「Add Select Post」を有効化

## 使い方

1. ブロックエディタでブロックを追加 → ウィジェット → 「Add Select Post」を選択
2. 右サイドバーの「投稿設定」パネルを開く
3. 「投稿タイプ」セレクトボックスで投稿タイプを選択（デフォルト: 投稿）
4. 「投稿を選択」セレクトボックスで表示したい投稿を選択
5. エディタ内にカードのプレビューが表示される

## 出力HTML

```html
<a href="[パーマリンク]" class="wp-block-add-select-post-add-select-post">
    <div class="my-block-relatedPostCard">
        <div class="my-block-relatedPostCard__thumb">[アイキャッチ画像]</div>
        <div class="my-block-relatedPostCard__content">
            <h3 class="my-block-relatedPostCard__title">[タイトル]</h3>
            <p class="my-block-relatedPostCard__excerpt">[概要]</p>
        </div>
    </div>
</a>
```

## 技術詳細

- 動的ブロック（サーバーサイドレンダリング）
- `useEntityRecords` でREST API経由の投稿タイプ・投稿一覧を取得
- `ServerSideRender` でエディタ内プレビューを表示
- 概要はカスタム抜粋 → 本文から55語を自動生成の優先順で取得
- 未公開投稿は出力しない
