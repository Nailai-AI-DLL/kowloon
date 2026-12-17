// Drive the real checkpoint start and tick functions in an isolated dev server.
import { createServer } from 'vite'
import path from 'node:path'
import { chromium } from 'playwright'
import fs from 'node:fs'
const b = await chromium.launch({ channel: 'chrome' })
const dir = 'releases/01-R12/'
const data = []
try {
  for (const id of ['before', 'after']) {
    const server = await createServer({
      root: path.resolve(id === 'before' ? '.cache/r12/base' : '.'),
      configFile: false,
      cacheDir: path.resolve('.cache/r12/vite' + id),
      server: { port: 5297, host: '127.0.0.1', hmr: false, watch: null, fs: { allow: [process.cwd()] } },
      plugins: [
        {
          name: 'review-only',
          enforce: 'pre',
          transform(code, url) {
            if (url.endsWith('/src/main.ts'))
              return (
                code.replace('requestAnimationFrame(run)', 'void 0') +
                '\nObject.assign(window,{title,enter,frame})'
              )
          },
        },
      ],
    })
    await server.listen()
    try {
      const p = await b.newPage({ viewport: { width: 1280, height: 720 } })
      const errors = []
      p.on('pageerror', e => errors.push(e.message))
      p.on('console', m => {
        if (m.type() === 'error') errors.push(m.text().slice(0, 380))
      })
      await p.goto(server.resolvedUrls.local[0] + '?inspect')
      await p.waitForFunction(() => window.walk && window.enter, null, { timeout: 90000 })
      const chapters = await p.evaluate(() => {
        view.gl.domElement.requestPointerLock = undefined
        return Array.from(document.querySelectorAll('[data-letter]'), b => b.dataset.letter)
      })
      console.log(id, chapters)
      if (chapters.length !== 15) throw Error('missing checkpoint')
      const rows = []
      for (const key of chapters) {
        const result = await p.evaluate(key => {
          window.title()
          window.enter(key)
          const g = view.gl.getContext(),
            pixel = new Uint8Array(4),
            samples = []
          const start = (window.simClock ??= performance.now())
          window.simClock += 23 * 16.6667
          if (key === '04b' || key === '04c') {
            const scene = key === '04b' ? shop : night
            for (let n = 0; n < 80; n++) scene.tick(0.05)
          }
          for (let i = 0; i < 23; i++) {
            view.gl.info.reset()
            const at = performance.now()
            window.frame(start + i * 16.6667)
            g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, pixel)
            if (i >= 8) samples.push(performance.now() - at)
          }
          samples.sort((a, b) => a - b)
          return {
            key,
            ms: samples[7].toFixed(2),
            calls: view.gl.info.render.calls,
            img: g.canvas.toDataURL('image/jpeg', 0.9),
          }
        }, key)
        console.log(key, result.ms, result.calls)
        rows.push(result)
      }
      if (errors.length) throw Error(errors[0])
      data.push(rows)
      await p.close()
    } finally {
      await server.close()
    }
  }
  const content = data[0]
    .map(
      ({ key }, i) =>
        '<h2>' +
        key +
        '</h2><section>' +
        data
          .map(
            (set, j) =>
              '<div>' +
              (j ? '01-R12' : '01-R9.5') +
              '　' +
              set[i].ms +
              ' ms　/　' +
              set[i].calls +
              ' calls<img src="' +
              set[i].img +
              '"></div>',
          )
          .join('') +
        '</section>',
    )
    .join('')
  fs.writeFileSync(
    dir + 'Checkpoints.html',
    '<!doctype html><html lang="zh-Hant"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>九龍寨城 · 章節巡覽</title><style>body{margin:4vw;background:#101614;color:#dfdcd2;font:16px/1.7 sans-serif}section{display:flex;gap:1vw}div{width:50%}img{width:100%;display:block}h2{color:#e7b780;border-top:1px solid #484537;padding-top:1em}@media(max-width:760px){section{display:block}div{width:100%}}</style><h1>有人住過　/　15 個章節起點</h1>含劇情畫面。依信箱順序啟動，1280 × 720，模擬步長 16.67 ms，預熱 8 幀後取 15 幀中位數。含遊戲更新與同步讀回。04B 與 04C 首段先推進 4 秒避開黑場，數據只代表開始時的負載。' +
      content,
  )
} finally {
  await b.close()
}
