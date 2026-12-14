// Native macOS WebKit and Chromium checks on the built game. An emulated
// viewport is not a measurement of a physical phone's frame time.
import { chromium, webkit } from 'playwright'
import assert from 'node:assert/strict'
import { preview } from 'vite'
import { mkdir } from 'node:fs/promises'
await mkdir('.cache', { recursive: true })
const engine = process.argv.includes('webkit') ? 'webkit' : 'chrome'
const server = process.env.SITE
  ? undefined
  : await preview({ preview: { host: '127.0.0.1', port: 5199, strictPort: true } })
const url = process.env.SITE ?? server.resolvedUrls.local[0]
const browser =
  engine === 'webkit'
    ? await webkit.launch({ headless: true })
    : await chromium.launch({ channel: 'chrome', headless: true })
const errors = []
try {
  for (const [i, [width, height, lang, mobile]] of [
    [1220, 760, 'ko', false],
    [844, 390, 'en', true],
    [375, 746, 'ja', true],
    [667, 375, 'zh-Hant', true],
  ].entries()) {
    const p = await browser.newPage({
      viewport: { width, height },
      locale: 'de-DE',
      hasTouch: mobile,
      isMobile: mobile,
      deviceScaleFactor: mobile ? 2 : 1,
    })
    const shot = async name =>
      p.screenshot({ path: '.cache/' + engine + '-' + name + '-' + i + '.jpg', quality: 93 })
    p.setDefaultTimeout(14000)
    p.on('pageerror', e => errors.push([engine, e.message]))
    p.on('console', m => {
      if (m.type() === 'error') errors.push([engine, m.text().slice(0, 450)])
    })
    const resources = new Set()
    p.on('response', r => {
      if (r.status() >= 400) errors.push([engine, r.status(), r.url()])
      resources.add(new URL(r.url()).pathname)
    })
    await p.goto(url + '?lang=' + lang, { timeout: 45000 })
    await p.waitForSelector('body[data-state=title],body[data-state=error]', { timeout: 60000 })
    assert.equal(await p.getAttribute('body', 'data-state'), 'title')
    const isTouch = await p.evaluate(() => matchMedia('(pointer:coarse)').matches)
    assert.equal(await p.locator('#language').inputValue(), lang)
    assert.equal(await p.title(), '九龍寨城 ｜ KOWLOON — 企直啲')
    await p.waitForTimeout(350)
    console.log(engine, width, height, 'coarse pointer', isTouch)
    await shot('front')
    const targets = Array.from(resources).filter(s => s.endsWith('/materials/road.webp'))
    assert.equal(targets.length, 1)
    assert.equal(targets[0].includes('/compact/'), isTouch)
    await p.click('#options')
    await p.waitForTimeout(380)
    await shot('settings')
    if (mobile && isTouch && width > height) {
      const dims = await p.evaluate(() => {
        const el = document.querySelector('#panel')
        return [el.scrollWidth - el.clientWidth, el.scrollHeight - el.clientHeight]
      })
      assert.ok(
        dims.every(d => d < 2),
        'Unexpected horizontal/vertical scroll ' + dims,
      )
    }
    await p.selectOption('#locale', 'ko')
    await p.uncheck('#subtitles')
    await p.click('#close')
    await p.click('#mute')
    await p.click('#go')
    await p.waitForSelector('body[data-state=playing]')
    await p.keyboard.down('w')
    await p.waitForTimeout(2420)
    await p.keyboard.up('w')
    assert.equal(await p.locator('#speech.show').count(), 0)
    // Four parallel decoders feed the 94 tenant and story clips.
    const audioPaths = () => Array.from(resources).filter(url => url.endsWith('.mp3'))
    const deadline = Date.now() + 12000
    while (audioPaths().length < 101 && Date.now() < deadline) await p.waitForTimeout(100)
    assert.equal(audioPaths().filter(url => url.includes('/sound/tenants/')).length, 94)
    assert.equal(audioPaths().length, 101)
    if (isTouch) await p.tap('#pauseTouch')
    else await p.keyboard.press('Escape')
    await p.waitForSelector('body[data-state=pause]')
    await p.click('#options')
    await p.check('#subtitles')
    await p.click('#close')
    await p.selectOption('#language', 'en')
    await p.click('#go')
    await p.waitForSelector('#speech.show')
    assert.equal(await p.innerText('#speaker'), 'Shop TV')
    await p.waitForTimeout(389)
    await shot('sub')
    const bytes = await p.evaluate(() =>
      performance.getEntriesByType('resource').reduce((n, r) => n + (r.transferSize || 0), 0),
    )
    console.log('Validated muted on/off captions and audio requests. Network bytes', bytes)
    await p.close()
  }
  assert.deepEqual(errors, [])
} finally {
  console.log('Browser errors', errors.slice(0, 5))
  await browser.close()
  await server?.close()
}
