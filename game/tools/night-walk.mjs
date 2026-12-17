// Run once per checkout. Save the original checkout in .cache/r20/base before editing.
import { createServer } from 'vite'
import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
const key = process.argv[2] || 'after'
const out = '.cache/r20/walk/'
fs.mkdirSync(out, { recursive: true })
const root = path.resolve(key.startsWith('before') ? '.cache/r20/base' : '.')
const server = await createServer({
  root,
  configFile: false,
  cacheDir: path.resolve('.cache/r20/vite' + key),
  server: { port: 5267, host: '127.0.0.1', watch: null, hmr: false, fs: { allow: [process.cwd()] } },
})
await server.listen()
const browser = await chromium.launch({ channel: 'chrome' })
const errors = []
try {
  const p = await browser.newPage({ viewport: { width: 960, height: 540 }, hasTouch: key.includes('touch') })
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
  // Frame-locked rail in metres. No screen capture or interpolated images.
  await p.evaluate(() => {
    const frames = [
      [0, 0, 0.55, 0, -0.04],
      [1.6, 0, -0.39, 1.31, -0.69],
      [2.75, -0.05, -0.78, 1.69, -0.81],
      [4.2, 0.22, -2.13, 0.49, -0.04],
      [5.9, 0.34, -3.54, 1.37, 0.09],
      [7.25, 0.04, -4.16, 1.69, -0.2],
      [8.9, 0.05, -5.94, 0.24, -0.22],
      [10.8, 0.28, -7.8, 1.5, -0.34],
      [12, 0.16, -8.62, 1.65, -0.77],
      [13.8, 0.02, -10.58, -0.51, -0.02],
      [16, 0, -13.36, 0, -0.06],
      [17.8, 0.18, -14.66, 0.18, -0.39],
      [19, -0.45, -14.79, 0.64, -0.21],
      [20.6, -2.04, -15.03, 0.43, -0.05],
      [22.9, -2.21, -18.18, -0.18, -0.04],
      [24.5, -1.94, -20.43, -0.66, -0.13],
      [26, -0.25, -21.37, -0.35, -0.06],
      [28.5, 0.06, -24.67, 0.03, -0.21],
      [31, 0.02, -28.17, 0, 0.05],
    ]
    const c = view.eye,
      canvas = document.createElement('canvas')
    canvas.width = 960
    canvas.height = 540
    const ctx = canvas.getContext('2d')
    c.fov = 68
    c.updateProjectionMatrix()
    window.requestAnimationFrame = () => 0
    window.renderNight = (i, ver) => {
      const t = i / 24,
        j = frames.findIndex(f => f[0] > t),
        a = frames[j - 1],
        b = frames[j],
        u = (t - a[0]) / (b[0] - a[0])
      const [_, x, z, yaw, pitch] = a.map((v, k) => {
        const prev = frames[Math.max(0, j - 2)],
          next = frames[Math.min(frames.length - 1, j + 1)]
        const m = (b[k] - prev[k]) / (b[0] - prev[0]),
          n = (next[k] - v) / (next[0] - a[0])
        return v + (b[k] - v) * u * u * (3 - 2 * u) + u * (1 - u) * (b[0] - a[0]) * ((1 - u) * m - u * n)
      })
      c.position.set(x + 0.009 * Math.sin(t * 5), 1.542 + 0.011 * Math.cos(t * 10), z)
      c.rotation.set(pitch, yaw, 0, 'YXZ')
      const on = at => Math.max(0, Math.min(1, (t - at) * 7))
      const lamp = on(8.8) - on(13.1) + on(17) - on(19.5) + on(26.6)
      view.draw(t + 3, lamp, 1)
      ctx.drawImage(view.gl.domElement, 0, 0)
      ctx.fillStyle = '#090e10c9'
      ctx.fillRect(18, 17, 224, 32)
      ctx.font = 'bold 15px Helvetica'
      ctx.fillStyle = ver === 'before' ? '#d6d5ca' : '#f5cd81'
      ctx.fillText(ver === 'before' ? '01-R16   /   BEFORE' : '01-R20   /   NIGHTFALL', 31, 39)
      ctx.fillStyle = '#e8ddc4'
      ctx.fillRect(0, 537, (960 * t) / 31, 3)
      return canvas.toDataURL('image/jpeg', 0.955).split(',')[1]
    }
  })
  for (let i = 0; i < 744; i++) {
    const b = await p.evaluate(([i, k]) => window.renderNight(i, k), [i, key])
    fs.writeFileSync(out + key + String(i).padStart(4, '0') + '.jpg', Buffer.from(b, 'base64'))
    if (i % 120 === 0) console.log(i)
  }
  if (errors.length) throw Error(errors[0])
} finally {
  await browser.close()
  await server.close()
}
