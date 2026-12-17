import fs from 'node:fs'
import sharp from 'sharp'
const dir = 'releases/01-R20/',
  data = dir + 'comparison/'
const names = {
  spirit: '門口土地',
  offer: '供桌',
  boxes: '紙箱',
  ledger: '賒數簿',
  goods: '零食',
  ash: '香爐',
  meters: '電錶牆腳',
  pipes: '水錶與磚牆',
  drain: '渠口地磚',
  return: '巷尾牆腳',
  pier: '梯口柱角',
  steps: '樓梯踏面',
  landing: '梯間牆身',
  cuts: '吊肉近景',
  block: '砧板切片',
  tray: '不鏽鋼肉盤',
  hooks: '掛鈎側面',
  clinic: '華安牙科',
  shopSide: '士多膠字',
  wingSide: '肉檔包邊',
  backDoor: '側巷門聯',
  endDoor: '巷尾門聯',
  entry: '龍津路入口',
  table: '窗台飯桌',
  shop: '德記士多',
  gate: '十四號門聯',
  tv: '電視人家',
  market: '榮記鮮肉',
  counter: '磅秤與砧板',
  lane: '肉檔側巷',
  shelf: '雜物架',
  sew: '衣車與床鋪',
  curtain: '床簾燈影',
  exit: '樓梯口',
}
const versions = ['before', 'after'],
  sets = versions.map(v => JSON.parse(fs.readFileSync(data + v + '.json')))
for (const set of sets) {
  if (
    set.results.length !== Object.keys(names).length * 2 ||
    set.gpu !== sets[0].gpu ||
    set.w !== sets[0].w ||
    set.h !== sets[0].h
  )
    throw Error('Different benchmark conditions')
  set.results.forEach((r, i) => {
    if (
      r.id !== Object.keys(names)[Math.floor(i / 2)] ||
      r.power !== i % 2 ||
      r.times.length !== sets[0].results[0].times.length
    )
      throw Error(r.id)
  })
}
const p95 = sets.map(s => {
  const t = s.results.flatMap(r => r.times).sort((a, b) => a - b)
  return t[Math.ceil(t.length * 0.95) - 1]
})
for (const [i, s] of sets.entries()) {
  const mean = key => s.results.reduce((n, r) => n + key(r), 0) / s.results.length
  console.log(versions[i], {
    main: mean(r => r.counts.main.tris),
    all: mean(r => r.triangles),
    calls: mean(r => r.calls),
    maxCalls: Math.max(...s.results.map(r => r.calls)),
    p95: p95[i],
  })
}
const jpg = (key, v) => fs.readFileSync(data + v + '-' + key + '.jpg')
const med = a => {
  a = [...a].sort((x, y) => x - y)
  return (a[Math.floor(a.length / 2)] + a[Math.floor((a.length - 1) / 2)]) / 2
}
const avg = a => a.reduce((s, x) => s + x, 0) / a.length
const tabs = Object.keys(names)
  .map(key => '<button data-id="' + key + '">' + names[key] + '</button>')
  .join('')
const pics = Object.fromEntries(
  Object.keys(names)
    .flatMap(k => [k, k + '-lit'])
    .map(k => [k, versions.map(v => 'data:image/jpeg;base64,' + jpg(k, v).toString('base64'))]),
)
const metrics = [
  ['主畫面三角形', r => r.counts.main.tris],
  ['全幀三角形', r => r.triangles],
  ['繪製呼叫', r => r.calls, 1],
  ['同步繪製 ms', r => med(r.times), 2],
]
const rows = sets[0].results
  .map(
    (r, i) =>
      '<tr data-key="' +
      r.id +
      '"><td>' +
      names[r.id] +
      ' · ' +
      (r.power ? '開' : '關') +
      '</td>' +
      metrics
        .map(
          ([, get, d]) =>
            '<td>' +
            sets
              .map(s => get(s.results[i]).toLocaleString('en-US', { maximumFractionDigits: d || 0 }))
              .join(' → ') +
            '</td>',
        )
        .join('') +
      '</tr>',
  )
  .join('')
const summary = metrics
  .map(
    ([name, get, d], index) =>
      '<div>' +
      name +
      '<strong>' +
      sets
        .map(s =>
          (index === 3 ? med(s.results.flatMap(r => r.times)) : avg(s.results.map(get))).toLocaleString(
            'en-US',
            { maximumFractionDigits: d || 0 },
          ),
        )
        .join(' → ') +
      '</strong></div>',
  )
  .join('')
