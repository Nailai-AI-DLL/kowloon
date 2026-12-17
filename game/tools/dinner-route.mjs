// Walk the live browser build through 04A. Only look direction is set directly.
import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const mobile = process.argv.includes('touch')
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({
  viewport: { width: mobile ? 844 : 1080, height: mobile ? 390 : 640 },
  hasTouch: mobile,
  isMobile: mobile,
  locale: 'zh-HK',
  reducedMotion: 'reduce',
})
const errors = []
page.on('pageerror', e => errors.push(e.message))
page.on('console', m => {
  if (m.type() === 'error' || m.text().includes('GL_INVALID')) errors.push(m.text().slice(0, 260))
})
page.on('response', r => {
  if (r.status() >= 400) errors.push(r.url())
})
const cdp = await page.context().newCDPSession(page)
const touch = (type, ...touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints })
const click = s => (mobile ? page.tap(s) : page.click(s))
const face = (a, pitch = -0.13) =>
  page.evaluate(
    ([a, p]) => {
      walk.yaw = a - Math.PI / 2
      walk.pitch = p
    },
    [a, pitch],
  )
const shot = async name => {
  console.log(
    name,
    await page.evaluate(() => [
      getResidents().dinner.phase,
      view.eye.position.toArray().map(n => n.toFixed(2)),
      getResidents().dinner.prompt,
      getResidents().caption?.id,
    ]),
  )
  await page.screenshot({ path: '.cache/meal-' + (mobile ? 'm-' : '') + name + '.jpg', quality: 91 })
}
const wait = (fn, param) => page.waitForFunction(fn, param, { timeout: 45000 })
const use = async id => {
  await wait(s => getResidents().dinner.prompt === s && document.querySelector('#prompt.show'), id)
  await shot(id)
  if (mobile) await click('#prompt')
  else await page.keyboard.press('e')
}
const go = async (a, fn) => {
  await face(a)
  if (mobile) {
    await touch('touchStart', { x: 133, y: 270 })
    await touch('touchMove', { x: 133, y: 198 })
  } else await page.keyboard.down('w')
  await wait(fn)
  if (mobile) await touch('touchEnd')
  else await page.keyboard.up('w')
}
try {
  await page.goto('http://127.0.0.1:5189/?qa')
  await page.waitForSelector('body[data-state=title]')
  assert.equal(await page.locator('#language').inputValue(), 'en')
  await shot('title')
  await click('#chapter')
  await click('[data-letter=dinner]')
  await click('#mailStart')
  await wait(() => getResidents().dinner.phase === 'invite')
  await go(0, () => view.eye.position.x > 44.84)
  await use('takeSeat')
  await wait(() => walk.meal.hand > 1.72)
  await shot('bowl')
  await wait(() => walk.meal.ask)
  if (mobile) await use('moveSeat')
  else {
    await page.keyboard.down('a')
    await wait(() => walk.meal.shift)
    await page.keyboard.up('a')
  }
  await wait(() => walk.meal.guest === 1)
  await face(0.65)
  await page.waitForTimeout(1100)
  await face(0)
  await shot('copy')
  await use('leanDown')
  await use('takeBowl')
  await page.waitForTimeout(950)
  await go(-Math.PI / 2, () => view.eye.position.z > -36.64)
  await go(-Math.PI, () => view.eye.position.x < 40.18)
  assert.ok(await page.evaluate(() => view.eye.position.y > 4.94))
  await go(Math.PI / 2, () => view.eye.position.z < -37.28)
  await go(Math.PI, () => view.eye.position.x < 39.15)
  await face(-Math.PI / 2)
  await use('placeBowl')
  await use('tryTap')
  await wait(() => walk.meal.pail)
  await face(Math.PI / 2, -0.62)
  await use('getWater')
  await face(-Math.PI / 2)
  await use('cleanGlass')
  await wait(() => walk.meal.child === 1)
  await shot('boy')
  assert.ok(await page.evaluate(() => view.eye.position.y > 4.94))
  if (mobile) await click('#duckTouch')
  else await page.keyboard.down('c')
  await page.waitForTimeout(620)
  await shot('duck')
  if (mobile) await click('#duckTouch')
  else await page.keyboard.up('c')
  await wait(() => getResidents().dinner.phase === 'window')
  await go(Math.PI / 2, () => view.eye.position.z < -37.75)
  await go(0, () => view.eye.position.x > 39.68)
  await use('slideGlass')
  await wait(() => walk.meal.final > 4)
  await shot('window')
  // The dinner now leads to the washroom in 04B.
  await wait(() => Math.abs(view.eye.position.x) < 2 && view.eye.position.z > -6)
  await shot('washroom')
  if (mobile) await click('#pauseTouch')
  else await page.keyboard.press('Escape')
  await page.waitForSelector('body[data-state=pause]')
  await click('#leave')
  await page.waitForSelector('body[data-state=title]')
  assert.deepEqual(errors, [])
  console.log('04A OK', mobile ? 'touch' : 'desktop')
} catch (e) {
  console.error(e, errors)
  await shot('failed').catch(() => {})
  process.exitCode = 1
} finally {
  await browser.close()
}
