import { chromium } from 'playwright'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const p = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
try {
  const errors = []
  p.on('console', m => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 1000))
  })
  p.on('pageerror', e => errors.push(e.message))
  await p.goto('http://127.0.0.1:5189/?inspect')
  await p.waitForFunction(() => window.walk != null)
  const info = await p.evaluate(async bridge => {
    const { view, walk } = window,
      gl = view.gl.getContext()
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const out = { gpu: gl.getParameter(info.UNMASKED_RENDERER_WEBGL), measurements: [] }
    const frame = () => new Promise(resolve => requestAnimationFrame(resolve))
    for (const [quality, power] of [
      [1, 0],
      [1, 1],
      [0.8, 1],
    ]) {
      view.quality = quality
      view.resize()
      walk.reset()
      const deltas = [],
        batch = [],
        triangles = []
      let t0 = 0
      for (let i = -20; i < 120; i++) {
        await frame()
        const t = performance.now()
        if (i >= 0) {
          deltas.push(t - t0)
          batch.push(view.gl.info.render.calls)
          triangles.push(view.gl.info.render.triangles)
        }
        t0 = t
        const d = Math.max(i, 0) * 0.391
        const x = 2.071 * Math.min(1, Math.max(0, (d - 13.05) / 1.83), Math.max(0, (21.965 - d) / 1.889))
        view.eye.position.set(x, 1.54 + Math.min(1.98, Math.max(0, ((d - 29.019) * 0.165) / 0.271)), -d)
        view.eye.rotation.y = 0.25 * Math.sin(i * 0.097) + (d > 14 && d < 17 ? 0.85 : 0)
        view.market.pose.open = d > 17 ? 1 : 0
        view.landing.pose.gate = d > 31.9 ? 1 : 0
        view.landing.pose.wet = 1
        view.landing.pose.red = 1
        view.landing.pose.rotation = i * 0.18
        if (bridge) {
          const a = Math.max(i, 0) / 120
          view.eye.position.set(9.42 + 8.51 * a, 3.52, -40.92)
          view.eye.rotation.set(
            -0.12 + 1.655 * Math.exp(-((a - 0.31) ** 2) * 132) - 0.55 * Math.exp(-((a - 0.6) ** 2) * 105),
            -Math.PI / 2 + Math.max(0, (a - 0.65) * 9.03),
            0,
            'YXZ',
          )
          Object.assign(view.landing.pose, { door: 1, gate: 1, bucket: 'carried' })
          Object.assign(view.landing.pose.bridge, {
            flight: (a - 0.31) * 10,
            open: 1,
            chain: 1,
            footprints: 11,
            guest: 14.7,
          })
        }
        view.draw(i * 0.016 + 1, power)
      }
      deltas.sort((a, b) => a - b)
      const sum = deltas.reduce((x, y) => x + y, 0)
      out.measurements.push({
        width: gl.canvas.width,
        height: gl.canvas.height,
        torch: !!power,
        frames: deltas.length,
        meanFPS: ((1000 * deltas.length) / sum).toFixed(1),
        p50: deltas[60].toFixed(1),
        p95: deltas[114].toFixed(1),
        calls: Math.max(...batch),
        tris: Math.max(...triangles),
      })
    }
    return out
  }, process.argv.includes('bridge'))
  console.log(JSON.stringify({ info, errors }, null, 2))
} finally {
  await browser.close()
}
