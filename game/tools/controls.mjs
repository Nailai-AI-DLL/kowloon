import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const errors = []
await mkdir('.cache', { recursive: true })
async function load(options) {
  const page = await browser.newPage({ ...options, locale: 'zh-HK' })
  page.on('pageerror', e => errors.push(e.message))
  await page.addInitScript(() => {
    Object.defineProperty(HTMLCanvasElement.prototype, 'requestPointerLock', {
      value: () => Promise.reject(new DOMException('unavailable')),
    })
  })
  await page.goto(process.env.SITE || pathToFileURL('releases/03C/Kowloon.html').href)
  await page.waitForSelector('body[data-state=title]', { timeout: 45000 })
  await page.click('#go')
  await page.waitForTimeout(614)
  return page
}
try {
  const p = await load({ viewport: { width: 1280, height: 800 } })
  await p.waitForSelector('#help.show')
  assert.match(await p.innerText('#help'), /拖曳/)
  async function walk(duration, key = 'w') {
    await p.keyboard.down(key)
    await p.waitForTimeout(duration)
    await p.keyboard.up(key)
  }
  async function aim(x, y) {
    await p.mouse.move(x < 0 ? 1090 : 155, 246)
    await p.mouse.down()
    await p.mouse.move((x < 0 ? 1090 : 155) + x, 246 + y, { steps: 15 })
    await p.mouse.up()
    await p.waitForTimeout(118)
  }
  async function hit(label) {
    const target = p.locator('#prompt.show span')
    await p.waitForTimeout(187)
    const found = await target.innerText({ timeout: 2200 }).catch(() => '')
    console.log('Interaction', label, found)
    if (found !== label) await p.screenshot({ path: '.cache/failed-controls.jpg' })
    assert.equal(found, label)
    await p.keyboard.press('e')
  }
  await walk(3310)
  await aim(-696, 158)
  await hit('電視轉台')
  await aim(696, -158)
  await walk(896)
  await aim(-719, 207)
  await hit('敲水喉')
  await p.waitForTimeout(287)
  await hit('敲水喉')
  await aim(719, -207)
  await walk(1903)
  await aim(-711, 37)
  await hit('查看停水通告')
  await p.waitForTimeout(391)
  assert.match(await p.innerText('#help.show'), /停水/)
  await p.screenshot({ path: '.cache/reading.jpg' })
  await aim(711, -37)
  await walk(3250)
  await walk(799, 'd')
  await aim(0, 113)
  await hit('閂水喉')
  await p.waitForFunction(
    () => document.querySelector('#line')?.innerText === '唔該晒。',
    {},
    { timeout: 3800 },
  )
  await aim(0, -113)
  await p.screenshot({ path: '.cache/thanks.jpg' })
  await p.keyboard.press('Escape')
  await p.waitForSelector('body[data-state=pause]')
  await p.selectOption('#language', 'en')
  await p.click('#go')
  await p.waitForSelector('#speech.show')
  assert.equal(await p.innerText('#line'), 'Thanks.')
  await p.waitForFunction(
    () => document.querySelector('#line')?.innerText.includes('on your way out'),
    {},
    { timeout: 6200 },
  )
  await p.screenshot({ path: '.cache/lights.jpg' })
  await walk(421, 'd')
  await hit('Pull cord to turn lights off')
  await p.waitForTimeout(751)
  assert.equal(await p.innerText('#prompt.show span'), 'Pull cord to turn lights on')
  await p.screenshot({ path: '.cache/cord-off.jpg' })
  await p.keyboard.press('f')
  await walk(3160)
  await hit('Part the curtain')
  await p.waitForTimeout(675)
  await walk(1819)
  await p.screenshot({ path: '.cache/exit-stall.jpg' })
  await walk(1236, 'a')
  await walk(8630)
  await hit('Knock on the gate')
  await p.waitForTimeout(4710)
  await walk(9580)
  await hit('Knock at 207')
  await p.waitForFunction(
    () => document.querySelector('#speech.show #line')?.innerText.includes('Wait for him'),
    null,
    { timeout: 13400 },
  )
  await p.close()
  console.log('Drag fallback, TV, pipe, notice, market route and gate passed.')
  const m = await load({
    viewport: { width: 844, height: 390 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 1.5,
  })
  await m.waitForSelector('#stick', { timeout: 2000 })
  const cdp = await m.context().newCDPSession(m)
  const swipe = async (type, x, y) =>
    cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
  await swipe('touchStart', 142, 258)
  await swipe('touchMove', 142, 180)
  await m.waitForTimeout(2000)
  await swipe('touchEnd', 0, 0)
  await swipe('touchStart', 690, 145)
  await swipe('touchMove', 550, 196)
  await swipe('touchEnd', 0, 0)
  await m.tap('#torchTouch')
  await m.waitForTimeout(493)
  await m.screenshot({ path: '.cache/touch.jpg' })
  await m.tap('#pauseTouch')
  assert.equal(await m.getAttribute('body', 'data-state'), 'pause')
  await m.tap('#options')
  await m.waitForSelector('#steady')
  await m.tap('#close')
  await m.tap('#go')
  assert.equal(await m.getAttribute('body', 'data-state'), 'playing')
  console.log('Touch movement, view, torch, pause, settings and resume passed.')
  await m.tap('#pauseTouch')
  await m.waitForSelector('body[data-state=pause]')
  await m.tap('#leave')
  await m.waitForSelector('body[data-state=title] #chapter')
  await m.tap('#chapter')
  await m.tap('[data-letter=door]')
  await m.tap('#mailStart')
  await m.waitForSelector('#prompt.show')
  assert.equal(await m.innerText('#prompt.show span'), '敲木門')
  await m.tap('#prompt')
  await m.waitForSelector('#speech.show #line')
  console.log('Touch shortcut at the wooden door passed.')
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
