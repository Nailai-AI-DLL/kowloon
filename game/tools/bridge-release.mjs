// Confirm both packaging paths start the same game. Exercise the language
// selector while paused, so this also checks that it preserves the current cue.
import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--mute-audio'] })
const errors = []
const host = process.env.SITE || 'http://127.0.0.1:5193/'
const labels = ['繁體中文', 'English', '简体中文', '日本語', '한국어']
const langs = ['zh-Hant', 'en', 'zh-Hans', 'ja', 'ko']
const localized = new Set()
try {
  for (const offline of [false, true]) {
    const p = await browser.newPage({ viewport: { width: 1280, height: 800 }, locale: 'zh-TW' })
    p.on('pageerror', e => errors.push(e.message))
    p.on('console', m => {
      if (m.type() === 'error' || m.text().includes('GL_INVALID')) errors.push(m.text().slice(0, 240))
    })
    p.on('request', r => {
      if (offline && /^https?:/.test(r.url())) errors.push(r.url())
    })
    p.on('response', r => {
      if (r.status() >= 400) errors.push(r.url())
    })
    if (offline) await p.context().setOffline(true)
    const url = offline ? pathToFileURL('releases/03C/Kowloon.html').href : host
    await p.goto(url + '?start=204&lang=zh-Hant&v=03C')
    await p.waitForSelector('body[data-state=title]', { timeout: 60000 })
    assert.equal(await p.title(), '九龍寨城 ｜ KOWLOON — 企直啲')
    for (const [i, l] of langs.entries()) {
      await p.selectOption('#language', l)
      assert.equal(await p.innerText('#langName'), labels[i])
      const text = await p.innerText('#go')
      assert.match(text, /204/)
      console.log(offline ? 'file' : 'site', l, text)
      // #go::before is a brush stroke that intentionally overhangs the button.
      // Check the text and arrow themselves against the button and screen.
      const bounds = await p.locator('#go').evaluate(el => {
        const box = el.getBoundingClientRect()
        const range = document.createRange()
        range.selectNodeContents(el.querySelector('span') ?? el)
        const label = range.getBoundingClientRect()
        const arrow = el.querySelector('svg')?.getBoundingClientRect()
        return {
          left: box.left,
          right: box.right,
          innerWidth,
          label: label.right,
          arrow: arrow?.right ?? label.right,
          decorated: el.scrollWidth,
          button: el.clientWidth,
        }
      })
      assert.ok(
        bounds.left >= 0 &&
          bounds.right <= bounds.innerWidth &&
          Math.max(bounds.label, bounds.arrow) <= bounds.right + 1,
        JSON.stringify(bounds),
      )
      if (i === 0) await p.screenshot({ path: '.cache/03b-menu-' + (offline ? 'file' : 'site') + '.jpg' })
    }
    await p.selectOption('#language', 'zh-Hant')
    await p.click('#go')
    await p.waitForSelector('#prompt.show')
    assert.equal(await p.innerText('#prompt.show span'), '放低水桶，推開後門')
    await p.keyboard.press('e')
    await p.waitForFunction(() => document.querySelector('#speech.show #line')?.innerText.includes('行後面'))
    await p.keyboard.press('Escape')
    await p.waitForSelector('body[data-state=pause]')
    for (const l of langs) {
      await p.selectOption('#language', l)
      await p.click('#go')
      await p.waitForSelector('body[data-state=playing] #speech.show')
      localized.add(await p.innerText('#line'))
      await p.keyboard.press('Escape')
      await p.waitForSelector('body[data-state=pause]')
    }
    assert.equal(localized.size, 5)
    await p.selectOption('#language', 'zh-Hant')
    await p.click('#go')
    await p.waitForFunction(
      () => document.querySelector('#speech.show #line')?.innerText.includes('開門畀人'),
      undefined,
      { timeout: 45000 },
    )
    await p.waitForFunction(
      () => document.querySelector('#speech.show #line')?.innerText.includes('衫滴晒水'),
      undefined,
      { timeout: 18000 },
    )
    await p.screenshot({ path: '.cache/verified-' + (offline ? 'file' : 'site') + '.jpg' })
    console.log(offline ? 'offline' : 'preview', '204 door unlocked, heard first conversation', [
      ...localized,
    ])
    assert.deepEqual(errors, [])
    await p.close()
  }
  assert.match(await readFile('dist/index.html', 'utf-8'), /PROTOTYPE 03C/)
} finally {
  await browser.close()
}
