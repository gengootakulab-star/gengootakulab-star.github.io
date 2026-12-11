"""週1告知用: 投稿文の文字数(Xの数え方)を確かめ、「Xで投稿」リンクを作る。

使い方: python3 .github/weekly/make_link.py 投稿文.txt 記事URL
出力: 1行目 重み付き文字数(URL込み、280以下ならOK) / 2行目 投稿リンク
"""
import sys
import urllib.parse
from pathlib import Path

sys.dont_write_bytecode = True  # __pycache__ を作らない
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from x_share import x_len  # 既存の数え方(全角2・半角1・URL 23)をそのまま使う

LIMIT = 280

text = Path(sys.argv[1]).read_text(encoding="utf-8").strip()
url = sys.argv[2]
weight = x_len(text + "\n" + url)
print(f"{weight}/{LIMIT}" + ("" if weight <= LIMIT else "  ← 長すぎます。本文を短くしてください"))
print("https://x.com/intent/post?text=" + urllib.parse.quote(text, safe="")
      + "&url=" + urllib.parse.quote(url, safe=""))
sys.exit(0 if weight <= LIMIT else 1)
