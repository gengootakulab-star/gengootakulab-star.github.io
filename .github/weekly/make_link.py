"""X の「投稿画面リンク」(Web Intent)を作り、文字数を確かめる。

使い方:
  python3 .github/weekly/make_link.py <記事URL> <<'TXT'
  投稿文(複数行可)
  TXT

出力: 文字数(Xの数え方)、投稿リンク。本文が長すぎると終了コード1。
"""
import sys
import urllib.parse
from pathlib import Path

sys.dont_write_bytecode = True  # __pycache__ を残さない
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from x_share import x_len  # 全角=2・半角=1・URL=23 で数える

# X の上限は 280(全角140字)。url= で付くURL(23)と区切りの空白(1)を引き、少し余裕を持たせる
LIMIT = 280 - 24 - 6


def main():
    if len(sys.argv) != 2:
        sys.exit("使い方: make_link.py <記事URL>  (本文は標準入力から)")
    url = sys.argv[1]
    text = sys.stdin.read().strip()
    n = x_len(text)
    link = (
        "https://x.com/intent/post?text="
        + urllib.parse.quote(text, safe="")
        + "&url="
        + urllib.parse.quote(url, safe="")
    )
    print(f"文字数: {n}/{LIMIT}(全角換算 {n / 2:.0f}字)")
    print(link)
    if n > LIMIT:
        print("長すぎます。本文を短くしてください。", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
