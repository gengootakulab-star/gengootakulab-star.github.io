# STYLE.md

画像を作るときの決まりと、採用した画風の記録です。**画像を作る前に必ず読み、プロンプトに反映します。**
採用が決まるたびに書き足します。

## 1. 基本ルール

- **配色**: 白ベース + メイン1色 + アクセント1色(このサイトに載せる画像だけは、白の代わりにサイトの背景色をベースにする)
- **雰囲気**: ベージュ × 茶の、エレガント・ナチュラル
- **文字**: 明朝体 + 細い英字
- **形**: 円形・アーチ型の切り抜き
- **余白**: 多め

### 色

| 役割 | hex | 使うところ |
|---|---|---|
| ベース(白) | `#FFFFFF` | 背景・余白(ふだんはこちら) |
| ベース(サイト用) | `#F4F0E7` | このサイトに載せる画像の背景・余白 |
| メイン(ベージュ) | `#E6D6CB` | 広めの面、円・アーチの地 |
| アクセント(茶) | `#A6533D` | 文字、細い線、目立たせる1か所 |

サイト用のベース・ベージュ・茶は、`style.css` の `--bg`・`--sand`・`--ac` と同じ値です。

### 採用した画風・構図

採用した画像が出たら、次からもそろえたい点だけを書きます。

| 決まり | 元になった画像 | 日付 |
|---|---|---|
| (まだなし) | | |

### 避けること

試してみて合わなかったものを書きます。

- (まだなし)

## 2. プロンプトの型

英語で、下の順に書きます。必須条件は散文にせず、番号付きリストにします。`[ ]` を画像ごとに書きかえます。

```text
CONTEXT
[What the image is for, where it appears, aspect ratio.]

REFERENCE ROLES
[Image A: imitate only ___. Do not imitate ___.]
[If there is none: "No reference images."]

SUBJECT
[What is shown.]

COMPOSITION
1. [Position of the subject.]
2. [Viewpoint.]
3. Crop the main visual in a circle or an arch.
4. Keep generous empty space: [where, and roughly how much].

STYLE
1. Elegant, natural and calm.
2. [Medium: photograph, watercolor, flat illustration, etc.]
3. If text is required: Japanese in a Mincho serif typeface, Latin letters in a thin, light typeface. Exact text: "[___]"

LIGHT AND COLOR
1. Base: [white #FFFFFF / for images on this website: warm off-white #F4F0E7].
2. Main color: beige #E6D6CB.
3. Accent color: brown #A6533D, used sparingly.
4. No other dominant colors.
5. Light: [direction and softness].

CONSISTENCY
1. [Elements shared across the series: line weight, crop shape, margins, light direction.]
[If it is a single image: "Single image, not part of a series."]

DO NOT INCLUDE
1. Logos or trademarks of real companies.
2. Any text other than the exact text specified above.
3. [Anything else to leave out.]
```

## 3. 進め方

1. このファイルを読み、型に沿ってプロンプトを書く。
2. 生成したら必ず自分で画像を開き、参照画像や必須条件と1つずつ比べる。
3. ずれていたら直してから、運営者に見せる。
4. 見せるときに、失敗ややり直しの回数と理由も短く報告する。
5. プロンプトを `.github/image-prompts/` に残す(下の「プロンプトの記録」)。
6. 採用されたら、そろえたい点を「採用した画風・構図」に書き足す。

### 守ること

- 実在企業のロゴを入れない。
- 他人の絵を参照に使わない。
- Codex(抹茶)に描かせるときは、通常の承認・サンドボックス設定のまま使う。無効にしない。
- 現地の文字(クメール文字など)を画像に入れるときは、綴りを1字ずつ確かめる。

### プロンプトの記録

1画像1ファイルで、`.github/image-prompts/<YYYY-MM-DD>-<画像名>.md` に残します。

- 画像のファイル名、使ったツール
- 参照画像と、その役割
- 最終版のプロンプト全文
- やり直しの記録(何がずれて、どこを直したか)
- 結果(採用 / 不採用)
