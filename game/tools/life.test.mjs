import test from 'node:test'
import assert from 'node:assert/strict'
import { PerspectiveCamera, Scene, Vector4 } from 'three'
import { Turn } from '../src/turn.ts'
import { Slosh } from '../src/slosh.ts'
import { Odds, dropAge, Life } from '../src/life.ts'
import { landingPose } from '../src/landing-render.ts'
test('tap emits four separated beads with a quarter second of free fall', () => {
  for (const stamp of [0.9, 1.4, 2.6, 4.8]) {
    assert.ok(dropAge(stamp - 0.18) < 0)
    assert.equal(dropAge(stamp), 0)
    assert.ok(dropAge(stamp + 0.23) > 0.22)
  }
  assert.ok(dropAge(0) > 1)
})
test('a noisy room defers anomalies and each has one chance per playthrough', () => {
  const odds = new Odds(() => 0.1)
  assert.equal(odds.try('a', 0.35, 10, false), false)
  assert.equal(odds.try('a', 0.35, 11, true), true)
  assert.equal(odds.try('b', 0.35, 29, true), false)
  assert.equal(odds.try('a', 0.35, 200, true), false)
  assert.equal(odds.try('b', 0.35, 201, true), true)
})
for (const rate of [20, 60, 120]) {
  test('pail moves, damps and settles at ' + rate + ' fps', () => {
    const s = new Slosh()
    for (let i = 0; i <= rate; i++) s.update(i / rate, 6 + i / rate, -41, i / rate, true, 0, 0)
    s.update(1 + 1 / rate, 7, -41, 1, false, 0, 0)
    assert.ok(s.value.z > 0.003)
    for (let i = 2; i <= 5 * rate; i++) s.update(1 + i / rate, 7, -41, 1, false, 0, 0)
    assert.ok(s.value.z < 0.001)
  })
  test(
    '207 turns once, keeps the torch out through the whisper and releases facing upstairs at ' +
      rate +
      ' fps',
    () => {
      for (const reduced of [true, false]) {
        const w = { yaw: -0.34, pitch: 0.2, eye: new PerspectiveCamera(68), strength: 1, stop() {} }
        w.beam = w.eye.quaternion.clone()
        const turn = new Turn({
          classList: { add() {}, remove() {} },
          style: { setProperty() {}, removeProperty() {} },
        })
        turn.begin(w, 0)
        for (let i = 0; i < 17 * rate && turn.active; i++) {
          const t = i / rate
          turn.update(w, t, { arrival: t - 5, restore: t < 5 || t >= 14.6 ? 1 : 0 }, reduced)
          if (t >= 5 && t < 14.6) {
            assert.equal(w.strength, 0)
            assert.equal(w.yaw, -Math.PI)
            assert.ok(turn.active)
          }
        }
        assert.equal(turn.active, false)
        assert.equal(w.strength, 1)
        assert.equal(w.eye.fov, 68)
      }
    },
  )
}
test('204 controls face into their own rooms, change state and reset', () => {
  const eye = new PerspectiveCamera(),
    pose = landingPose()
  pose.door = 1
  const v = {
    eye,
    landing: { pose },
    market: { impact() {}, pose: { flow: 1 } },
    room: new Vector4(),
    haunting: new Vector4(),
    scene: new Scene(),
  }
  const life = new Life(v, { domestic() {} })
  for (const [x, z, a, b, c, id] of [
    [3.8, -43.8, 4.61, 3.29, -43.9, 'room'],
    [3.8, -40.66, 4.61, 3.29, -40.12, 'blade'],
    [6.45, -41, 6.636, 2.965, -40.044, 'stove'],
    [6, -41, 6.287, 4.47, -40.836, 'tube'],
  ]) {
    eye.position.set(x, 3.51, z)
    eye.lookAt(a, b, c)
    assert.equal(life.prompt(), id + 'Off')
    life.act(0)
    assert.equal(life.prompt(), id + 'On')
    life.reset()
    assert.equal(life.prompt(), id + 'Off')
  }
  eye.position.set(4.97, 3.5, -40.1)
  eye.lookAt(4.61, 3.29, -40.12)
  assert.equal(life.prompt(), undefined)
})