fs.writeFileSync(
  dir + 'Compare.html',
  `<!doctype html><html lang="zh-Hant"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>龍津路 · 01-R20</title>
<style>
body{margin:28px auto;padding:0 4%;max-width:1200px;background:#101716;color:#cfcec0;font:15px/1.65 system-ui}h1,h2{color:#faf2d9;font-family:serif;margin:10px 0}small{color:#e7a571;letter-spacing:.18em}button{font:inherit;background:#202c29;border:none;color:inherit;padding:6px 12px;margin:2px;cursor:pointer}button.on,tr.on{background:#67412b;color:white}
figure{margin:15px 0;position:relative;aspect-ratio:16/9;--cut:50%}img,input{width:100%;height:100%;position:absolute;inset:0;margin:0}#old{clip-path:inset(0 calc(100% - var(--cut)) 0 0)}input{opacity:0;cursor:ew-resize}i{position:absolute;left:var(--cut);height:100%;border-left:2px solid ivory}i:after{content:'↔';position:absolute;top:48%;left:-18px;background:ivory;color:black;border-radius:50%;width:34px;text-align:center;font-size:20px}b{position:absolute;top:10px;left:10px;background:#111b;padding:3px 12px}figure:has(input:focus-visible){outline:2px solid #efb385}b+b{left:auto;right:10px}section{display:flex;flex-wrap:wrap;gap:20px;justify-content:space-between}strong{display:block;color:#efb385;font-size:20px}table{width:100%;white-space:nowrap;text-align:right;border-collapse:collapse;font-variant-numeric:tabular-nums}td,th{padding:7px;border-bottom:1px solid #354340}td:first-child,th:first-child{text-align:left}
</style><small>KOWLOON　/　01-R20</small><h1>城寨夜色　精修前後</h1>選擇鏡位，左右拖曳分界線。可切換手電筒或單看一個版本。<nav>${tabs}</nav><button id="lamp" aria-pressed="true" style="color:#f3c495;border:1px solid #835e39;margin-top:12px">手電筒　開</button> <span id="angle"></span><figure><img id=newer alt=精修後><img id=old alt=精修前><b>01-R16</b><b>01-R20</b><i></i><input type=range aria-label=精修前佔比></figure><button data-cut="100">只看 01-R16</button><button data-cut="50">左右比較</button><button data-cut="0">只看 01-R20</button>
<h2>34 個鏡位 × 手電筒開關</h2><section>${summary}</section>
<p>${sets[0].gpu} · ${sets[0].w} × ${sets[0].h} · Chrome<br>固定鏡位、視角 68°、時間 3 秒。每個條件共測 ${sets[0].results[0].times.length} 次，分 ${sets[0].rounds || 1} 輪，每輪先預熱八次。上方為 68 組平均，耗時採全部樣本中位數。第 95 百分位耗時為 ${p95.join(' → ')} ms。同步讀回一個像素，包含等待 GPU 的時間，不代表遊玩 FPS。全幀計入反射、陰影、透射與後處理。</p>
<p>共用貼圖估算 ${sets.map(s => s.memory.toFixed(1)).join(' → ')} MiB，按 RGBA8 與 mipmaps 估計，未計渲染目標與其他記憶體。桌面參考上限為主畫面 45 萬、全幀 120 萬三角形、250 次呼叫、384 MiB。最高繪製呼叫 ${sets.map(s => Math.max(...s.results.map(r => r.calls))).join(' → ')} 次。</p>
<div style="overflow:auto"><table><tr><th>鏡位 · 手電筒</th>${metrics.map(([n]) => '<th>' + n + '</th>').join('')}</tr>${rows}</table></div>
<script>const pics=${JSON.stringify(pics)};let current,lit=true;const lamp=document.getElementById('lamp');lamp.onclick=()=>{lit=!lit;lamp.setAttribute('aria-pressed',String(lit));lamp.textContent=lit?'手電筒　開':'手電筒　關';show(current)};function show(id){current=id;const key=id+(lit?'-lit':'');document.querySelector('#angle').textContent=${JSON.stringify(names)}[id];document.querySelector('#old').src=pics[key][0];document.querySelector('#newer').src=pics[key][1];document.querySelectorAll('button,tr').forEach(n=>n.classList.toggle('on',(n.dataset.id||n.dataset.key)===id))}document.querySelectorAll('[data-cut]').forEach(b=>b.onclick=()=>{const r=document.querySelector('input');r.value=b.dataset.cut;r.dispatchEvent(new Event('input'))});document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>show(b.dataset.id));document.querySelector('input').oninput=e=>{const v=+e.target.value;document.querySelector('figure').style.setProperty('--cut',v+'%');document.querySelector('b').hidden=v<12;document.querySelector('b+b').hidden=v>88;document.querySelector('i').hidden=v===0||v===100};show('entry')</script></html>`,
)
const layers = []
for (const [i, k] of ['entry','market-lit','offer-lit'].entries())
  for (const [j, v] of versions.entries())
    layers.push({ input: await sharp(jpg(k, v)).resize(720).png().toBuffer(), top: i * 413, left: j * 728 })
await sharp({ create: { width: 1448, height: 1231, channels: 3, background: '#101716' } })
  .composite(layers)
  .jpeg({ quality: 94 })
  .toFile(dir + 'Preview.jpg')
