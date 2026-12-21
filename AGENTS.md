# AGENTS.md

このリポジトリで作業する AI エージェント(Codex、Claude Code など)向けの説明です。人向けの説明は `README.md` にあります。

## サイトの概要

- サイト名: **言語オタクの多言語学習ラボ**(MY LANGUAGE PLAYGROUND)
- 公開URL: https://gengootakulab-star.github.io/
- 語学が好きな個人が運営するサイトです。学習中の発見を「NOTES」(記事)に記録し、AI を使って作った言語学習ツールを公開しています。
- **GitHub Pages** で `main` ブランチをそのまま公開しています。ビルドの工程はなく、HTML・CSS・JavaScript をそのまま配信する静的サイトです(npm などの依存パッケージもありません)。
- ツールの多く(`myanmar-words`、`khmer-words`、`indonesian-quiz`、`swahili-words`、`mongol-bichig`)は、**それぞれ別のリポジトリ**にあり、`/リポジトリ名/` で公開されています。このリポジトリにあるのは、トップページ・一覧・記事と、一部の小さなアプリ(`finnish-words/`、`games/khmer-drop/` など)だけです。
- 読者は日本語話者の語学学習者です。ページの文章、コミットメッセージ、PR、レビューコメントは **日本語** で書きます。

## ファイル構成

```
index.html            トップページ
tools.html            ツール一覧
notes.html            記事一覧
about.html            運営者について
note-*.html           記事のページ(1記事1ファイル、リポジトリのトップに置く)
note-template.html    記事ページの雛形(noindex 付き。公開ページではない)
data.js               ツール一覧(TOOLS)と記事一覧(NOTES)のデータ
site.js               共通のヘッダー・フッター、一覧カードの描画、アクセス解析(GoatCounter)
style.css             共通のスタイル(色・文字サイズ・角丸は :root の変数で管理)
sitemap.xml           検索エンジン向けのサイトマップ
robots.txt            クローラー向けの設定
icon-*.png, *.jpg     アイコンと記事用の画像
googled*.html         Google Search Console の所有確認用(消さない)
games/khmer-drop/     クメール文字おちもの(1ファイル完結のゲーム。ツール一覧に載っている)
finnish-words/        フィンランド語 単語分解(1ファイル完結のツール。ツール一覧に載っている)
route-okinawa/        沖縄ルートナビ(個人用。noindex で、一覧にもサイトマップにも載せない)
.github/workflows/x-share.yml  main に note-*.html が追加されたとき、X 投稿用リンクを Issue で知らせる
.github/scripts/x_share.py     上のワークフローが使う、投稿文とリンクを作るスクリプト
.github/weekly/                週1記事と X 告知の手順書(WEEKLY_PROMPT.md)、ネタ帳(queue.md)、リンク作成スクリプト(make_link.py)
```

### しくみの要点

- 各ページは `<body data-page="…">` を持ち、最後に `data.js` → `site.js` の順で読み込みます。ヘッダー・フッターは `site.js` が差し込むので、各 HTML には書きません。
- 一覧のカードは `data.js` の `TOOLS` / `NOTES` から作られます。記事やツールを足すときは、ページを作るだけでなく `data.js` と `sitemap.xml` にも1件ずつ追加します(手順は `README.md` の「記事を追加する手順」「ツールを追加する手順」)。
- `NOTES` は新しい記事が **先頭** です。`lang` は文字列でも配列でもかまいません。
- 記事ページは `note-template.html` をコピーして作ります。公開するときは `noindex` の行を消し、タイトル・説明文・canonical・OGP を書き換えます。
- クメール文字・ミャンマー文字などの現地の文字には `lang` 属性を付け、必要な Noto フォントはそのページだけで読み込みます。

## 確認のしかた

ビルドもテストもないので、変更したら次の方法で確かめます。

1. **ローカルで表示する**

   ```sh
   python3 -m http.server 8000
   ```

   http://localhost:8000/ を開き、変更したページと、トップ・`tools.html`・`notes.html` の一覧が表示されること、ブラウザのコンソールにエラーが出ていないことを確かめます。スマホ幅(375px ほど)でも見ます。

