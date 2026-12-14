import { chromium } from 'playwright'
import { writeFile, mkdir } from 'node:fs/promises'
const publish = process.argv.includes('large'),
  dir = publish ? 'releases/04A.1/dinner/' : '.cache/'
await mkdir(dir, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({
  viewport: publish ? { width: 1920, height: 1080 } : { width: 832, height: 480 },
  locale: 'zh-TW',
})
page.on('pageerror', e => console.log('ERROR', e))
page.on('console', m => {
  if (['error', 'warning'].includes(m.type())) console.log(m.text().slice(0, 500))
})
try {
  await page.goto('http://127.0.0.1:5189/?inspect')
  await page.waitForFunction(() => window.view?.dinner, {}, { timeout: 20000 })
  console.log(await page.evaluate(() => document.documentElement.lang))
  const sit = { seated: true, hand: 3 },
    shadow = { ...sit, seat: 1, guest: 1, other: { yaw: 1.37, pitch: 0.01 } }
  const scenes = {
    Door: [0, 1.542, 0.94, -0.13, 0, 68, { open: 0, fall: 0 }],
    Entry: [0, 1.542, 0.92, -0.16, 0, 68, {}],
    Supper: [0.08, 1.494, -0.63, -0.275, 0, 70, {}],
    Close: [0.31, 1.264, -1.674, -0.53, 0.266, 57, {}],
    Serving: [0.04, 1.158, -1.66, -0.39, 0, 68, { ...sit, hand: 1.89 }],
    Shadow: [-0.28, 1.158, -1.66, -0.069, 0, 68, shadow],
    Toy: [-0.28, 0.478, -1.83, -0.322, 0, 68, shadow],
    Cook: [2.97, 1.48, -1.23, -0.26, -0.35, 69, {}],
    Lane: [4.34, 1.54, -0.91, -0.085, -3.14, 69, {}],
    Duck: [3.67, 1.028, 4.756, 0.135, -1.57, 68, { wipe: 1, child: 1, childY: 0.66 }],
    Mirror: [3.67, 1.54, 4.756, -0.107, -1.57, 68, { wipe: 1, child: 1 }],
    Turn: [
      3.15,
      1.54,
      4.12,
      -0.05,
      0,
      68,
      { wipe: 1, watch: true, sash: 1, hand: 4, leave: true, final: 18 },
    ],
    Rise: [
      3.15,
      1.54,
      4.12,
      -0.05,
      0,
      68,
      { wipe: 1, watch: true, sash: 1, hand: 4, leave: true, final: 23.4, rise: 1 },
    ],
    Sash: [
      3.15,
      1.54,
      4.12,
      -0.05,
      0,
      68,
      { wipe: 1, watch: true, sash: 1, hand: 4, leave: true, final: 3.75 },
    ],
  }
  for (const [name, camera] of Object.entries(scenes)) {
    if (process.argv.length > 2 && !publish && !process.argv.includes(name)) continue
    const [data, info] = await page.evaluate(([x, y, z, pitch, a, fov, m]) => {
      const b = view.landing.pose
      b.door = 1
      b.sewing.closed = 1
      b.sewing.nail = 1.42
      b.sewing.markY = 1.665
      b.sewing.ink = 1
      b.bridge.supper = true
      if (!window.initial) window.initial = structuredClone(b.meal)
      Object.assign(b.meal, initial, { open: 1, fall: 1 }, m)
      view.eye.position.set(43.85 - z, 3.42 + y, -40.92 + x)
      view.eye.rotation.set(pitch, a - Math.PI / 2, 0, 'YXZ')
      view.eye.fov = fov
      view.eye.updateProjectionMatrix()
      view.draw(8.82, 0, 1)
      return [view.gl.domElement.toDataURL('image/jpeg', 0.95).split(',')[1], view.gl.info.render]
    }, camera)
    console.log(name, info.calls, info.triangles)
    await writeFile(dir + name + '.jpg', Buffer.from(data, 'base64'))
  }
} finally {
  await browser.close()
}
