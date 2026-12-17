import { chromium } from 'playwright'
import { createServer } from 'vite'
import fs from 'node:fs'
const server = await createServer({ server: { port: 5294, host: '127.0.0.1', hmr: false, watch: null } })
await server.listen()
const b = await chromium.launch({ channel: 'chrome' })
try {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  p.on('pageerror', e => errors.push(e.message))
  p.on('console', m => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 450))
  })
  await p.goto(server.resolvedUrls.local[0] + '?inspect&stats')
  await p.click('#go', { timeout: 90000 })
  await p.waitForTimeout(700)
  const shot = p.waitForEvent('download', { timeout: 45000 })
  await p.keyboard.press('p')
  await p.evaluate(() => view.draw(3, 1, 1))
  console.log((await shot).suggestedFilename())
  const rows = await p.evaluate(() => {
    const g = view.gl.getContext(),
      cam = view.eye,
      u = view.optics,
      pixel = new Uint8Array(4)
    const rows = []
    for (const [label, q, fog, gi, moving] of [
      ['低', 0.58, 1, 1, false],
      ['中', 0.8, 1, 1, false],
      ['高', 1, 1, 1, false],
      ['電影', 1.1, 1, 1, false],
      ['高 · 移動', 1, 1, 1, true],
      ['電影 · 移動', 1.1, 1, 1, true],
      ['關閉新增光霧', 1, 0, 1, false],
      ['關閉新增間接光與遮蔽', 1, 1, 0, false],
      ['兩者皆關', 1, 0, 0, false],
      ['隨身攝影機', 1, 1, 1, false],
    ]) {
      view.quality = q
      view.resize()
      u.effects.set(fog, gi)
      u.body = label === '隨身攝影機'
      const samples = []
      for (let i = -6; i < 24; i++) {
        cam.position.set(0, 1.54, -0.247)
        cam.rotation.set(-0.035, moving ? 0.002 * i : 0, 0, 'YXZ')
        const t = performance.now()
        view.draw(3, 1, 1)
        g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, pixel)
        if (i >= 0) samples.push(performance.now() - t)
      }
      samples.sort((a, b) => a - b)
      rows.push({
        label,
        ms: ((samples[11] + samples[12]) / 2).toFixed(2),
        size: g.drawingBufferWidth + ' × ' + g.drawingBufferHeight,
        img: g.canvas.toDataURL('image/jpeg', 0.93),
      })
    }
    return rows
  })
  console.log(
    rows.map(({ label, ms }) => [label, ms]),
    errors,
  )
  if (errors.length) throw Error(errors[0])
  const cards = rows
    .map(
      ({ label, ms, size, img }) =>
        `<article><h2>${label}</h2>${size} · ${ms} ms<img src="${img}"></article>`,
    )
    .join('')
  fs.writeFileSync(
    'releases/01-R20/Lighting.html',
    `<!doctype html><meta charset=utf-8><meta name="viewport" content="width=device-width, initial-scale=1"><title>城寨夜色 · 畫質實驗</title><style>body{background:#101614;color:#ddd;font:16px/1.7 sans-serif;margin:4vw}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,500px),1fr));gap:2vw}h2{color:#eca;margin-bottom:0}img{display:block;margin-top:10px;width:100%}</style><h1>城寨夜色　/　畫質實驗</h1>龍津路入口，手電筒開啟。每項預熱 6 幀，再同步讀回 24 幀取中位數。移動測試每幀水平轉動 0.002 弧度，圖為最後一幀。低、中為降解析度，電影模式在固定鏡頭累積歷史幀。保留原版烘焙照明和空氣粒子。<main>${cards}</main>`,
  )
} finally {
  await b.close()
  await server.close()
}
