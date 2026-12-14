// Reproduce three rolls at the same gate with normal keyboard input.
// Only the local development build exposes the random source and audio nodes.
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const p = await browser.newPage({ viewport: { width: 1280, height: 800 }, locale: 'zh-TW' })
const errors = []
p.on('pageerror', e => errors.push(e.message))
p.on('console', m => {
  if (m.type() === 'error') errors.push(m.text().slice(0, 300))
})
async function hold(key, ms) {
  await p.keyboard.down(key)
  await p.waitForTimeout(ms)
  await p.keyboard.up(key)
}
try {
  await p.goto('http://127.0.0.1:5189/?qa&lang=zh-Hant')
  for (const [roll, pick, expected, words] of [
    [0.1, 0.03, 'knockHell', '拍乜'],
    [0.1, 0.66, 'knockMad', '黐線'],
    [0.93, 0, null, null],
  ]) {
    await p.click('#go')
    await p.waitForSelector('body[data-state=playing]')
    assert.equal(
      await p.evaluate(async () => {
        await sound.ready
        return Object.keys(sound.tenants).length
      }),
      94,
    )
    await hold('w', 820)
    await hold('ArrowRight', 822)
    assert.equal(await p.locator('#prompt.show span').innerText({ timeout: 3000 }), '敲鐵閘')
    await p.evaluate(
      ([roll, pick]) => {
        const picks = [roll, pick, 0.2]
        getResidents().random = () => picks.shift() ?? 0.91
      },
      [roll, pick],
    )
    await p.keyboard.press('e')
    const scheduled = await p.evaluate(() => getResidents().doorstep?.id ?? null)
    assert.equal(scheduled, expected)
    if (expected) {
      await p.waitForFunction(id => getResidents().caption?.id === id, expected, { timeout: 2800 })
      await p.waitForSelector('#speech.show #line', { timeout: 1400 })
      await p.waitForTimeout(120)
      const state = await p.evaluate(() => ({
        text: document.querySelector('#line').textContent,
        x: sound.roomVoice.panner.positionX.value,
        z: sound.roomVoice.panner.positionZ.value,
        gain: sound.roomVoice.gain.gain.value,
        duration: sound.nearby?.buffer?.duration,
      }))
      console.log(expected, state)
      assert.ok(state.text.includes(words))
      assert.ok(state.gain > 0 && state.duration > 1)
      assert.ok(Math.abs(state.x - 1.067) < 0.002 && Math.abs(state.z + 1.028) < 0.002)
      await p.waitForTimeout(360)
      await p.keyboard.press('e')
      assert.ok(await p.evaluate(() => !getResidents().doorstep && !!sound.nearby))
    } else {
      await p.waitForTimeout(2300)
      assert.ok(await p.evaluate(() => !getResidents().caption && !sound.nearby))
      console.log('No reply, no voice or resident subtitle')
    }
    await p.keyboard.press('Escape')
    await p.waitForSelector('body[data-state=pause]')
    await p.click('#leave')
    await p.waitForSelector('body[data-state=title]')
  }
  assert.deepEqual(errors, [])
} catch (e) {
  console.log(
    errors,
    await p.evaluate(() => [
      window.view?.eye.position.toArray(),
      window.walk?.yaw,
      document.querySelector('#prompt')?.textContent,
      window.getResidents?.().caption,
    ]),
  )
  await p.screenshot({ path: '.cache/knock-failed.jpg' })
  throw e
} finally {
  await browser.close()
}
