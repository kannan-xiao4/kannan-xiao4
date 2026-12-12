# サイトの更新

公開先: https://kannan-xiao4.github.io/kannan-xiao4/

`main`へのpushでGitHub Actionsが静的HTMLを生成し、GitHub Pagesに公開します。Pull Requestではビルドとリンク検証のみを実行します。

## 経歴・制作物・考え方を更新する

経歴と考え方は`docs/career.md`、`docs/approach.md`を編集してください。個人制作は`site/projects.json`で管理します。`npm run build`で日付の降順に並べた`docs/personal-projects.md`を生成するため、このMarkdownを直接編集すると上書きされます。同じMarkdownからWebページを生成するので、GitHub向けとWeb向けに本文を二重管理する必要はありません。Markdown内の相対リンクは生成時にWeb用のURLへ変換されます。

トップページの紹介文や構成は`scripts/build.mjs`、色やレイアウトは`site/assets/style.css`で編集できます。外部リンクは`site/config.json`の`links`で管理します。

配色を選ぶまでは端末のライト・ダーク設定に従います。ヘッダー右端のアイコンを押すたびにライトとダークが切り替わり、選択はブラウザーに保存されます。書影は元の色で表示します。プロフィール画像とファビコンは、GitHubの公開プロフィール画像を保存した`site/assets/avatar.png`を使用します。GitHub側で画像を変更した場合は、このファイルも差し替えてください。

全ページで共通のヘッダーを使用し、スクロール時も画面上部に表示します。モバイルではホームに戻るプロフィールアイコンの右に、短いラベルでナビゲーションを1行表示します。外部リンク一覧は共通フッターから開けます。トップページのイラストは`site/assets/torimaru-hero.png`です。ユーザー提供のとりまるの画像をもとに生成し、プロンプトは`design/torimaru-hero.md`に保存しています。トップページの個人制作には、`site/projects.json`の新しいものを最大3件表示します。画像は`site/assets/games/`に保存し、`image`で指定してください。現在のゲーム画像はunityroom公開ページのカバー画像を使い、取得元は`imageSource`に記録しています。画像は外部サイトから毎回読み込まず、サイトと一緒に配信します。

## 制作物とソーシャルリンク

`site/projects.json`には、タイトル・説明・カテゴリ・日付・GitHub URL・ゲームURLを保存します。GitHubの作成日を日本時間に変換した`date`を基本とし、unityroom投稿日を使う作品には`dateSource`で明記します。公開リポジトリを新しく追加したら、このファイルにも追記してください。ビルド時にGitHubから自動取得はしません。

GitHub・X・LinkedInのURLは`site/config.json`の`links`、アイコンの対応は`socials`で管理します。GitHub・X・LinkedInは公式配布のブランドアイコン、RSSはMaterial Symbolsのフィード記号を使います。共通のリンクアイコンはフッターに表示します。ブログ一覧にもRSSアイコンを表示し、`aria-label`と`title`でリンク名を付けています。各素材の取得元は`site/assets/icons/NOTICE.md`、RSS記号のライセンスは同ディレクトリの`LICENSE.txt`を参照してください。

## ブログの記事を追加する

`posts/2026-11-02-example.md`のように、日付と英数字・ハイフンの名前を付けたMarkdownを追加してください。ファイル名が記事のURLになります。先頭に以下のメタデータを記入します。値を引用符で囲む必要はありません。

```markdown
---
title: 記事のタイトル
date: 2026-11-02
category: 開発メモ
description: 記事の内容を紹介する短い説明。
---

本文をMarkdownで書きます。

## 見出し

コードブロック、表、箇条書き、リンクが使えます。
```

一覧、トップページの新着記事、RSS、サイトマップに自動で追加されます。`date`は日本時間での公開日です。未来の日付の記事はその日以降のビルドで表示されます。定時実行はないため、予約投稿する場合は公開日以降にActionsの「Publish portfolio」を手動実行してください。

最初の記事は、既存の`docs/approach.md`の文章を抜粋してまとめたものです。

## 読書記録を更新する

漫画は公開用の読書記録に掲載しません。元の読書記録には残し、公開用原稿への掲載対象から外してください。

