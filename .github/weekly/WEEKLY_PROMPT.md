# 毎週の手順書(週1記事とX告知)

毎週土曜の予約タスクが、この手順で今週の分を1件だけ作ります。
サイト: https://gengootakulab-star.github.io/ (リポジトリ `gengootakulab-star/gengootakulab-star.github.io`)

## 0. 始める前に

1. `main` の最新を取得し、そこから作業する(`git fetch origin main && git checkout -B weekly/<日付>-<スラッグ> origin/main`)。
   - 日付は実行日(日本時間、`YYYY-MM-DD`)。スラッグは英小文字とハイフンの短い名前(例: `mongolian-hanko`)
2. **二重に作らない**: `gh api "repos/gengootakulab-star/gengootakulab-star.github.io/pulls?state=open&per_page=100"` で、ブランチ名が `weekly/` で始まる開いたPRを調べる。
   その PR で処理中の項目は、まだ Merge されていなくても「処理済み」とみなして飛ばし、その次の項目を処理する。
3. `.github/weekly/queue.md` の「未処理」が空(飛ばした結果、空の場合も)なら、何も作らずに
   「ネタ切れです。テーマを足してください」と報告して終わる。

## 1. 共通の手順

1. `queue.md` の「未処理」の一番上を1件だけ処理する
2. 最新の `data.js` を読み、対象記事のファイル名・タイトル・URL を確認する(URL は `https://gengootakulab-star.github.io/<ファイル名>`)。
   記事も読み、投稿文に書く事実が記事と食い違わないようにする
3. X 投稿文を作る(下の「X 投稿文のルール」)
4. 投稿リンクを作り、文字数を確かめる:
   ```
   python3 .github/weekly/make_link.py <記事URL> <<'TXT'
   投稿文
   TXT
   ```
   出力の `https://x.com/intent/post?text=...&url=...` が「Xで投稿」リンク。長すぎると止まるので、本文を短くして作り直す
5. `queue.md` の該当行を「未処理」から消し、「済み」の表の**一番下**に足す(日付・種類・テーマ・対象・PR)。
   PR 欄は、PR を作ったあと番号を書き込んで同じブランチに追加コミットする(例: `#12`)
6. コミットして `weekly/<日付>-<スラッグ>` を push し、PR を作る(`main` に直接 push しない。Merge もしない)
   ```
   gh api repos/gengootakulab-star/gengootakulab-star.github.io/pulls \
     -f title="<PRタイトル>" -f head="weekly/<日付>-<スラッグ>" -f base=main -F body=@pr_body.md
   ```
   - 告知のみ: PR タイトルは `告知: <テーマ>`。変更は `queue.md` だけ
   - 新記事: 下の「新記事のとき」
   - PR 本文に「Xで投稿」リンク・投稿文の全文・要確認リストを書く
7. 最後に報告する。報告に入れるもの:
   - 今週の項目名
   - PR のリンク
   - **「Xで投稿」リンク**(タップで送信できるもの。Markdown のリンク `[Xで投稿](…)` にする)
   - 投稿文の全文(コピー用、コードブロック)
   - 要確認の点(あれば)
   - 画像があるとよい投稿なら「画像を付けるなら: ○○」と一言

## 2. 新記事のとき(追加の手順)

1. `note-template.html` を元に `note-<スラッグ>.html` を作る。`<meta name="robots" content="noindex">` を消し、
   title・description・canonical・og:* を書き換える(既存の記事、例えば `note-mongolian-script.html` の head を参考にする)
2. `data.js` の NOTES の **先頭** に1件、`sitemap.xml` に1件追加する。
   **必ずその時点の最新の `data.js` / `sitemap.xml` を元にする**(古い版を使うと一覧から記事やツールが消える)。
   追加後、`git diff data.js sitemap.xml` で「足した行だけ」が変わっていることを確かめる
3. ブランチ `weekly/<日付>-<スラッグ>`、PR タイトルは `article<連番>: <記事タイトル>`。
   連番は `queue.md` の「次の記事の連番」を使い、同じ PR の中でそこを1つ進める
4. PR 本文に、記事の要約・参考資料・「Xで投稿」リンク・**要確認リスト**(自信のない事実、現地の文字の表記)を書く。
   さらに次の注意を書く:「記事は Merge して公開されるまで開けません。Merge の1〜2分あとに投稿してください」。
   (Merge すると、既存の仕組み `.github/workflows/x-share.yml` が別の投稿リンクを Issue で送ってきます。どちらを使ってもよい)
5. Merge はしない

### 記事のルール

- です・ます調。学習者の目線で、「〜してみた」「調べてみました」のような親しみやすい語り口。意外な発見や寄り道も入れる
- 事実はウェブで確認してから書く。説が分かれる点は「〜ともいわれる」と書き分け、最後に参考資料を載せる
- 現地の文字の表記ミスに特に注意する。各言語の文字は Noto Sans Khmer / Thai / Lao などをそのページだけで読み込み、`lang` 属性を付ける
- 色は `style.css` の変数だけを使う(新しい色を増やさない)。スマホ優先、タップできる所は44px以上
- 辞書データを使う場合は Wiktionary(kaikki.org)の CC BY-SA 4.0 の出典を表示する

## 3. X 投稿文のルール

- 日本語で全角140字以内。URL は `url=` で別に付くので本文に含めない(`make_link.py` が数える)
- 1行目で「へえ」と思える意外な事実を出す
- 最後にハッシュタグ1〜2個(例: `#言語学習 #モンゴル語`)
- 事実は記事に書いてある範囲にとどめる。記事が「〜ともいわれる」と書いている点を言い切らない
- 画像は Web Intent では付けられない。画像があるとよい投稿は、報告に「画像を付けるなら: ○○」と一言添える
- 告知のみの場合も、記事はすでに公開済みなので、リンクはすぐ使える
