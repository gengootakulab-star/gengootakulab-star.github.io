const NAV=[["HOME","index.html"],["TOOLS","tools.html"],["NOTES","notes.html"],["ABOUT","about.html"]];
const page=document.body.dataset.page;
document.body.insertAdjacentHTML("afterbegin",
'<a class="skip" href="#main">本文へ移動</a><header class="hd"><div class="wrap"><a class="brand" href="index.html"><img src="icon-96.png" alt="" width="36" height="36"><span>言語オタクの多言語学習ラボ<small>MY LANGUAGE PLAYGROUND</small></span></a><button class="mb" aria-label="メニューを開く" aria-expanded="false" aria-controls="nav">☰</button><nav id="nav" aria-label="メイン">'+
NAV.map(([t,h])=>`<a href="${h}"${h.startsWith(page)?' aria-current="page"':""}>${t}</a>`).join("")+"</nav></div></header>");
document.body.insertAdjacentHTML("beforeend",'<footer><div class="wrap">© 言語オタクの多言語学習ラボ ・ 個人が運営するサイトです ・ 辞書データ: Wiktionary(CC BY-SA・GFDL)<br>閲覧数をCookieなしで集計しています(GoatCounter)<br><a href="https://forms.gle/c2BxTpxS1v8K5iba6" target="_blank" rel="noopener">誤りの報告・ご意見(フォーム)</a></div></footer>');
const mb=document.querySelector(".mb"),nav=document.getElementById("nav");
mb.onclick=()=>{const o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
nav.addEventListener("click",e=>{if(e.target.tagName==="A")nav.classList.remove("open")});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* lang は文字列でも配列でも使えます(配列のときは「 · 」で区切って表示) */
const langs=o=>[].concat(o.lang||[]);
function card(o,kind){const soon=o.soon||!o.href,tag=soon?"div":"a",at=soon?' class="card soon"':` class="card" href="${esc(o.href)}"`;
const badge=soon?'<span class="badge">準備中</span>':"";
if(kind==="tool")return`<${tag}${at}><span class="en">${esc(o.sub)}</span><h3>${esc(o.name)}${badge}</h3><p>${esc(o.desc)}</p><div class="meta">${o.tags.map(esc).join(" ・ ")}</div></${tag}>`;
return`<${tag}${at}><span class="en">${langs(o).map(esc).join(" · ")} · ${esc(o.theme)}</span><h3>${esc(o.title)}${badge}</h3><p>${esc(o.desc)}</p><div class="meta">${o.date?esc(o.date):""}</div></${tag}>`}
function list(id,items,kind,keys){const el=document.getElementById(id);if(!el)return;
const draw=f=>{el.innerHTML=items.filter(f).map(o=>card(o,kind)).join("")};draw(()=>true);
const fb=document.getElementById(id+"-filter");if(!fb)return;
/* data-by="lang" の絞り込み(トップページ)は、言語だけのチップにして件数も出します */
const byLang=fb.dataset.by==="lang",k=byLang?o=>[o.tags[0]]:keys;
const vals=[...new Set(items.flatMap(k))],cnt=v=>items.filter(o=>k(o).includes(v)).length;
fb.innerHTML=["すべて",...vals].map((v,i)=>`<button type="button" data-v="${esc(v)}" aria-pressed="${i===0}">${esc(v)}${byLang?`<span class="n">${i?cnt(v):items.length}</span>`:""}</button>`).join("");
fb.onclick=e=>{const b=e.target.closest("button");if(!b)return;fb.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));
const v=b.dataset.v;draw(o=>v==="すべて"||k(o).includes(v))}}
list("tools",TOOLS,"tool",o=>o.tags);
list("notes",NOTES,"note",o=>[...langs(o),o.theme]);

/* 閲覧数の集計(GoatCounter)。コードを変えるときは下の1行だけ直します */
const GC_CODE="dream";
{const g=document.createElement("script");g.async=true;g.dataset.goatcounter="https://"+GC_CODE+".goatcounter.com/count";g.src="//gc.zgo.at/count.js";document.head.appendChild(g)}
