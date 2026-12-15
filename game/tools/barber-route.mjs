import { createServer } from 'vite'
import { chromium } from 'playwright'
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import assert from 'node:assert/strict'
await mkdir('.cache/4b', { recursive: true })
const errors = []
const server = await createServer({
  server: { hmr: false, watch: null, port: 5227, host: '127.0.0.1', strictPort: true },
})
await server.listen()
const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const p = await browser.newPage({ viewport: { width: 1040, height: 624 } })
  p.on('pageerror', e => errors.push(e.message))
  p.on('console', m => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 400))
  })
  await p.goto('http://127.0.0.1:5227/?inspect&start=04b')
  await p.waitForFunction(() => !!window.view, null, { timeout: 60000 })
  await p.click('#go')
  await p.waitForFunction(() => !!window.shop)
  const run = async fn => p.evaluate(fn)
  await run(() => {
    window.advance = s => {
      while (s > 0.00001) {
        shop.tick(Math.min(0.055, s))
        s -= 0.055
      }
    }
    advance(4)
  })
  const snap = async name => {
    await run(() => shop.draw())
    await p.waitForTimeout(160)
    console.log(name, await run(() => [shop.stage, shop.t, walk.eye.position.toArray(), shop.prompt]))
    const shot = await p.screenshot()
    await sharp(shot)
      .resize(720)
      .jpeg()
      .toFile('.cache/4b/' + name + '.jpg')
  }
  await snap('wake')
  await run(() => {
    advance(4)
    walk.held.add('KeyW')
    advance(6.1)
    walk.held.clear()
    walk.yaw = -1.57
    walk.pitch = -0.36
    advance(3.9)
  })
  await snap('stall')
  await run(() => {
    shop.act()
    advance(3)
    walk.yaw = 1.57
    walk.pitch = -0.1
    advance(6.35)
  })
  await snap('mirror')
  assert.equal(await run(() => shop.knock && shop.stage === 'point'), true)
  await run(() => {
    advance(7.2)
    walk.yaw = 0
    walk.eye.position.x = -1
    advance(1.6)
  })
  await snap('entrance')
  await run(() => {
    walk.held.add('KeyW')
    advance(4.9)
    walk.held.clear()
    walk.yaw = -0.38
    walk.pitch = -0.19
    advance(2.7)
  })
  await snap('shop')
  await run(() => {
    shop.act()
    advance(5.63)
  })
  await snap('cut')
  await run(() => {
    advance(12)
  })
  await snap('gone')
  await run(() => {
    advance(25)
    shop.act()
  })
  await snap('old')
  await run(() => {
    for (let i = 0; i < 3; i++) {
      advance(0.5)
      shop.act()
    }
  })
  await snap('live')
  assert.equal(await run(() => shop.page), 3)
  await run(() => {
    advance(0.6)
    shop.act()
    advance(0.6)
    shop.act()
    advance(5)
  })
  await snap('child')
  await run(() => advance(6.7))
  await snap('nail')
  await run(() => advance(5.55))
  await snap('end')
  await run(() => {
    if (shop.stage !== 'end') throw Error(shop.stage)
    shop.start('04b')
    advance(8)
    walk.held.add('KeyW')
    advance(6.1)
    walk.held.clear()
    advance(14)
    if (shop.stage !== 'mirror' || shop.knock) throw Error('no knock:' + shop.stage)
    walk.yaw = 1.57
    advance(6.66)
    walk.yaw = -1
    advance(1)
    if (!shop.turned || !shop.lost) throw Error('turn failed')
    walk.yaw = 1.57
    advance(3)
    if (shop.stage !== 'open') throw Error(shop.stage)
  })
  await snap('empty')
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await server.close()
}