2. **JavaScript と XML の書き間違いを確かめる**

   ```sh
   node --check data.js && node --check site.js
   python3 -c "import xml.etree.ElementTree as E; E.parse('sitemap.xml'); print('sitemap OK')"
   ```

3. **一覧・サイトマップ・ファイルがそろっているか確かめる**

   ```sh
   node -e 'const fs=require("fs");eval(fs.readFileSync("data.js","utf8")+";globalThis.N=NOTES");const sm=fs.readFileSync("sitemap.xml","utf8");for(const n of N){if(!fs.existsSync(n.href))console.log("ファイルがない:",n.href);if(!sm.includes(n.href))console.log("sitemap にない:",n.href)}console.log("NOTES",N.length,"件")'
   ```

4. **`data.js` と `sitemap.xml` の差分を確かめる**: `git diff` で、元からあった項目が1件も消えていないことを見ます。古い版を元に書き換えると、一覧から記事やツールが消えてしまいます。

## 作業のときに守ること

- `main` に直接 push しません。ブランチを作って PR にし、Merge は運営者が行います。
- `data.js` と `sitemap.xml` は、必ず最新の `main` を元に書き換えます。
- 色は `style.css` の変数を使い、新しい色を増やしません。スマホ優先で、タップできる所は 44px 以上にします。
- X への自動投稿はしません(投稿用リンクを作るところまで)。
- 週1記事と X 告知の作業は `.github/weekly/WEEKLY_PROMPT.md` の手順に従います。

## Review guidelines

GitHub 上で PR をレビューするときは、次の点を見てください。コメントは日本語で書いてください。

### 重大(必ず指摘する)

- **一覧の項目が消えていないか**: `data.js` の `TOOLS` / `NOTES`、`sitemap.xml` から、PR の目的と関係なく既存の項目が消えていたり、古い内容に戻っていたりしないか。
- **リンク切れ**: `data.js` の `href`、`sitemap.xml` の URL、ページ内のリンクが、実在するファイルやツールのリポジトリ名(`/myanmar-words/` など)と一字一句合っているか。
- **JavaScript の構文エラー**: `data.js` の項目の間のカンマ抜け・余分なカンマ、引用符の閉じ忘れなど。`data.js` が壊れるとサイト全体の一覧が表示されなくなります。
- **公開設定**: 公開する記事に `<meta name="robots" content="noindex">` が残っていないか。逆に `note-template.html` と `route-okinawa/` の `noindex` が消えていないか。`route-okinawa/` が一覧やサイトマップに載っていないか。
- **秘密情報**: API キー、トークン、個人のメールアドレスなどがコミットされていないか(`route-okinawa/` の Google API キーは画面で入力する形で、ファイルには書かない)。
- **ワークフロー**: `.github/workflows/` の変更で、X への自動投稿や、必要以上の権限(`permissions`)が加わっていないか。

### 内容の正確さ

- 現地の文字(クメール文字、ミャンマー文字、タイ文字、モンゴル文字など)の綴りや表記に誤りがないか。現地の文字に `lang` 属性が付いているか。
- 読み(IPA・ローマ字)、意味、文法の説明が明らかに間違っていないか。説が分かれる点を断定していないか。
- 記事の参考資料や、辞書データ(Wiktionary / kaikki.org、CC BY-SA 4.0)の出典表示が抜けていないか。

### 記事ページ

- `note-template.html` の形(`data-page="notes.html"`、`data.js` と `site.js` の読み込み、`<article class="wrap page prose">`)に沿っているか。
- `<title>`、`description`、canonical、`og:title`、`og:description` が記事の内容に合っていて、canonical の URL がファイル名と一致しているか。
- `data.js` の `date` と記事内の `<time datetime>` が一致しているか。新しい記事が `NOTES` の先頭に入っているか。

### 見た目と使いやすさ

- スマホ幅で横にはみ出さないか。タップできる所が 44px 以上あるか。
- `style.css` の変数以外の色を増やしていないか。
- 画像に `alt` があるか。

### 気にしなくてよいこと

- HTML・CSS・JS が1行に詰めて書かれていること(このサイトの書き方です)。
- ビルドツール、テストフレームワーク、npm パッケージがないこと。導入を勧める指摘は不要です。
- です・ます調で、親しみやすい語り口であること。
