// Measure the direct sound path before the room reverb. No microphone and
// no system audio capture. Each pass plays the same decoded laughter clip.
import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const tab = await browser.newPage()
  await tab.goto('http://127.0.0.1:5189/?inspect')
  await tab.waitForFunction(() => !!window.homes)
  const results = await tab.evaluate(async () => {
    const { view, sound, homes } = window
    sound.resume()
    sound.setVolume(0, true)
    await sound.ready
    const ctx = sound.ctx
    const split = ctx.createChannelSplitter(2)
    sound.roomVoice.gain.connect(split)
    const measure = [0, 1].map(ch => {
      const a = ctx.createAnalyser()
      a.fftSize = 2048
      split.connect(a, ch)
      return a
    })
    const block = new Float32Array(2048)
    const pause = n => new Promise(resolve => setTimeout(resolve, n))
    const listen = async n => {
      const power = [0, 0]
      for (let k = 0; k < n; k++) {
        await pause(23)
        for (let i = 0; i < 2; i++) {
          measure[i].getFloatTimeDomainData(block)
          for (const v of block) power[i] += v * v
        }
      }
      return power.map(v => Math.sqrt(v / (n * block.length)))
    }
    let t = 1
    const frame = (x, z, yaw) => {
      view.eye.position.set(x, 1.55, z)
      view.eye.rotation.set(0, yaw, 0, 'YXZ')
      homes.tick(t, 0.023, x, 1.55, z, 0, false, true, 1)
      sound.tick(view.eye, t, -20, 1, 0)
    }
    const pass = async (z, yaw) => {
      t += 4
      frame(0, z, yaw)
      await pause(110)
      homes.out('laughLow', [-1.34, 1.48, -7.804], t, false, true)
      frame(0, z, yaw)
      const energy = await listen(41)
      t += 0.945
      frame(-0.55, -7.804, yaw)
      await pause(140)
      const quiet = await listen(5)
      return { energy, quiet, silent: !homes.caption }
    }
    const left = await pass(-7.804, 0)
    const right = await pass(-7.804, Math.PI)
    const far = await pass(-3.6, 0)
    return { decoded: Object.keys(sound.tenants).length, left, right, far }
  })
  console.log(JSON.stringify(results))
  const { left, right, far, decoded } = results
  assert.equal(decoded, 94)
  assert.ok(left.energy[0] > left.energy[1] * 1.15)
  assert.ok(right.energy[1] > right.energy[0] * 1.15)
  assert.ok(Math.max(...far.energy) < Math.max(...left.energy) * 0.45)
  for (const test of [left, right, far]) {
    assert.ok(Math.max(...test.energy) > 0.00005)
    assert.ok(Math.max(...test.quiet) < 0.00001 && test.silent)
  }
} finally {
  await browser.close()
}
