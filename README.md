# 旅の余白 | TRAVEL JOURNAL

スマートフォン専用の旅行Webマガジン。GitHub Pagesで公開できる、HTML / CSS / JavaScriptのみの静的サイトです。

## デザインと内容

- 深緑とアイボリーを基調とした、写真が主役の旅行雑誌風デザイン
- 京都 / 鎌倉 / 箱根 / 金沢 / 尾道 / 福岡の6本の旅行記事（全文掲載）
- トップ：大きな特集写真、行き先カード6件、記事一覧、5種類の広告を分散配置
- 記事：画像、本文、旅のヒント、公式参考リンク、広告3種類を横スクロール表示
- 検索、ジャンル絞り込み、記事の保存（同じブラウザのみ）、URL共有
- スマホ画面を優先した1カラム設計。PCでは画面中央にスマホ幅で表示
- 元のラーメンブログとは別の新規サイトとして公開可能

## GitHubに公開する方法

1. `travel-mobile-journal.zip` を解凍します。
2. GitHubで **新しいリポジトリ** を作ります。推奨名：`travel-mobile-journal`。
3. `index.html` など、解凍フォルダ内のファイルと **`assets` フォルダごと**アップロードしてください。
4. GitHub の `Settings` → `Pages` を開き、`Deploy from a branch` → `main` → `/(root)` → `Save` を選択します。
5. GitHub PagesのURLが発行されたらスマホで確認します。

※ **既存の `ramen-mobile-stylish` リポジトリに上書きしないでください。**

## ファイル構成

```
travel-mobile-journal/
├── index.html
├── style.css
├── app.js
├── articles.js
├── README.md
└── assets/
    ├── ad-acom.webp
    ├── ad-aiful.webp
    ├── ad-promise.webp
    ├── ad-sbi.webp
    └── ad-mufg.webp
```

## 記事について

- 旅行記事はサイト制作のために新規に執筆した **サンプル記事** です。実際に訪問した体験談ではありません。
- 観光スポットの記述は、各地の観光公式サイトに照らして構成しています。
- 営業日、時間、交通、予約、料金、季節の状況については必ず現地公式情報をご確認ください。
- 各記事には参考にした公式情報へのリンクを記載しています。
- 写真はUnsplashのフリー画像を外部配信で読み込んでいます。利用者の端末がオフラインの場合は写真が表示されない可能性があります。写真の権利はそれぞれの撮影者に帰属します。

### 写真クレジット

- 京都：Filipe Freitas — https://unsplash.com/photos/yQvYgnh9XEg
- 鎌倉：Marco D'Abramo — https://unsplash.com/photos/mXVm31Owiys
- 箱根：Tianshu Liu — https://unsplash.com/photos/SBK40fdKbAg
- 金沢：marisuu — https://unsplash.com/photos/DUVv9W2mfSI
- 尾道：Ashton Christiansen — https://unsplash.com/photos/2UeRXCPW7rw
- 福岡：Jayjayli — https://unsplash.com/photos/cAKKzIgOKEQ

## 広告について

- 以前提供された5枚のWebP広告画像とURLを再利用しています。
- トップでは **6記事の間に5種類を1つずつ**配置しています。
- 各記事の末尾では3種類を横スワイプ形式で掲載しています。
- 広告は明確に「PR・広告」と表示しています。広告内容は旅行記事と独立しています。
- **A8.netの計測タグは使用していません。** 画像リンクなので、A8.netでのクリック・成果計測は保証されません。報酬計測を希望する場合は、プログラムの正式な広告コードと規約をご確認ください。
- 提供された画像の使用権限・掲載許可・古いキャンペーン訴求の有効性については、公開者ご自身で確認してください。公式広告素材であっても無断二次利用が認められない場合があります。
- 掲載リンクの入れ替えは `articles.js` の `SPONSORS` を編集します。記事内容の編集は同ファイルの `POSTS` を編集します。

## その他

- HTML、CSS、JavaScriptだけで動作します。サーバー・データベース・ログイン不要。
- 記事の新規投稿は自動同期されません。`articles.js`に追加しGitHubへアップロードしてください。
- お気に入り情報は`localStorage`に端末内で保存されます。端末間同期はありません。
