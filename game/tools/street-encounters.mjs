// Run once per checkout. Save the original checkout in .cache/r16/base before editing.
import { createServer } from 'vite'
import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
const key = 'encounters'
const out = 'releases/01-R16/comparison/'
fs.mkdirSync(out, { recursive: true })
const root = path.resolve(key.startsWith('before') ? '.cache/r16/base' : '.')
const server = await createServer({
  root,
  configFile: false,
  cacheDir: path.resolve('.cache/r16/vite' + key),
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
  const shots = await p.evaluate(() => {
    const c = view.eye,
      events = view.market.street,
      images = {}
    const look = (x, z, yaw, pitch) => {
      c.position.set(x, 1.54, z)
      c.rotation.set(pitch, yaw, 0, 'YXZ')
    }
    const step = t => {
      episode.tick(t, 0.05, c.position.x, c.position.z, 0)
      events.tick(t, 0.05, c, episode, sound, false)
    }
    const snap = (t, k, l = 0) => {
      view.draw(t, l, 1)
      images[k] = view.gl.domElement.toDataURL('image/jpeg', 0.94).split(',')[1]
    }
    look(-0.5, -4, 1.57, -0.8)
    snap(1, 'ledger', 1)
    look(0.32, -3.023, -1.57, -0.08)
    for (let i = 1; i <= 200; i++) {
      step(i / 20)
      if (i === 20) snap(1, 'open')
      if (i === 140) snap(7, 'face')
      if (i === 190) snap(9.5, 'closed')
    }
    look(0, -15, 0, 0)
    episode.act('tap', 11)
    for (let i = 220; i <= 500; i++) {
      const t = i / 20
      if (i === 400) episode.act('cord', t)
      if (i === 460) look(0, -10.43, 0, -0.06)
      step(t)
      if (i === 450 && events.weight < 0.4) throw Error('scale')
    }
    if (events.owner < 0.9) throw Error('worker')
    snap(25, 'owner')
    look(0.04, -13.15, 0, -0.05)
    step(25.05)
    snap(25.05, 'near')
    events.rear = true
    look(1.85, -20.1, Math.PI, -0.1)
    step(25.1)
    snap(25.1, 'rear')
    return images
  })
  for (const [k, b] of Object.entries(shots)) {
    const img = Buffer.from(b, 'base64')
    fs.writeFileSync(out + k + '.jpg', img)
    await sharp(img)
      .resize(400)
      .toFile('.cache/r16/' + k + '.jpg')
  }
  if (errors.length) throw Error(errors.join())
} finally {
  await browser.close()
  await server.close()
}
