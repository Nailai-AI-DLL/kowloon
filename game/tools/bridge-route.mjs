// Live route through the 204 chapter shortcut, with real keyboard or touch
// movement. Camera orientation is the only value set directly in the game.
import { chromium } from 'playwright'
import assert from 'node:assert/strict'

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
const click = sel => (mobile ? p.tap(sel) : p.click(sel))
const errors = []
p.on('pageerror', e => errors.push(e.message))
p.on('console', m => {
  if (m.type() === 'error' || m.text().includes('GL_INVALID')) errors.push(m.text().slice(0, 190))
})
p.on('response', r => {
  if (r.status() >= 400) errors.push(r.url())
})
const read = () =>
  p.evaluate(() => ({
    at: view.eye.position.toArray().map(n => n.toFixed(3)),
    caption: getResidents().caption?.id,
    action: walk.target()?.id,
    hint: document.querySelector('#help.show')?.innerText,
    steps: walk.bridge.footprints,
  }))
const snap = async name => {
  const path = '.cache/03b-bridge-' + (mobile ? 'tap-' : 'qa-') + name + '.jpg'
  await p.screenshot({ path, quality: 94 })
  console.log(name, await read())
}
const point = async (yaw, pitch) => {
  await p.evaluate(
    ([a, b]) => {
      walk.yaw = a
      walk.pitch = b
    },
    [yaw, pitch],
  )
  await p.waitForFunction(
    ([a, b]) => Math.abs(view.eye.rotation.y - a) < 0.03 && Math.abs(view.eye.rotation.x - b) < 0.03,
    [yaw, pitch],
  )
}
const aim = async id => {
  const [yaw, pitch] = await p.evaluate(async id => {
    const { bridgeItems } = await import('/src/crossing.ts')
    const [x, y, z] = bridgeItems.find(s => s.id === id).position
    const q = view.eye.position
    return [Math.atan2(q.x - x, q.z - z), Math.atan2(y - q.y, Math.hypot(q.z - z, q.x - x))]
  }, id)
  await point(yaw, pitch)
}
const use = async id => {
  await p.waitForFunction(
    id => walk.target()?.id === id && document.querySelector('#prompt.show') !== null,
    id,
  )
  console.log(id, await p.innerText('#prompt.show span'))
  if (mobile) await click('#prompt.show')
  else await p.keyboard.press('e')
}
const go = async (key, limit) => {
  const [axis, sign, dx, dy] = { w: ['x', 1, 0, -1], a: ['z', -1, -1, 0], d: ['z', 1, 1, 0] }[key]
  if (mobile) {
    await touch('touchStart', { x: 110, y: 220 })
    await touch('touchMove', { x: 110 + 60 * dx, y: 220 + 60 * dy })
  } else await p.keyboard.down(key)
  try {
    await p.waitForFunction(([axis, sign, limit]) => (walk[axis] - limit) * sign >= 0, [axis, sign, limit], {
      timeout: 18000,
    })
  } finally {
    if (mobile) await touch('touchEnd')
    else await p.keyboard.up(key)
  }
}
const speech = id => p.waitForFunction(id => getResidents().caption?.id === id, id)
const forward = -Math.PI / 2
try {
  await p.routeWebSocket('ws://127.0.0.1:5189/**', () => {})
  await p.goto('http://127.0.0.1:5189/?start=204&qa&lang=' + (mobile ? 'en' : 'zh-Hant'))
  await p.waitForSelector('body[data-state=title] #go', { timeout: 45000 })
  await click('#go')
  await p.waitForSelector('body[data-state=playing]')
  await snap('kitchen')
  await use('backDoor')
  await speech('unlockMing')
  await p.waitForFunction(() => walk.bridge.open > 0.99)
  await snap('open')
  await point(forward, 0.038)
  await go('w', 9.37)
  await snap('court')
  await go('w', 13.85)
  await point(forward, 1.273)
  await snap('sky')
  await point(forward, -0.375)
  await p.waitForFunction(() => walk.bridge.footprints >= 8)
  await snap('approach')
  await speech('excuse')
  await snap('request')
  await speech('closer')
  assert.equal(await p.evaluate(() => walk.bridge.sealed), false)
  await snap('closer')
  if (mobile) await click('#pauseTouch')
  else await p.keyboard.press('Escape')
  await p.waitForSelector('body[data-state=pause]')
  const before = await p.evaluate(() => walk.bridge.flight)
  await p.waitForTimeout(390)
  assert.equal(await p.evaluate(() => walk.bridge.flight), before)
  await click('#go')
  await p.waitForSelector('body[data-state=playing]')
  await point(forward, -0.425)
  await go('d', -40.05)
  await p.waitForFunction(() => walk.bridge.sealed)
  await point(-2.13, -0.932)
  await snap('aside')
  await p.waitForFunction(() => !walk.bridge.hold)
  await point(Math.PI / 2, -0.197)
  await p.waitForFunction(() => walk.bridge.footprints >= 21)
  await snap('return')
  await speech('homeMing')
  assert.equal(await p.evaluate(() => walk.bridge.open), 0)
  await snap('closed')
  await speech('washUp')
  await point(forward, -0.104)
  await go('a', -40.88)
  await go('w', 22.88)
  await snap('door')
  await aim('redMarks')
  await use('redMarks')
  await p.waitForSelector('#help.show.reading')
  await snap('red')
  await aim('farDoor')
  await use('farDoor')
  await speech('otherMing')
  await snap('reply')
  await point(forward, -0.927)
  await p.waitForFunction(() => walk.bridge.seep > 0.85)
  await snap('seep')
  await p.waitForFunction(() => walk.bridge.next)
  await point(forward, -0.11)
  await speech('bridgeMan')
  assert.ok(await p.evaluate(() => !walk.bridge.done && walk.bridge.fade === 0))
  await snap('wooden-door')
  if (mobile) await click('#pauseTouch')
  else await p.keyboard.press('Escape')
  await p.waitForSelector('body[data-state=pause]')
  await click('#leave')
  await p.waitForSelector('body[data-state=title]:not(.finale)')
  assert.ok(await p.evaluate(() => !getResidents().crossing.active && !view.landing.pose.bridge.next))
  assert.deepEqual(errors, [])
  console.log(mobile ? 'Touch' : 'Desktop', '204 to the far door, transition into 03C and reset OK')
} catch (e) {
  console.error(errors)
  await snap('failed').catch(() => {})
  throw e
} finally {
  await browser.close()
}
