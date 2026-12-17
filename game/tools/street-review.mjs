// Run once per checkout. Save the original checkout in .cache/r20/base before editing.
import { createServer } from 'vite'
import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
const key = process.argv[2] || 'after'
const out = 'releases/01-R20/comparison/'
fs.mkdirSync(out, { recursive: true })
const root = path.resolve(key.startsWith('before') ? '.cache/r20/base' : '.')
const server = await createServer({
  root,
  configFile: false,
  cacheDir: path.resolve('.cache/r20/vite' + key),
  server: { port: 5266, host: '127.0.0.1', watch: null, hmr: false, fs: { allow: [process.cwd()] } },
})
await server.listen()
const browser = await chromium.launch({ channel: 'chrome' })
const errors = []
try {
  const p = await browser.newPage({ viewport: { width: 1280, height: 720 }, hasTouch: key.includes('touch') })
  p.on('pageerror', e => errors.push(e.message))
  p.on('console', m => {
    if (m.type() === 'error') {
      console.log(m.text().slice(0, 450))
      errors.push(m.text().slice(0, 450))
    }
  })
  await p.goto(server.resolvedUrls.local[0] + '?inspect')
  await p.waitForFunction(() => window.walk != null, null, { timeout: 60000 })
  await p.click('#go')
  const result = await p.evaluate(() => {
    const gl = view.gl,
      g = gl.getContext(),
      dbg = g.getExtension('WEBGL_debug_renderer_info')
    const memory =
      [...view.library.values()].reduce(
        (a, t) => a + 4 * t.image.width * t.image.height * (t.generateMipmaps ? 4 / 3 : 1),
        0,
      ) / 1048576
    window.capture = ([id, x, z, yaw, pitch, height = 1.54], power, n) => {
      const camera = view.eye
      camera.position.set(x, height, z)
      camera.rotation.set(pitch, yaw, 0, 'YXZ')
      camera.fov = 68
      camera.updateProjectionMatrix()
      const counts = {},
        render = gl.render
      gl.render = function (s, c) {
        const id =
          c === camera
            ? gl.getRenderTarget() === view.color
              ? 'main'
              : 'glass'
            : c === view.flash
              ? 'shadow'
              : c === view.reflection
                ? 'reflection'
                : 'other'
        const { triangles, calls } = gl.info.render
        render.call(this, s, c)
        const a = (counts[id] ??= { tris: 0, calls: 0 })
        a.tris += gl.info.render.triangles - triangles
        a.calls += gl.info.render.calls - calls
      }
      view.draw(3, power, 1)
      gl.render = render
      const { triangles, calls } = gl.info.render
      const img = gl.domElement.toDataURL('image/jpeg', 0.95).split(',')[1]
      const sample = new Uint8Array(4),
        times = []
      for (let j = -8; j < n; j++) {
        const start = performance.now()
        view.draw(3, power, 1)
        g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, sample)
        if (j >= 0) times.push(+(performance.now() - start).toFixed(2))
      }
      return { img, id, power, triangles, calls, counts, times }
    }
    return {
      gpu: g.getParameter(dbg.UNMASKED_RENDERER_WEBGL),
      memory,
      tex: view.library.size,
      w: g.drawingBufferWidth,
      h: g.drawingBufferHeight,
      results: [],
    }
  })
  console.log(result)
  const shots = [
    ['spirit', -0.19, -0.589, 1.57, -0.18, 0.63],
    ['offer', -0.48, -0.54, 1.62, -0.81],
    ['boxes', -0.2, 0.05, 1.24, -0.41],
    ['ledger', -0.5, -4, 1.57, -0.8],
    ['goods', -0.54, -3.42, 1.75, -0.32],
    ['ash', 0.31, -12.52, -1.57, -0.15, 0.46],
    ['meters', 0.04, -4.64, -1.57, -0.42],
    ['pipes', 0.19, -6.38, 1.57, -0.4],
    ['drain', -0.19, -8.28, 1.87, -1.09],
    ['return', -0.06, -24.1, 1.57, -0.39],
    ['pier', 0.07, -28.2, -0.68, -0.19],
    ['steps', 0, -28.22, 0, -0.56],
    ['landing', 0.02, -30.91, 1.22, -0.21, 2.695],
    ['cuts', -0.072, -15.09, 0.055, 0.115],
    ['block', 0.416, -15.133, -0.036, -0.536],
    ['tray', -0.343, -15.14, -0.125, -0.626],
    ['hooks', -0.67, -15.044, -0.456, 0.18],
    ['clinic', -0.35, -7.72, -1.57, 0.47],
    ['shopSide', -0.14, -2.57, 0.79, 0.57],
    ['wingSide', -0.58, -14.6, -0.88, 0.55],
    ['backDoor', -1.81, -16.11, 1.571, -0.09],
    ['endDoor', 0.57, -24.8, 1.571, -0.09],
    ['entry', 0, -0.247, 0, -0.035],
    ['table', -0.52, -4.56, -1.57, -0.08],
    ['shop', 0.49, -3.86, 1.57, 0.14],
    ['gate', 0.62, -7.79, 1.57, -0.087],
    ['tv', -0.57, -10.96, -1.77, -0.058],
    ['market', 0.005, -13.44, 0, -0.044],
    ['counter', 0.156, -14.72, 0.068, -0.427],
    ['lane', 2, -15, 0.85, 0],
    ['shelf', -1.86, -17.49, 1.47, -0.036],
    ['sew', -1.95, -20.47, 1.57, 0],
    ['curtain', 1.53, -14.29, -1.57, 0.01],
    ['exit', 0, -25, 0, 0],
  ]
  for (const shot of shots)
    for (const power of [0, 1]) {
      const { img, ...row } = await p.evaluate(
        a => capture(...a),
        [shot, power, Number(process.argv[3] || 3)],
      )
      if (img) {
        const f = out + key + '-' + row.id + (power ? '-lit' : '') + '.jpg'
        fs.writeFileSync(f, Buffer.from(img, 'base64'))
        await sharp(f)
          .resize(400)
          .toFile('.cache/r20/' + key + row.id + (power ? '-lit' : '') + '.jpg')
      }
      console.log(row.id, power, row.triangles, row.calls, row.times[0])
      result.results.push(row)
    }
  if (errors.length) throw Error(errors[0])
  fs.writeFileSync(out + key + '.json', JSON.stringify(result, null, 2))
} finally {
  await browser.close()
  await server.close()
}
