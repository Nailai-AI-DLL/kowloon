// Live route from the wooden door to the loft, with real keyboard or touch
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
  const path = '.cache/03c-atelier-' + (mobile ? 'tap-' : 'qa-') + name + '.jpg'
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
    const { tailorItems } = await import('/src/tailor.ts')
    const [x, y, z] = tailorItems.find(s => s.id === id).position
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
  await p.goto('http://127.0.0.1:5189/?start=door&qa&lang=' + (mobile ? 'en' : 'zh-Hant'))
  await p.waitForSelector('body[data-state=title] #go', { timeout: 45000 })
  await click('#go')
  await p.waitForSelector('body[data-state=playing]')
  await snap('door')
  await use('farDoor')
  await speech('bridgeMan')
  await snap('crack')
  await speech('shutDoor')
  await p.waitForFunction(() => walk.bridge.stop > 24)
  await point(forward, -0.119)
  await go('w', 25.392)
  await aim('setPail')
  await snap('tray')
  await use('setPail')
  await point(forward, -0.138)
  await go('w', 27.774)
  await snap('hall')
  await go('w', 28.712)
  await aim('tuneAM')
  await use('tuneAM')
  await speech('chan1')
  await snap('radio')
  await point(forward, -0.132)
  await go('w', 29.585)
  await aim('cloth1')
  await use('cloth1')
  await point(forward, -0.139)
  await go('w', 30.625)
  await aim('sew3')
  await snap('running')
  await speech('workDone')
  await point(forward, 0.012)
  await go('w', 35.832)
  await snap('stairs')
  const crouch = async flag => {
    if (mobile) await click('#duckTouch')
    else if (flag) await p.keyboard.down('c')
    else await p.keyboard.up('c')
  }
  await crouch(true)
  await go('w', 37.096)
  await snap('low')
  await go('w', 40.991)
  await crouch(false)
  await p.waitForFunction(() => view.eye.position.y > 4.918)
  await aim('playTape')
  await snap('desk')
  await use('playTape')
  await speech('kidPlane')
  await snap('tape')
  await speech('heelsTape')
  await point(forward, -0.053)
  await go('w', 43.143)
  await aim('peekGap')
  await p.waitForFunction(() => !getResidents().pose.sewing.play)
  await p.waitForTimeout(3144)
  await snap('frame')
  await use('peekGap')
  await speech('heels')
  await snap('peek')
  await speech('standUp')
  await point(-2.062, 0.108)
  await snap('ruler')
  await crouch(true)
  await speech('naughty')
  await p.waitForTimeout(1000)
  await snap('duck')
  await crouch(false)
  await p.waitForFunction(() => getResidents().pose.sewing.ink > 0.34)
  await snap('ink')
  await p.waitForFunction(() => getResidents().pose.sewing.ready)
  await aim('readFrame')
  await snap('mark')
  await use('readFrame')
  await speech('notMe')
  await speech('finishRice')
  await point(-1.854, 0.41)
  await p.waitForFunction(() => getResidents().pose.sewing.nail > 0.43)
  await snap('nail')
  await p.waitForFunction(() => walk.bridge.supper && walk.meal.open === 1)
  await snap('supper')
  if (mobile) await click('#pauseTouch')
  else await p.keyboard.press('Escape')
  await click('#leave')
  await p.waitForSelector('body[data-state=title]')
  assert.deepEqual(errors, [])
  console.log('Full route OK')
} catch (e) {
  await snap('error').catch(() => {})
  console.error(errors, e)
  process.exitCode = 1
} finally {
  await browser.close()
}
