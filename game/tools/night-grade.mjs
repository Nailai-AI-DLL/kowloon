// Run once per checkout. Save the original checkout in .cache/r20/base before editing.
import { createServer } from 'vite'
import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
const key = process.argv[2] || 'after'
const out = 'releases/01-R20/grade/'
fs.mkdirSync(out, { recursive: true })
const root = path.resolve(key.startsWith('before') ? '.cache/r20/base' : '.')
const server = await createServer({
  root,
  configFile: false,
  cacheDir: path.resolve('.cache/r20/vite' + key),
  server: { port: 5268, host: '127.0.0.1', watch: null, hmr: false, fs: { allow: [process.cwd()] } },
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
  const frames = await p.evaluate(() => {
    const output = []
    const c = view.eye
    window.requestAnimationFrame = () => 0
    for (const [x, z, yaw, pitch] of [
      [0, -0.247, 0, -0.035],
      [0.49, -3.86, 1.57, 0.14],
      [0.005, -13.44, 0, -0.044],
    ]) {
      c.position.set(x, 1.542, z)
      c.rotation.set(pitch, yaw, 0, 'YXZ')
      c.fov = 68
      c.updateProjectionMatrix()
      for (const g of [0, 1, -1, 0.3]) {
        view.grade = g
        view.draw(3, 0, 1)
        output.push(view.gl.domElement.toDataURL('image/jpeg', 0.95).split(',')[1])
      }
    }
    for (const level of [0.58, 0.8, 1, 1.1]) {
      view.quality = level
      view.resize()
      view.draw(5, 1, 1)
      if (view.gl.getContext().getError()) throw Error('Quality ' + level)
    }
    return output
  })
  const layers = []
  for (const [i, b] of frames.entries()) {
    const f = out + i + '.jpg'
    fs.writeFileSync(f, Buffer.from(b, 'base64'))
    layers.push({
      input: await sharp(f).resize(480).png().toBuffer(),
      top: Math.floor(i / 4) * 274,
      left: (i % 4) * 484,
    })
  }
  await sharp({ create: { width: 1932, height: 818, channels: 3, background: '#090c0b' } })
    .composite(layers)
    .jpeg({ quality: 95 })
    .toFile('releases/01-R20/Grades.jpg')
  if (errors.length) throw Error(errors[0])
} finally {
  await browser.close()
  await server.close()
}
