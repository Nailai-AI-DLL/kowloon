// Render the press kit directly in WebGL. No outside images or URLs needed.
import { chromium } from 'playwright'
import { mkdir, copyFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
const dir = 'releases/04A.1/'
await mkdir(dir, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  reducedMotion: 'reduce',
  locale: 'zh-HK',
})
const errors = []
page.on('pageerror', e => errors.push(e.message))
try {
  await page.goto((process.env.SITE || 'http://127.0.0.1:5189/') + '?lang=zh-Hant&inspect')
  await page.waitForFunction(() => window.view && window.episode)
  await page.evaluate(async () => {
    await document.fonts.ready
    await document.querySelector('h1 img').decode()
    view.reducedFlicker = true
    Object.assign(view.landing.pose, { gate: 1, door: 1, red: 1, rotation: 1, visitor: -2 })
  })
  const supper = await page.evaluate(() => {
    const b = view.landing.pose
    b.sewing.closed = 1
    b.sewing.nail = 1.42
    b.bridge.supper = true
    Object.assign(b.meal, { open: 1, fall: 1 })
    view.eye.position.set(45.27, 4.749, -41.512)
    view.eye.rotation.set(-0.321, -1.823, 0, 'YXZ')
    view.eye.fov = 61
    view.eye.updateProjectionMatrix()
    view.draw(4.46, 0, 0.94)
    return view.gl.domElement.toDataURL('image/jpeg', 0.99)
  })
  await page.evaluate(async src => {
    const dinnerImage = new Image()
    dinnerImage.id = 'card-scene'
    dinnerImage.src = src
    await dinnerImage.decode()
    document.querySelector('.shade').before(dinnerImage)
  }, supper)
  const style = await page.addStyleTag({
    content: `
    #world,#menu,footer,#tools,#loading {display:none!important}
    #card-scene {position:fixed;inset:0 0 0 auto;height:100%;mask-image:linear-gradient(90deg,transparent,black 24%)}
    #front {--size:37vw;left:5.6vw;top:49.6%;opacity:1}
    .wordmark {font-size:19px;letter-spacing:15px;margin-top:25px}
    .brand:after{content:"坐 入 啲";display:block;margin-top:35px;font:600 25px "Songti TC","PingFang HK",serif;letter-spacing:9px;text-align:center;color:#e5bf95}
    .shade {background:linear-gradient(90deg,#040805ed 1%,#050908ae 31%,#040604bd 39%,transparent 57%),
     linear-gradient(0deg,#04090677,transparent 24%,transparent 72%,#05090738)}
  `,
  })
  await page.screenshot({ path: '.cache/card-cover.jpg', quality: 95 })
  await style.evaluate(el => el.remove())
  await page.locator('#card-scene').evaluate(el => el.remove())
  await copyFile('.cache/card-cover.jpg', dir + 'Move-Over.jpg')
  await copyFile('.cache/card-cover.jpg', 'public/wait-for-him.jpg')
  assert.deepEqual(errors, [])
  console.log('Captured 04A share card', dir)
} finally {
  await browser.close()
}
