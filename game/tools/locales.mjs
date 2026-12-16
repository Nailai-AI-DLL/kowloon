import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { mkdir } from 'node:fs/promises'
import assert from 'node:assert/strict'

const offline = process.argv.includes('offline')
const base = offline
  ? pathToFileURL('releases/04A.1/Kowloon.html').href
  : process.env.SITE || 'http://127.0.0.1:5189/'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const layouts = [
  ['zh-Hant', 'zh-TW', '進入寨城', '對話字幕', '士多電視', '天氣預報', '繼續探索'],
  ['en', 'en-US', 'Enter Kowloon', 'Dialogue subtitles', 'Shop TV', 'forecast', 'Resume'],
  ['zh-Hans', 'zh-CN', '进入寨城', '对话字幕', '小卖部电视', '天气预报', '继续探索'],
  ['ja', 'ja-JP', '城砦に入る', '会話の字幕', '雑貨店のテレビ', '天気予報', '探索を再開'],
  ['ko', 'ko-KR', '성채로 들어가기', '대화 자막', '잡화점 TV', '일기예보', '계속하기'],
]
await mkdir('.cache', { recursive: true })
const errors = []
const checkErrors = p => {
  p.on('pageerror', e => errors.push(e.message))
  p.on('response', r => {
    if (r.status() >= 400) errors.push([r.status(), r.url().slice(0, 100)])
  })
  p.on('console', m => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 300))
  })
}
const touch = process.argv.includes('touch')
const target = touch ? 'touch' : 'locales'
const count = process.argv.includes('quick') ? 2 : layouts.length
const views = touch
  ? [
      [390, 844],
      [844, 390],
      [360, 720],
      [667, 375],
      [375, 667],
    ]
  : [
      [1440, 900],
      [1366, 768],
      [1280, 800],
      [1024, 824],
      [1024, 768],
    ]
try {
  for (let i = 0; i < count; i++) {
    const [lang, locale, start, setting, source, forecast, resume] = layouts[i]
    const [width, height] = views[i]
    const p = await browser.newPage({ viewport: { width, height }, locale, hasTouch: touch, isMobile: touch })
    p.setDefaultTimeout(12000)
    checkErrors(p)
    if (offline) await p.context().setOffline(true)
    const shot = async label => {
      await p.waitForTimeout(430)
      await p.screenshot({ path: '.cache/' + target + '-' + i + '-' + label + '.jpg', quality: 93 })
    }
    await p.goto(i === 1 ? base : base + '?lang=' + lang)
    await p.waitForSelector('[data-state=title] #go', { timeout: 45000 })
    assert.equal(await p.title(), '九龍寨城 ｜ KOWLOON — 唔好開門')
    assert.equal(await p.locator('#language').inputValue(), lang)
    assert.equal(await p.innerText('#go'), start)
    const chapter = await p.innerText('#chapter')
    assert.ok(chapter.trim().length > 0)
    assert.doesNotMatch(chapter, /204|207/)
    const verify = async ids => {
      for (const id of ids.split(' ')) {
        const result = await p.locator(id).evaluate(e => {
          const r = e.getBoundingClientRect()
          return [
            r.width > 0 &&
              r.left >= -1 &&
              r.right <= innerWidth + 1 &&
              r.top >= -1 &&
              r.bottom <= innerHeight + 1,
            e.matches('#front,#go,#tools,#guide,#options')
              ? Array.from(e.querySelectorAll('span'))
                  .filter(v => v.offsetWidth)
                  .every(v => v.getBoundingClientRect().right < innerWidth + 1)
              : e.scrollWidth <= e.clientWidth + 1,
            Math.round(r.left),
            Math.round(r.right),
            e.scrollWidth,
            e.clientWidth,
            e.textContent.slice(0, 40),
          ]
        })
        assert.ok(result[0] && result[1], JSON.stringify({ id, width, lang, result }))
      }
    }
    await shot('hero')
    await verify('#front #go #chapter #guide #options #language #tools')
    await p.click('#guide')
    await shot('guide')
    await verify('#panel')
    await p.click('#close')
    await p.click('#options')
    assert.ok((await p.innerText('#settings')).includes(setting))
    await shot('settings')
    await verify('#panel')
    await p.uncheck('#subtitles')
    await p.check('#subtitles')
    await p.click('#close')
    await p.click('#go')
    await p.waitForSelector('body[data-state=playing]')
    if (!touch) {
      await p.keyboard.down('w')
      await p.waitForSelector('#speech.show', { timeout: 5200 })
      await p.keyboard.up('w')
      assert.equal(await p.innerText('#speaker'), source)
      assert.ok((await p.innerText('#line')).includes(forecast))
      await shot('caption')
      await verify('#speech')
      await p.keyboard.press('Escape')
    } else {
      const dev = await p.context().newCDPSession(p)
      const swipe = (type, points) => dev.send('Input.dispatchTouchEvent', { type, touchPoints: points })
      await swipe('touchStart', [{ x: 81, y: height * 0.75 }])
      await swipe('touchMove', [{ x: 81, y: height * 0.75 - 66 }])
      await p.waitForSelector('#speech.show', { timeout: 6200 })
      await swipe('touchEnd', [])
      await shot('caption')
      await verify('#speech')
      await p.tap('#pauseTouch')
    }
    await p.waitForSelector('body[data-state=pause]')
    assert.equal(await p.innerText('#go'), resume)
    const next = layouts[(i + 1) % layouts.length]
    await p.selectOption('#language', next[0])
    assert.equal(await p.innerText('#go'), next[6])
    await p.click('#options')
    assert.equal(await p.locator('#locale').inputValue(), next[0])
    await p.selectOption('#locale', lang)
    assert.equal(await p.locator('#language').inputValue(), lang)
    await p.click('#close')
    await p.click('#go')
    await p.waitForSelector('#speech.show')
    if (touch) await p.tap('#pauseTouch')
    else await p.keyboard.press('Escape')
    await p.waitForSelector('body[data-state=pause]')
    await p.click('#leave')
    if (i === 1) {
      await p.selectOption('#language', 'ja')
      await p.reload()
      await p.waitForSelector('body[data-state=title]')
      assert.equal(await p.locator('#language').inputValue(), 'ja')
    }
    await p.close()
    console.log('passed', lang, width, height)
  }
  assert.deepEqual(errors, [])
} finally {
  console.log('browser issues', errors)
  await browser.close()
}