`docs/reading.md`を編集すると、独立ページの`docs/reading.html`に反映されます。 Web版は`scripts/reading.mjs`で表紙・著者・感想のカードに変換します。検索と読書状況の絞り込みは`site/assets/reading.js`、表紙の対応と取得元は`site/reading-covers.json`、取得済みの画像は`site/assets/book-covers/`で管理します。本文の二重管理はしません。書籍が未特定の記録に表紙を推測で割り当てず、表紙を掲載できない場合は紹介先のリンクカードを表示します。版が未確定のため、紹介用の表紙と読んだ版は異なる場合があります。ヘッダー・ホーム・READMEから参照でき、ブログの記事一覧やRSSには入りません。

公開するのは書名、著者（必要に応じて原作・作画・監修の役割も明記）、状態、年単位の時期、公開用に整理した感想です。著者は出版社・著者の公式情報や図書館の書誌で確認し、略称などから本を特定できない場合は断定しません。感想は元メモの具体的な内容や評価を残し、短く要約しすぎないようにします。ネタバレは掲載可能です。著者や登場人物など作品に関わる公開名は残し、知人など第三者の個人名やその人を特定できる情報、非公開リンクは本文と差分から除いてください。私的な原文や元データはリポジトリに追加しません。感想のない本に感想を補ったり、未確認の状態を読了に変えたりしません。記録時点の状態と現在の状態、記録の年と読了日も区別します。

## ローカルで確認する

Node.js 22以上を使用します。

```sh
npm ci
npm run build
npm run check
npm run preview
```

http://127.0.0.1:4173/kannan-xiao4/ を開いてください。編集後は再度`npm run build`を実行するとプレビューに反映されます。`npm run check`で内部リンク・ページ内の目次・画像やCSSの参照先を検証します。

## アクセス解析

Cloudflare Web Analytics の計測タグを `scripts/build.mjs` の共通HTMLテンプレートに配置しています。個別ページには追加せず、全ページで共通のタグを使用してください。計測用サイトトークンは公開HTMLに含まれる識別子です。管理画面は https://dash.cloudflare.com/ です。

## 公開設定

GitHubのSettings → Pages → Build and deployment → Sourceは「GitHub Actions」を使用します。ワークフローは`.github/workflows/pages.yml`です。生成された`dist/`はコミットしません。

公開URLを変更する場合は`site/config.json`の`origin`（ホスト名まで）と`basePath`（リポジトリ名のパス）を更新します。例えば、ユーザーサイト用の`kannan-xiao4.github.io`リポジトリでは`basePath`を空文字にします。

仕組み: [GitHub Pagesのカスタムワークフロー](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

### 読書記録の表紙とリンクカード

`site/reading-covers.json` の `coverRights.status` が `permitted` の画像だけを掲載します。判定のないデータや未確認の画像は、リンク先のfavicon・サイト名を使うカードに切り替わります。アイコンのないサイトは汎用のリンク記号を表示します。国立国会図書館などの書誌情報サイトは、出版社と区別してそのサイト名を表示します。

掲載条件は `coverRights.policyUrl`、確認日は `coverRights.checkedAt`、画像の取得元は `coverSource` に残します。現時点ではopenBD経由の3件と筑摩書房の1件の条件を確認済みです。出版社・書名・著者と出典を表示し、画像をトリミングしません。未確認の表紙画像は配信対象のassetsから除外しました。

faviconはリンク先の識別用に小さく表示します。OGPの画像は自動取得しません。OGP画像を配信していること自体は再利用許諾の根拠にならないため、将来追加する場合も同じ確認を行ってください。openBDデータの更新・削除要請にも対応する必要があります。

公式の確認先（2026-11-01）：
- openBD: https://openbd.jp/terms/
- 筑摩書房: https://www.chikumashobo.co.jp/contact/
- 早川書房: https://www.hayakawa-online.co.jp/contact/service
- 文藝春秋: https://www.bunshun.co.jp/feedback/shuppanP.htm
- KADOKAWA: https://help.kadokawa.co.jp/hc/ja/articles/13330121867417
- 講談社: https://inquiry.kodansha.co.jp/
- ダイヤモンド社: https://www.diamond.co.jp/legal/index.html
