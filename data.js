/* ツールと記事の一覧はここに追加します */
/* TOOLS の tags は、1つ目を言語にします(トップページの言語チップに使います) */
const TOOLS=[
{name:"単語分解ツール(ミャンマー語)",sub:"言葉の構造を調べてみる",desc:"ミャンマー語の単語を、音節・子音・母音・声調に分けて、発音記号と意味を調べます。",tags:["ミャンマー語","分解"],href:"/myanmar-words/"},
{name:"クメール語 単語分解",sub:"文字の仕組みを調べてみる",desc:"クメール語の単語を、子音・足・母音記号に分けて、a系列・o系列と読みの目安を調べます。",tags:["クメール語","分解"],href:"/khmer-words/"},
{name:"インドネシア語 単語クイズ",sub:"覚えた語彙を試してみる",desc:"カテゴリーや場面ごとのフレーズで単語を学び、ストックした単語からクイズを出します。日→インドネシア語、インドネシア語→日も選べます。",tags:["インドネシア語","クイズ"],href:"/indonesian-quiz/"},
{name:"スワヒリ語 動詞の分解・組み立て",sub:"1語の文を組み立ててみる",desc:"スワヒリ語の動詞を、主語・時・目的語・語根に分けて色分けします。ボタンを選んで、1語の文を組み立てることもできます。",tags:["スワヒリ語","分解"],href:"/swahili-words/"},
{name:"モンゴル文字 縦書き単語帳",sub:"縦に書く文字を分けてみる",desc:"モンゴル語の単語を、伝統的なモンゴル文字の縦書きで表示します。1文字ずつに分けて、語頭・語中・語末の形を調べられます。",tags:["モンゴル語","分解"],href:"/mongol-bichig/"},
{name:"フィンランド語 単語分解",sub:"格のしくみを調べてみる",desc:"フィンランド語の単語を、語幹・複数の印・格語尾・所有接尾辞に分けて、15の格のどれなのかを日本語で説明します。katto → katolla のような子音の交替も表示します。",tags:["フィンランド語","分解"],href:"/finnish-words/"},
{name:"クメール文字おちもの",sub:"文字を組み立てて遊んでみる",desc:"上から降ってくるクメール文字のタイルを、順番にタップして単語を作るゲームです。子音と母音記号の組み合わせを、遊びながら覚えられます。",tags:["クメール語","ゲーム"],href:"/games/khmer-drop/"}
];
const NOTES=[
{lang:["FINNISH"],theme:"GRAMMAR",title:"格が15個?フィンランド語の格は、日本語の助詞だと思えば怖くない",desc:"15個の格も、名詞にくっつく日本語の助詞だと思えば身近に。場所の6つの格を3×2の表で整理し、よく使う順に、タップできる表とクイズで調べてみました。",date:"2026-11-30",href:"note-finnish-cases.html"},
{lang:["SWAHILI"],theme:"GRAMMAR",title:"Wajapani wawili wanaongea Kijapani。早口言葉みたいなスワヒリ語の名詞クラス",desc:"名詞の頭の部品が、形容詞にも動詞にもコピーされて文がそろう。人・言葉・国の言い分けから、場所のグループ、単数と複数の切り替え、仕分けクイズまで調べてみました。",date:"2026-11-30",href:"note-swahili-noun-classes.html"},
{lang:["KHMER"],theme:"TOOLS",title:"クメール語の「見えない区切り」　単語分解ツールの読みを直してみた",desc:"クメール語の単語分解ツールで、複合語の読みがずれていました。文字には書かれない「語の切れ目」をどう見分けるか、直し方と残った課題をまとめました。",date:"2026-11-19",href:"note-khmer-compound-reading.html"},
{lang:["ENGLISH","JAPANESE","MONGOLIAN","HINDI","KHMER"],theme:"ESSAY",title:"なんでこんなに面倒なの？言葉の「非合理」には、ちゃんと理由があった",desc:"英語の不規則動詞、日本語の音便、形が変わるモンゴル文字、ヒンディー語のそり舌音、消えるクメール語の r。学習者には面倒に見える仕組みが、なぜ生まれて残ったのかを調べてみました。",date:"2026-11-18",href:"note-why-irregular.html"},
{lang:["MONGOLIAN"],theme:"WRITING",title:"モンゴル文字は、背骨を一気に書く?なぞり書きで気になった、書き方の目安と書道家たち",desc:"なぞり書きで気になった「背骨は一気に書くの?」という疑問から、書き方の目安、文字をつくる6つの線、書道家たちと書く姿を見られる動画を調べてみました。",date:"2026-11-14",href:"note-mongolian-handwriting.html"},
{lang:["MONGOLIAN"],theme:"CULTURE",title:"遊牧の国は、詩の国だった？草原の暮らしと、頭がそろうモンゴルの詩",desc:"5種類の家畜とともに移り住む遊牧の暮らし、言葉に残る馬と草原、行の頭の音をそろえる詩、長い歌オルティンドーを調べてみました。",date:"2026-11-13",href:"note-mongolian-nomad-poetry.html"},
{lang:["MONGOLIAN"],theme:"WRITING",title:"VIVANTのバルカから、モンゴル文字へ。縦に書いて、左から右へ進む文字",desc:"チンギス・ハンとハンコの話から始まった文字の由来、アラム文字からの長い旅、形が変わる文字のしくみ、書道の世界を調べてみました。",date:"2026-11-13",href:"note-mongolian-script.html"},
{lang:["SWAHILI"],theme:"GRAMMAR",title:"タモリさんのあれは本物?スワヒリ語は1語で文になる",desc:"ninakupenda は1語で「私はあなたを愛している」。本物のスワヒリ語の音としくみを調べてみました。外来語、ケニアの言語事情、スワヒリラップにも寄り道します。",date:"2026-11-10",href:"note-swahili-verbs.html"},
{lang:["IPA"],theme:"PHONETICS",title:"ハテナみたいな発音記号が好きなので、IPAを読めるようになりたい",desc:"カタカナで書けないクメール語の音がきっかけで、発音記号IPAの読み方を調べてみました。推しの記号は、喉を閉める音を表すハテナのような形の記号です。",date:"2026-11-09",href:"note-ipa.html"},
{lang:["MYANMAR"],theme:"WRITING",title:"ミャンマー文字の記号はどこに付く?",desc:"子音の上下左右に付く記号を図で整理。文字を1つずつ足しながら、記号の動きを観察してみました。",date:"2026-11-09",href:"note-myanmar-marks.html"},
{lang:["KHMER","THAI","LAO"],theme:"WRITING",title:"クメール語・タイ語・ラオス語——似ているけれど何が違う？",desc:"似た文字を持つ3言語を、文字・発音・文法から比べてみる。ラオス語の「ぱにゃにゃん」も。",date:"2026-11-06",href:"note-khmer-thai-lao.html"},
{lang:["INDONESIAN"],theme:"GRAMMAR",title:"インドネシア語の「-nya」って何者？4つの用法を整理してみた",desc:"インドネシア語でよく見かける「-nya」を、所有・目的語・特定・性質や程度の4つの使い方に分けて整理してみました。",date:"2026-11-05",href:"note-indonesian-nya.html"},
{lang:["ASSAMESE"],theme:"WRITING",title:"紅茶の産地アッサムには、独自の言語と文字がある",desc:"紅茶の産地として有名なインド北東部のアッサム州について、独自の言語・アッサム語と文字、多様な民族の言語を調べてみました。",date:"2026-11-05",href:"note-assam.html"},
{lang:["KHMER","MYANMAR","THAI"],theme:"WRITING",title:"クメール文字もタイ文字も？ブラーフミー文字の子孫たち",desc:"クメール文字、ミャンマー文字、タイ文字などの共通の祖先「ブラーフミー文字」と、そこから広がった文字たちについて調べてみました。",date:"2026-11-05",href:"note-brahmi-scripts.html"},
{lang:["KHMER"],theme:"TOOLS",title:"クメール語の文字を分解してみたい！単語分解ツールを作ってみた",desc:"クメール語の文字の仕組みが分かりづらくて、単語を入力すると構成を分解して表示するツールをAIで作ってみました。",date:"2026-11-05",href:"note-khmer-word-tool.html"},
{lang:["MYANMAR"],theme:"TOOLS",title:"ミャンマー語の単語分解ツールを作ってみた！文字の組み合わせと発音の仕組みを理解する",desc:"文字の組み合わせが分かりづらくて、単語を分解して役割を確認できるツールをAIで作ってみました。",date:"2026-11-04",href:"note-myanmar-word-tool.html"},
{lang:["KHMER","MYANMAR"],theme:"WRITING",title:"ミャンマー文字とクメール文字は似ている？実は共通のルーツがあった！",desc:"クメール語を先に学んでいて気づいた、ミャンマー文字との意外な共通点。",date:"2026-11-02",href:"note-khmer-myanmar-script.html"}
/* 記事を足す例: {lang:"KHMER",theme:"WRITING",title:"…",desc:"…",date:"2026-11-01",href:"note-xxxx.html"} */
];
