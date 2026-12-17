import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const errors = []
const offline = process.argv.includes('offline')
let server
if (process.argv.includes('dist')) {
  const { preview } = await import('vite')
  server = await preview({ preview: { host: '127.0.0.1', port: 5197, strictPort: true } })
}
const base = offline
  ? pathToFileURL('releases/01-R9.5/Kowloon.html').href
  : (server?.resolvedUrls?.local[0] ?? process.env.SITE ?? 'http://127.0.0.1:5189/')
await mkdir('.cache', { recursive: true })
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 }, locale: 'zh-TW' })
  p.on('pageerror', e => errors.push(e.message))
  p.on('console', m => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 300))
    if (['warning', 'error'].includes(m.type())) console.log(m.text().slice(0, 600))
  })
  if (offline) {
    await p.context().setOffline(true)
    p.on('request', req => {
      // The offline decoder worker is built from an in-memory script.
      if (/^blob:null\/[0-9a-f-]{36}$/.test(req.url())) return
      if (!req.url().startsWith('data:') && req.url() !== base) errors.push('external ' + req.url())
    })
  }
  const shot = async name => {
    await p.screenshot({ path: '.cache/' + (offline ? 'offline-' : '') + name + '.jpg', quality: 95 })
  }
  const click = async id => {
    await p.locator('#' + id).click()
    await p.waitForTimeout(420)
  }
  const state = () => p.evaluate(() => document.body.dataset.state)
  await p.goto(base)
  await p.waitForSelector('[data-state=title] #go', { timeout: 45000 })
  assert.equal(await p.title(), '九龍寨城 ｜ KOWLOON — 唔好開門')
  await p.waitForTimeout(840)
  await shot('hero')
  if (process.argv.includes('hero')) process.exitCode = 0
  else {
    await click('guide')
    await shot('guide')
    await p.keyboard.press('Escape')
    await click('options')
    await shot('settings')
    await p.locator('#steady').check()
    await p.locator('#sway').uncheck()
    await p.locator('#detail').selectOption('0.8')
    await p.locator('#detail').selectOption('1')
    await click('close')
    await click('go')
    await p.waitForTimeout(350)
    console.log('playing', await state(), 'locked', await p.evaluate(() => !!document.pointerLockElement))
    await shot('entered')
    assert.equal(await state(), 'playing')
    await p.keyboard.down('w')
    await p.waitForTimeout(2920)
    await p.keyboard.up('w')
    await p.keyboard.press('f')
    await p.waitForTimeout(517)
    await shot('moving')
    const walk = async (key, t) => {
      await p.keyboard.down(key)
      await p.waitForTimeout(t)
      await p.keyboard.up(key)
    }
    await walk('w', 6275)
    await shot('at-wing-kee')
    await walk('a', 1355)
    await walk('w', 4100)
    await walk('d', 1355)
    await walk('w', 8550)
    await p.waitForTimeout(452)
    await shot('arrived')
    assert.equal(await p.locator('#prompt.show span').innerText({ timeout: 2000 }), 'Knock on the gate')
    await p.keyboard.press('e')
    await p.waitForTimeout(1970)
    await shot('guest')
    await p.keyboard.down('ArrowRight')
    await p.waitForTimeout(1638)
    await p.keyboard.up('ArrowRight')
    await p.waitForTimeout(2400)
    await shot('return')
    await p.keyboard.down('s')
    await p.waitForTimeout(250)
    await p.keyboard.up('s')
    await p.keyboard.press('Escape')
    await p.waitForTimeout(570)
    console.log('paused', await state())
    await shot('paused')
    assert.equal(await state(), 'pause')
    await click('go')
    assert.equal(await state(), 'playing')
    await p.keyboard.press('Escape')
    await p.waitForTimeout(420)
    await click('leave')
    assert.equal(await state(), 'title')
    await p.setViewportSize({ width: 390, height: 844 })
    await p.waitForTimeout(640)
    await shot('phone')
    console.log('errors', errors)
    assert.equal(errors.length, 0)
  }
} finally {
  await browser.close()
  await server?.close()
}
