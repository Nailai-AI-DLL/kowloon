// Package two sets of unmodified game captures into an offline comparison page.
// Capture the same keys in tools/look.mjs with SHOT_PREFIX=prev- and SHOT_PREFIX=new-.
import { readFileSync, writeFileSync } from 'node:fs'
const views = [
  ['pipeRoad', '龍津路', '士多門口往上看，粗管繞過樑柱，細電線沿著管架往下垂。'],
  ['cornerEast', '街口', '看看對街的綠色霓虹燈，再看看左下方的酒家橫匾。'],
  ['door22', '門牌', '22 號的門牌和二樓入口橫牌都換了白底黑字。'],
  ['pipeLane', '肉檔側巷', '沿著通往天井的箭頭走，頭頂有一排接駁過的喉管。'],
  ['pipeHall', '二樓', '光管旁邊加了吊架，電線穿過走廊，繞往兩邊的住戶。'],
  ['door207', '走廊盡頭', '門牌也染上了走廊的紅光。'],
]
const data = (name, mime) => 'data:' + mime + ';base64,' + readFileSync(name).toString('base64')
const photos = views.map(([key]) =>
  ['prev-', 'new-'].map(pre => data('.cache/' + pre + key + '.jpg', 'image/jpeg')),
)
writeFileSync(
  'releases/02B.1/Compare.html',
  `<!doctype html>
<html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>九龍寨城 · 等埋佢｜街景與聲音對照</title>
<style>
*{box-sizing:border-box}body{margin:auto;max-width:1130px;padding:3vh 4vw 6vh;background:#0e1413;color:#e4ddc9;font:16px/1.6 system-ui,sans-serif}
header,nav,section{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:.45em}h1{font:600 clamp(21px,3vw,34px) serif;letter-spacing:.13em;margin:0}small{color:#b4c5b9;letter-spacing:.13em}nav{margin:1em 0;justify-content:start}button{font:inherit;color:inherit;background:none;border:1px solid #53655d;padding:.24em .8em;cursor:pointer}
button[aria-pressed=true]{background:#e3d6ad;border-color:#e3d6ad;color:#15211e}button:hover{border-color:#efc474}
figure{position:relative;isolation:isolate;width:min(100%,109vh);margin:auto;aspect-ratio:8/5;--edge:37%;overflow:hidden}img,input{position:absolute;inset:0;width:100%;height:100%;margin:0}#before{clip-path:inset(0 calc(100% - var(--edge)) 0 0)}input{cursor:ew-resize;opacity:0;touch-action:pan-y;z-index:3}figure:focus-within{outline:2px solid #eac794}figure:after{position:absolute;content:"";top:0;bottom:0;left:var(--edge);border-left:2px solid #ffedc8}
i{position:absolute;left:var(--edge);top:50%;translate:-50% -50%;font:21px/36px system-ui;text-align:center;width:36px;color:#131811;background:#fff1ce;border-radius:50%;z-index:1}
b{position:absolute;top:10px;left:10px;background:#111c;padding:3px 8px;color:white;font:14px/1.5 monospace}b+b{left:auto;right:10px}p{margin:.5em 0}section{border-top:1px solid #526560;margin-top:1em;padding-top:.65em}label{width:48%}audio{display:block;width:100%;margin-top:.3em;height:35px} @media(max-width:620px){label{width:100%}nav{font-size:14px}button{padding:.22em .5em}p{font-size:14px}}
</style>
<header><h1>九龍寨城 · 等埋佢</h1><small>實機對照　02B → 02B.1</small></header>
<nav>${views.map(([key, name], i) => '<button data-index="' + i + '">' + name + '</button>').join('')}</nav>
<figure><img id="after" alt="02B.1"><img id="before" alt="02B"><b>02B</b><b>02B.1</b><i>↔</i><input aria-label="拖曳比較，左為舊版，右為新版" type="range" min="0" max="100" value="37"></figure>
<p aria-live="polite" id="note"></p><small>左右拖曳看變化，或使用方向鍵。左側為 02B，右側為 02B.1。</small>
<section>${[
    ['daily', '日常對白 · 10 句'],
    ['knock', '敲門回應 · 6 句，含粵語粗口'],
  ]
    .map(
      ([key, label]) =>
        '<label>' +
        label +
        '<audio preload="metadata" controls src="' +
        data('.cache/tenants/extra/' + key + '.mp3', 'audio/mpeg') +
        '"></audio></label>',
    )
    .join('')}</section>
<p><small>合成粵語試聽，遊戲中會隨距離和朝向改變音量。</small></p>
<script>
const views=${JSON.stringify(views)}, photos=${JSON.stringify(photos)}, buttons=[...document.querySelectorAll('button')]
const range=document.querySelector('input')
range.oninput=()=>document.querySelector('figure').style.setProperty('--edge',range.value+'%')
function show(index){
 document.querySelector('#before').src=photos[index][0]
 document.querySelector('#after').src=photos[index][1]
 document.querySelector('#note').textContent=views[index][2]
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
}
buttons.forEach((b,i)=>b.onclick=()=>show(i))
const samples=document.querySelectorAll('audio')
samples.forEach(a=>a.onplay=()=>samples.forEach(b=>{if(a!==b)b.pause()}))
show(0)
</script></html>`,
)
