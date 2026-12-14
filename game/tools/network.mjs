// Inject failed responses only in the local preview. Test both retry and
// localized recovery, without relying on server logs or real outages.
import { chromium } from 'playwright'
import { preview } from 'vite'
import assert from 'node:assert/strict'
const server = await preview({ preview: { host: '127.0.0.1', port: 5198, strictPort: true } })
const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const p = await browser.newPage({
    isMobile: true,
    hasTouch: true,
    viewport: { width: 844, height: 390 },
    locale: 'ja-JP',
  })
  const errors = []
  p.on('pageerror', e => errors.push(e.message))
  const paths = [
    'compact/materials/stucco-nr.webp',
    'scene/alley.bin',
    'sound/clock.mp3',
    'sound/tenants/oldWait.mp3',
    'sound/tenants/excuse.mp3',
    'sound/tenants/standUp.mp3',
    'compact/photographs/workshop.webp',
  ]
  const attempts = new Map()
  for (const path of paths)
    await p.route('**/' + path + '*', r => {
      const count = (attempts.get(path) || 0) + 1
      attempts.set(path, count)
      if (count === 1) return path.endsWith('.bin') ? r.abort('connectionreset') : r.fulfill({ status: 503 })
      return r.continue()
    })
  const url = server.resolvedUrls.local[0]
  await p.goto(url)
  await p.waitForSelector('body[data-state=title]')
  await p.tap('#go')
  await p.keyboard.down('w')
  await p.waitForSelector('#speech.show')
  await p.keyboard.up('w')
  assert.match(await p.innerText('#line'), /天気予報/)
  const deadline = Date.now() + 12000
  while (paths.some(path => (attempts.get(path) || 0) < 2) && Date.now() < deadline)
    await p.waitForTimeout(100)
  for (const path of paths) assert.equal(attempts.get(path), 2, path)
  console.log('Recovered', Object.fromEntries(attempts))
  await p.close()
  const q = await browser.newPage({ locale: 'ko-KR' })
  q.on('pageerror', e => errors.push(e.message))
  let failures = 0
  await q.route('**/scene/alley.json*', route => {
    failures++
    return route.fulfill({ status: 503 })
  })
  await q.goto(url)
  await q.waitForSelector('body[data-state=error]')
  assert.equal(failures, 3)
  assert.equal(await q.innerText('#error button'), '다시 불러오기')
  await q.unrouteAll()
  await q.click('#error button')
  await q.waitForSelector('body[data-state=title]')
  assert.equal(await q.locator('#language').inputValue(), 'ko')
  console.log('Persistent failure reached localized retry, then recovered')
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await server.close()
}
