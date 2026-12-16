import { createServer } from 'vite'
import { chromium } from 'playwright'
const server = await createServer({
  server: { hmr: false, watch: null, port: 5231, host: '127.0.0.1', strictPort: true },
})
await server.listen()
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const p = await browser.newPage({ viewport: { width: 980, height: 594 } })
  const errors = []
  p.on('pageerror', e => errors.push(e.message))
  p.on('pageerror', e => console.log(e.message, e.stack?.slice(0, 400)))
  p.on('console', m => {
    if (m.type() === 'error') console.log(m.text().slice(0, 420))
  })
  await p.goto('http://127.0.0.1:5231/?inspect&start=04c')
  await p.click('#go', { timeout: 60000 })
  console.log(
    await p.evaluate(() => {
      const trace = []
      const step = n => {
        for (let i = 0; i < Math.round(n * 20); i++) night.tick(0.05)
      }
      const pos = walk.eye.position
      function move(key, goal) {
        const axis = (key === 'KeyW'||key==='KeyS') ? 'z' : 'x',
          dir = Math.sign(goal - pos[axis])
        walk.held.add(key)
        for (let i = 0; i < 320 && (goal - pos[axis]) * dir > 0.035; i++) step(0.05)
        walk.held.delete(key)
        if (Math.abs(goal - pos[axis]) > 0.08) throw Error([night.stage, key, goal, pos.x, pos.z, night.hint])
      }
      const press = q => {
        if (night.prompt !== q) throw Error([q, night.stage, night.prompt, pos.x, pos.z])
        trace.push(q)
        night.act()
        step(0.45)
      }
      step(3)
      move('KeyW', -13)
      press('pass')
      move('KeyW', -11)
      step(11)
      press('curtain')
      step(8)
      move('KeyW', -13)
      press('lamp')
      move('KeyD', 1)
      move('KeyW', -16)
      press('beads')
      move('KeyW', -18)
      move('KeyA', 0)
      move('KeyW', -28.3)
      step(9)
      move('KeyW', -32)
      move('KeyA', -0.4)
      press('essay')
      press('page')
      press('close')
      move('KeyS', -31)
      press('tape')
      step(30)
      move('KeyW', -33.15)
      move('KeyD', 1)
      move('KeyW', -37)
      press('look')
      step(41)
      night.draw()
      if (night.stage !== 'end' || night.height !== 1.12 || night.listeners.peak < 3)
        throw Error([night.stage, night.height, night.listeners.peak])
      return trace
    }),
  )
  if (errors.length) throw Error(errors.join())
} finally {
  await browser.close()
  await server.close()
}
