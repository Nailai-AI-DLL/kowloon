// Exercise the release shortcut through the same UI available to players.
import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  for (const offline of [false, true]) {
    const base = offline
      ? pathToFileURL('releases/01-R9.5/Kowloon.html').href
      : process.env.SITE || 'http://127.0.0.1:5193/'
    const p = await browser.newPage({ viewport: { width: 1180, height: 730 }, locale: 'zh-TW' })
    const errors = []
    p.on('pageerror', e => errors.push(e.message))
    p.on('request', r => {
      if (offline && /^https?:/.test(r.url())) errors.push(r.url())
    })
    p.on('response', r => {
      if (r.status() >= 400) errors.push(r.url())
    })
    if (offline) await p.context().setOffline(true)
    await p.goto(base + '?lang=zh-Hant&v=04A')
    await p.waitForSelector('body[data-state=title] #chapter', { timeout: 45000 })
    assert.equal(await p.title(), '九龍寨城 ｜ KOWLOON — 唔好開門')
    await p.click('#chapter')
    assert.equal(await p.locator('#boxes button').count(), 15)
    await p.keyboard.press('ArrowRight')
    assert.equal(await p.locator('#boxes [aria-pressed=true]').getAttribute('data-letter'), 'stairs')
    await p.keyboard.press('Escape')
    await p.waitForSelector('#mailroom', { state: 'hidden' })
    await p.click('#chapter')
    await p.click('[data-letter=dinner]')
    await p.click('#mailStart')
    await p.waitForFunction(() =>
      document.querySelector('#speech.show #line')?.innerText.includes('幫阿媽開門'),
    )
    console.log(offline ? 'offline' : 'built', '04A from menu')

    // A direct link to the first nail should start the same sequence.
    await p.goto(base + '?start=dinner&lang=zh-Hant&v=04A')
    await p.waitForSelector('body[data-state=title] #go')
    for (const [width, height] of [
      [375, 667],
      [667, 375],
      [1180, 730],
    ]) {
      await p.setViewportSize({ width, height })
      for (const lang of ['en', 'ja', 'ko', 'zh-Hans', 'zh-Hant']) {
        await p.selectOption('#language', lang)
        const bounds = await p.evaluate(() => {
          const b = document.querySelector('#go')
          return [
            b.getBoundingClientRect().right,
            b.querySelector('span').getBoundingClientRect().right,
            b.querySelector('svg').getBoundingClientRect().right,
          ]
        })
        assert.match(await p.innerText('#go'), /04A/)
        assert.ok(
          bounds[0] <= width && Math.max(...bounds) <= bounds[0] + 1,
          JSON.stringify({ lang, width, bounds }),
        )
      }
    }
    await p.click('#go')
    await p.waitForFunction(() =>
      document.querySelector('#speech.show #line')?.innerText.includes('幫阿媽開門'),
    )
    await p.goto(base + '?start=door&lang=zh-Hant')
    await p.waitForSelector('body[data-state=title] #go')
    await p.click('#go')
    await p.waitForSelector('#prompt.show')
    assert.equal(await p.innerText('#prompt.show span'), '敲木門')

    // Preserve the previous kitchen-door link.
    await p.goto(base + '?start=204&lang=zh-Hant&v=04A')
    await p.waitForSelector('body[data-state=title] #go')
    await p.click('#go')
    await p.waitForSelector('#prompt.show')
    assert.equal(await p.innerText('#prompt.show span'), '放低水桶，推開後門')
    await p.keyboard.press('e')
    await p.waitForFunction(() => document.querySelector('#speech.show #line')?.innerText.includes('行後面'))
    console.log(offline ? 'offline' : 'built', 'Chapter start at the kitchen door, bucket set down')

    // The 207 URL still starts with the original gate and blackout.
    await p.goto(base + '?start=207&lang=zh-Hant&v=04A')
    await p.waitForSelector('body[data-state=title]')
    assert.ok(await p.locator('#chapter').isVisible())
    assert.ok(
      await p.evaluate(async () => {
        const img = document.querySelector('#family')
        await img.decode()
        return img.naturalWidth > 500 && !window.walk
      }),
    )
    await p.click('#go')
    await p.waitForSelector('#prompt.show')
    assert.equal(await p.innerText('#prompt.show span'), '敲 207 室的鐵閘')
    await p.keyboard.press('e')
    await p.keyboard.down('ArrowRight')
    await p.waitForTimeout(1640)
    await p.keyboard.up('ArrowRight')
    for (const text of ['等埋佢', '我喺你後面', '入嚟啦']) {
      await p.waitForFunction(t => document.querySelector('#speech.show #line')?.innerText.includes(t), text)
      console.log(offline ? 'offline' : 'built', await p.innerText('#line'))
    }
    await p.waitForFunction(() => document.querySelector('#help.show')?.innerText.includes('204'))
    assert.deepEqual(errors, [])
    await p.close()
  }
} finally {
  await browser.close()
}
