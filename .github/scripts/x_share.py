"""新しく追加された記事から、Xの投稿画面リンク（ワンタップ投稿用）を作る。

使い方: python x_share.py note-xxx.html [note-yyy.html ...]
出力: GitHub Issue の本文（Markdown）を標準出力へ。タイトルは ISSUE_TITLE 行で渡す。
"""
import html
import json
import re
import sys
import unicodedata
import urllib.parse
from pathlib import Path

SITE = "https://gengootakulab-star.github.io/"
ROOT = Path(__file__).resolve().parents[2]

# data.js の lang コード → ハッシュタグ
LANG_TAGS = {
    "ASSAMESE": "アッサム語",
    "ENGLISH": "英語",
    "FINNISH": "フィンランド語",
    "HINDI": "ヒンディー語",
    "INDONESIAN": "インドネシア語",
    "IPA": "発音記号",
    "JAPANESE": "日本語",
    "KHMER": "クメール語",
    "LAO": "ラオス語",
    "MONGOLIAN": "モンゴル語",
    "MYANMAR": "ミャンマー語",
    "SWAHILI": "スワヒリ語",
    "THAI": "タイ語",
}
COMMON_TAGS = ["多言語学習"]
MAX_LANG_TAGS = 3
LIMIT = 270  # X の上限は280（重み付き）。数え方のずれに備えて少し余裕を持たせる
URL_WEIGHT = 23  # URL は長さに関係なく 23 として数えられる


def x_len(text: str) -> int:
    """X の数え方: 日本語などの全角は2、半角は1、URLは23。"""
    total = 0
    for part in re.split(r"(https?://\S+)", text):
        if re.match(r"https?://", part):
            total += URL_WEIGHT
            continue
        for ch in part:
            cp = ord(ch)
            light = (
                cp <= 0x10FF
                or 0x2000 <= cp <= 0x200D
                or 0x2010 <= cp <= 0x201F
                or 0x2032 <= cp <= 0x2037
            )
            total += 1 if light else 2
    return total


def from_data_js(filename: str):
    text = (ROOT / "data.js").read_text(encoding="utf-8")
    for line in text.splitlines():
        if f'href:"{filename}"' in line and not line.lstrip().startswith("/*"):
            def field(name):
                m = re.search(name + r':"((?:[^"\\]|\\.)*)"', line)
                return m.group(1) if m else ""
            langs = re.search(r'lang:\[([^\]]*)\]', line) or re.search(r'lang:"([^"]*)"', line)
            codes = re.findall(r'[A-Z]+', langs.group(1)) if langs else []
            return field("title"), field("desc"), codes
    return "", "", []


def from_html(filename: str):
    text = (ROOT / filename).read_text(encoding="utf-8")
    def meta(prop):
        m = re.search(r'<meta (?:property|name)="' + prop + r'" content="([^"]*)"', text)
        return html.unescape(m.group(1)) if m else ""
    title = meta("og:title")
    if not title:
        m = re.search(r"<title>(.*?)</title>", text, re.S)
        title = html.unescape(m.group(1)).split(" | ")[0].strip() if m else filename
    return title, meta("og:description") or meta("description")


def build_post(filename: str):
    title, desc, codes = from_data_js(filename)
    h_title, h_desc = from_html(filename)
    title = title or h_title
    desc = desc or h_desc
    url = SITE + filename
    tags = [LANG_TAGS[c] for c in codes if c in LANG_TAGS][:MAX_LANG_TAGS] + COMMON_TAGS
    tag_line = " ".join("#" + t for t in tags)

    def compose(d):
        parts = ["新しい記事を書きました📝", title]
        if d:
            parts.append(d)
        parts += [url, tag_line]
        return "\n\n".join(parts)

    text = compose(desc)
    if x_len(text) > LIMIT:
        # 説明文を「。」の区切りで短くし、それでも長ければ文字単位で切る
        sentences = [s + "。" for s in desc.split("。") if s]
        while sentences and x_len(compose("".join(sentences))) > LIMIT:
            sentences.pop()
        d = "".join(sentences)
        if not d:
            d = desc
            while d and x_len(compose(d + "…")) > LIMIT:
                d = d[:-1]
            d = d + "…" if d else ""
        text = compose(d)
    if x_len(text) > LIMIT:  # タイトルが長すぎる場合は説明なし
        text = compose("")
    return title, url, text


def main(files):
    files = [f for f in files if f != "note-template.html" and (ROOT / f).exists()]
    if not files:
        print("ISSUE_TITLE=")
        return
    blocks = []
    titles = []
    for f in files:
        title, url, text = build_post(f)
        titles.append(title)
        intent = "https://x.com/intent/post?text=" + urllib.parse.quote(text, safe="")
        blocks.append(
            f"### {title}\n\n"
            f"## 👉 [Xで投稿する]({intent})\n\n"
            f"投稿文（{x_len(text)}/280）:\n\n```\n{text}\n```\n\n"
            f"記事: {url}\n"
        )
    body = (
        "新しい記事が公開されました。「Xで投稿する」をタップすると、投稿文が入った状態でXが開きます。"
        "内容を確認して「ポスト」を押してください。\n\n"
        "※ 公開直後はページの反映に1〜2分かかることがあります。リンクカードが出ない場合は少し待ってから投稿してください。\n\n"
        + "\n---\n\n".join(blocks)
        + "\nこの Issue は自動で閉じています（閉じたままでもリンクは使えます）。\n"
    )
    print("ISSUE_TITLE=" + json.dumps("📣 Xに投稿: " + " / ".join(titles), ensure_ascii=False))
    print(body)


if __name__ == "__main__":
    main(sys.argv[1:])
