import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { mkdir } from 'node:fs/promises'
const browser = await chromium.launch({ channel: 'chrome' })
const dir = 'releases/04A.1/'
const url = pathToFileURL(dir + 'Figure.html').href
const errors = []
try {
  await mkdir('.cache', { recursive: true })
  for (const mobile of [false, true]) {
    const page = await browser.newPage({
      offline: true,
      hasTouch: mobile,
      isMobile: mobile,
      locale: 'zh-TW',
      viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
    })
    page.on('pageerror', e => errors.push(String(e)))
    page.on('request', r => {
      if (r.url().startsWith('http')) errors.push(r.url())
    })
    page.on('console', m => {
      if (m.type() === 'error') errors.push(m.text().slice(0, 300))
    })
    await page.goto(url + (mobile ? '?lang=zh-Hant&room=studio&motion=serve&actor=2' : ''))
    await page.waitForSelector('#status', { state: 'hidden', timeout: 15000 })
    const pick = async id => (mobile ? page.tap('#' + id) : page.click('#' + id))
    const selected = async id => assert.equal(await page.getAttribute('#' + id, 'aria-pressed'), 'true')
    const range = async (id, x) => {
      await page.locator('#' + id).fill(String(x))
      await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))))
    }
    const language = page.locator('select')
    assert.equal(await language.inputValue(), mobile ? 'zh-Hant' : 'en')
    assert.equal(await page.inputValue('#alpha'), '73')
    await pick('play')
    const t = await page.inputValue('#timeline')
    await page.waitForTimeout(220)
    assert.equal(await page.inputValue('#timeline'), t)
    for (const tag of ['en', 'zh-Hans', 'ja', 'ko', 'zh-Hant']) {
      await language.selectOption(tag)
      assert.ok((await page.innerText('#opacity')).length)
      assert.equal(await page.locator('#actions button').count(), 6)
    }
    await range('timeline', mobile ? 550 : 220)
    await page.screenshot({ path: dir + (mobile ? 'Mobile' : 'Review') + '.jpg', quality: 94 })
    await pick('studio')
    await pick('stand')
    const initial = await page.screenshot()
    await range('alpha', 35)
    assert.equal(await page.textContent('#percent'), '35%')
    assert.ok(!initial.equals(await page.screenshot()))
    await range('alpha', 73)
    if (!mobile) {
      await page.mouse.move(420, 420)
      await page.mouse.down()
      await page.mouse.move(910, 350, { steps: 7 })
      await page.mouse.up()
      await page.mouse.wheel(0, -80)
      await page.waitForTimeout(200)
      assert.ok(!initial.equals(await page.screenshot()))
      await pick('reset')
    }
    for (const k of ['line', 'studio', 'dinner']) {
      await pick(k)
      await selected(k)
      for (const a of ['stand', 'walk', 'sit', 'turn', 'serve', 'eat']) {
        await pick(a)
        await selected(a)
        await range('timeline', 410)
      }
    }
    for (let i = 0; i < 4; i++) await pick('next')
    assert.equal(await page.textContent('#name'), mobile ? '婆婆' : '成年男子')
    await pick('orbit')
    await selected('orbit')
    await pick('hide')
    assert.equal(await page.locator('footer').isVisible(), false)
    await pick('hide')
    await pick('reset')
    await pick('play')
    await page.waitForTimeout(500)
    assert.notEqual(await page.inputValue('#timeline'), '410')
    console.log(mobile ? 'touch' : 'desktop', 'offline passed')
    await page.close()
  }
  assert.deepEqual(errors, [])
} finally {
  console.log(errors.slice(0, 4))
  await browser.close()
}
