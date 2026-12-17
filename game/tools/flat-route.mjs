// QA on the dev server. Only camera orientation is set directly. Walk with
// the normal controls and exercise collisions and prompts without teleporting.
import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import sharp from 'sharp'
const mobile = process.argv.includes('touch')
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const p = await browser.newPage({
  viewport: mobile ? { width: 844, height: 390 } : { width: 1280, height: 800 },
  isMobile: mobile,
  hasTouch: mobile,
  locale: 'zh-HK',
  reducedMotion: 'reduce',
})
const input = mobile ? await p.context().newCDPSession(p) : null
const touch = (type, ...touchPoints) => input.send('Input.dispatchTouchEvent', { type, touchPoints })
const path = name => '.cache/03b-207-' + (mobile ? 'tap-' : 'qa-') + name + '.jpg'
const snap = async name => {
  await p.waitForTimeout(106)
  await p.screenshot({ path: path(name), quality: 94 })
}
const read = () =>
  p.evaluate(() => ({
    at: view.eye.position.toArray().map(n => n.toFixed(3)),
    action: walk.target()?.id,
    caption: getResidents().caption?.id,
    help: document.querySelector('#help.show')?.innerText,
  }))
const wait = ms => p.waitForTimeout(ms)
const go = async (key, target) => {
  const [axis, sign, dx, dy] = {
    s: ['z', 1, 0, 1],
    w: ['z', -1, 0, -1],
    d: ['x', 1, 1, 0],
    a: ['x', -1, -1, 0],
  }[key]
  await p.evaluate(() => {
    walk.yaw = 0
    walk.pitch = -0.054
  })
  if (mobile) {
    await touch('touchStart', { x: 110, y: 220 })
    await touch('touchMove', { x: 110 + 60 * dx, y: 220 + 60 * dy })
  } else await p.keyboard.down(key)
  await p.waitForFunction(([axis, sign, target]) => (walk[axis] - target) * sign >= 0, [axis, sign, target], {
    timeout: 5900,
  })
  if (mobile) await touch('touchEnd')
  else await p.keyboard.up(key)
  await wait(152)
  console.log(key, target, (await read()).at)
}
const aim = async id => {
  await p.evaluate(async id => {
    const { roomItems } = await import('/src/flat.ts')
    const [x, y, z] = roomItems.find(s => s.id === id).position
    const q = view.eye.position
    walk.pitch = Math.atan2(y - q.y, Math.hypot(q.z - z, q.x - x))
    walk.yaw = Math.atan2(q.x - x, q.z - z)
  }, id)
  await wait(166)
  assert.equal((await read()).action, id)
}
const use = async () => {
  await p.waitForSelector('#prompt.show', { timeout: 6200 })
  console.log(await p.innerText('#prompt.show span'))
  if (mobile) await p.tap('#prompt.show')
  else await p.keyboard.press('e')
  await wait(340)
}
const errors = []
p.on('pageerror', e => errors.push(e.message))
p.on('response', r => {
  if (r.status() >= 400) errors.push(r.url())
})
try {
  await p.routeWebSocket('ws://127.0.0.1:5189/**', () => {})
  await p.goto('http://127.0.0.1:5189/?qa&start=207&lang=' + (mobile ? 'en' : 'zh-Hant'))
  await p.waitForSelector('body[data-state=title]')
  await wait(550)
  await snap('title')
  await (mobile ? p.tap('#go') : p.click('#go'))
  await p.waitForSelector('#prompt.show')
  assert.equal((await read()).action, 'lastDoor')
  await snap('knock')
  await use()
  // The scripted camera takes control after the knock. Wait until the cut
  // to the corridor, before the first breaker trips. Measure the illuminated
  // ceiling below the matte and the opening at the end of the corridor.
  await p.waitForFunction(() => turn.active && Math.abs(walk.yaw) > 3.1 && view.landing.pose.arrival >= -0.58)
  assert.ok(await p.evaluate(() => view.landing.pose.arrival < 0))
  const levels = [],
    ceiling = [],
    stairs = []
  const exposure = async name => {
    await snap(name)
    const { data, info } = await sharp(path(name)).removeAlpha().raw().toBuffer({ resolveWithObject: true })
    function measure([left, top, w, h]) {
      let total = 0
      for (let y = top; y < top + h; ++y)
        for (let x = left; x < left + w; ++x) {
          const i = (y * info.width + x) * info.channels
          total += data[i] + data[i + 1] + data[i + 2]
        }
      return Math.round((total * 10) / (3 * w * h)) / 10
    }
    levels.push(measure(mobile ? [90, 5, 664, 281] : [150, 5, 980, 577]))
    ceiling.push(measure(mobile ? [379, 70, 85, 20] : [562, 169, 142, 32]))
    stairs.push(measure(mobile ? [416, 174, 12, 18] : [628, 363, 24, 35]))
  }
  await exposure('lit')
  for (const [time, name] of [
    [2.97, 'half'],
    [5.6, 'near'],
    [7.28, 'dark'],
  ]) {
    await p.waitForFunction(t => view.landing.pose.arrival >= t, time)
    await exposure(name)
  }
  assert.equal((await read()).caption, 'mimic')
  assert.equal(await p.evaluate(() => view.landing.pose.restore), 0)
  if (mobile) await p.tap('#pauseTouch')
  else await p.keyboard.press('Escape')
  await p.waitForSelector('body[data-state=pause]')
  const stamp = await p.evaluate(() => view.landing.pose.arrival)
  await wait(620)
  assert.equal(await p.evaluate(() => view.landing.pose.arrival), stamp)
  if (mobile) await p.tap('#go')
  else await p.click('#go')
  await p.waitForFunction(() => view.landing.pose.restore === 1)
  await exposure('relit')
  console.log('Exposure', { levels, ceiling, stairs })
  for (const [lit, half, near, dark, restored] of [ceiling, stairs]) {
    assert.ok(lit > 100 && restored > 100, 'Both locations should light up before and after the approach')
    assert.ok(near < 16 && dark < 16, 'No residual ceiling or daylight during the whisper')
  }
  assert.ok(stairs[1] < 20 && ceiling[1] > 100, 'The stairwell should darken before the near ceiling')
  assert.ok(levels[0] > levels[2] && levels[2] > levels[3] && levels[4] > levels[2])
  await p.waitForFunction(() => walk.homeOpen)
  await p.waitForFunction(() => !turn.active)
  await go('s', -42.02)
  await p.evaluate(() => {
    walk.yaw = -Math.PI / 2
    walk.pitch = -0.126
  })
  await snap('open')
  await go('d', 2.424)
  await aim('rice')
  await use()
  await snap('rice')
  for (const [key, n] of [
    ['w', -42.775],
    ['d', 3.045],
    ['w', -43.302],
    ['d', 4.096],
    ['s', -42.988],
    ['d', 6.484],
  ])
    await go(key, n)
  await aim('portrait')
  await snap('desk')
  await use()
  await p.waitForSelector('#keepsake:not([hidden])')
  await snap('front')
  await use()
  await p.waitForSelector('#keepsake.turned')
  await wait(420)
  await snap('back')
  await use()
  assert.ok(await p.evaluate(() => getResidents().flat.photoRead))
  await go('a', 4.241)
  await go('s', -40.962)
  await go('d', 6.192)
  await aim('pail')
  await snap('pail')
  await use()
  assert.ok(await p.evaluate(() => getResidents().flat.carried))
  await snap('carry')
  await aim('backDoor')
  await use()
  await p.waitForFunction(() => getResidents().flat.finished)
  await snap('chain')
  await p.waitForFunction(() => view.landing.pose.bridge.open > 0.99)
  assert.ok(await p.evaluate(() => getResidents().crossing.active && getResidents().flat.carried))
  await snap('end')
  console.log(await read())
  if (mobile) await p.tap('#pauseTouch')
  else await p.keyboard.press('Escape')
  await p.click('#leave')
  await p.waitForSelector('body[data-state=title]')
  assert.ok(
    await p.evaluate(
      () => !getResidents().flat.active && view.landing.pose.bucket === 'floor' && !walk.homeOpen,
    ),
  )
  assert.deepEqual(errors, [])
  console.log('207 → 204 → back door and reset OK')
} catch (err) {
  console.error(errors)
  console.log(await read().catch(() => null))
  await snap('failed')
  throw err
} finally {
  await browser.close()
}
