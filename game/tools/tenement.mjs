import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const p = await browser.newPage({ viewport: { width: 1440, height: 900 }, locale: 'zh-TW' })
const errors = []
const offline = process.argv.includes('offline')
const debug = !offline && !process.env.SITE
const base = offline
  ? pathToFileURL('releases/03C/Kowloon.html').href
  : (process.env.SITE ?? 'http://127.0.0.1:5189/')
const inspect = async () => {
  if (debug)
    console.log(
      await p.evaluate(() => ({
        p: view.eye.position.toArray(),
        pose: view.landing.pose,
        line: getResidents().caption,
        volume: sound.roomVoice.gain.gain.value,
        n: Object.keys(sound.tenants).length,
      })),
    )
}
const shot = async name => p.screenshot({ path: '.cache/B-' + name + '.jpg', quality: 94 })
const go = async (key, ms) => {
  await p.keyboard.down(key)
  await p.waitForTimeout(ms)
  await p.keyboard.up(key)
}
const hit = async label => {
  const text = await p.locator('#prompt.show span').innerText({ timeout: 4500 })
  assert.equal(text, label)
  await p.keyboard.press('e')
}
p.on('pageerror', e => errors.push(e.message))
p.on('console', m => {
  if (m.type() === 'error') errors.push(m.text().slice(0, 600))
})
try {
  if (offline) {
    await p.context().setOffline(true)
    p.on('request', r => {
      if (/^https?:/.test(r.url())) errors.push(r.url())
    })
  }
  await p.goto(base + '?start=stairs' + (debug ? '&qa' : ''))
  await p.waitForSelector('body[data-state=title]')
  await p.waitForTimeout(465)
  await shot('title')
  await p.click('#go')
  await p.waitForSelector('body[data-state=playing]')
  await p.waitForTimeout(650)
  await hit('敲鐵閘')
  await p.waitForTimeout(3360)
  await shot('hinges')
  await p.waitForTimeout(1580)
  await shot('unlocked')
  if (debug) assert.equal(await p.evaluate(() => Object.keys(sound.tenants).length), 94)
  await go('w', 3250)
  await shot('enter')
  await inspect()
  await go('w', 1190)
  await p.waitForFunction(
    () => document.querySelector('#speech.show #line')?.textContent.includes('搵邊個'),
    null,
    { timeout: 8000 },
  )
  await shot('question')
  await p.keyboard.press('Escape')
  await p.waitForSelector('body[data-state=pause]')
  await p.selectOption('#language', 'ja')
  await p.click('#go')
  await p.waitForSelector('#speech.show')
  assert.match(await p.innerText('#line'), /お探し/)
  await p.keyboard.press('Escape')
  await p.waitForSelector('body[data-state=pause]')
  await p.selectOption('#language', 'zh-Hant')
  await p.click('#go')
  await go('w', 1675)
  await p.waitForFunction(
    () => document.querySelector('#speech.show #line')?.textContent.includes('兩個'),
    null,
    { timeout: 8000 },
  )
  await shot('two')
  await go('w', 3590)
  await inspect()
  await shot('end')
  await hit('敲 207 室的鐵閘')
  await p.waitForFunction(
    () => document.querySelector('#speech.show #line')?.textContent.includes('等埋佢'),
    null,
    { timeout: 9000 },
  )
  await shot('wait')
  await go('ArrowRight', 1640)
  await p.waitForTimeout(3185)
  await shot('approach')
  await p.waitForFunction(
    () => document.querySelector('#speech.show #line')?.textContent.includes('後面'),
    null,
    { timeout: 9500 },
  )
  await inspect()
  await shot('echo')
  await go('s', 1300)
  await p.keyboard.press('Escape')
  await p.waitForSelector('body[data-state=pause]')
  await p.click('#leave')
  await p.waitForSelector('body[data-state=title]')
  await p.click('#go')
  await p.waitForTimeout(636)
  assert.equal(await p.innerText('#prompt.show span'), '敲鐵閘')
  assert.deepEqual(errors, [])
  console.log('Passed 22, both exchanges in Cantonese, live subtitle changes, 207, echo and reset')
} catch (e) {
  await shot('failed')
  console.log(errors)
  await inspect()
  throw e
} finally {
  await browser.close()
}
