// Play the entire shop route without keyboard/mouse events or engine hooks.
import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
await mkdir('.cache', { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const p = await browser.newPage({
  viewport: { width: 844, height: 390 },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 2,
  locale: 'en-US',
})
const dev = await p.context().newCDPSession(p)
const errors = []
p.on('pageerror', e => errors.push(e.message))
const touch = (type, ...points) => dev.send('Input.dispatchTouchEvent', { type, touchPoints: points })
const capture = path => p.screenshot({ path: '.cache/mobile-' + path + '.jpg', quality: 94 })
async function stick(ms, x = 0, y = -1) {
  await touch('touchStart', { x: 123, y: 252 })
  await touch('touchMove', { x: 123 + 64 * x, y: 252 + 64 * y })
  await p.waitForTimeout(ms)
  await touch('touchEnd')
  await p.waitForTimeout(156)
}
async function pitch(dy) {
  await touch('touchStart', { x: 646, y: 151 })
  await touch('touchMove', { x: 646, y: 151 + dy })
  await touch('touchEnd')
  await p.waitForTimeout(170)
}
async function use(label, name) {
  const target = p.locator('#prompt.show')
  await target.waitFor({ timeout: 3000 })
  assert.equal(await target.locator('span').innerText(), label)
  await capture(name)
  await target.tap()
  console.log(label)
}
try {
  await p.goto(process.env.SITE || 'http://127.0.0.1:5189/')
  await p.waitForSelector('body[data-state=title]', { timeout: 60000 })
  await p.tap('#go')
  await p.waitForTimeout(512)
  await stick(9255)
  await stick(804, 1, 0)
  await pitch(59)
  await use('Turn off the tap', 'tap')
  await pitch(-59)
  await p.waitForFunction(() => document.querySelector('#speech.show #line')?.innerText === 'Thanks.', null, {
    timeout: 4000,
  })
  await p.waitForTimeout(333)
  await capture('thanks')
  await stick(411, 1, 0)
  await use('Pull cord to turn lights off', 'cord')
  await p.waitForTimeout(825)
  assert.equal(await p.innerText('#prompt.show span'), 'Pull cord to turn lights on')
  await p.tap('#torchTouch')
  await stick(3066)
  await use('Part the curtain', 'open')
  await p.waitForTimeout(670)
  await stick(1815)
  await stick(1227, -1, 0)
  await stick(8660)
  await use('Knock on the gate', 'door')
  await p.waitForTimeout(4850)
  await stick(4567)
  await p.waitForFunction(
    () => document.querySelector('#speech.show #line')?.innerText.includes('looking for'),
    null,
    { timeout: 5200 },
  )
  await capture('neighbour')
  await stick(5671)
  await use('Knock at 207', 'last')
  await p.waitForFunction(
    () => document.querySelector('#speech.show #line')?.innerText.includes('Wait for him'),
    null,
    { timeout: 11500 },
  )
  await capture('wait')
  await touch('touchStart', { x: 824, y: 130 })
  await touch('touchMove', { x: 132, y: 130 })
  await touch('touchEnd')
  await p.waitForFunction(
    () => document.querySelector('#speech.show #line')?.innerText.includes('right behind'),
    null,
    { timeout: 13800 },
  )
  await capture('footsteps')
  await p.tap('#pauseTouch')
  await p.waitForSelector('body[data-state=pause]')
  await p.tap('#leave')
  await p.waitForSelector('body[data-state=title]')
  assert.deepEqual(errors, [])
  console.log('Touch-only route complete')
} catch (e) {
  await capture('failed')
  console.log('Browser errors', errors)
  throw e
} finally {
  await browser.close()
}
