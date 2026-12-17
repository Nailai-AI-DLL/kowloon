import test from 'node:test'
import assert from 'node:assert/strict'
import { PerspectiveCamera } from 'three'
import { StreetEvents } from '../src/street-events.ts'
import { Vermin } from '../src/vermin.ts'
function street() {
  const c = new PerspectiveCamera(),
    s = new StreetEvents(() => 0),
    logs = []
  const e = { running: true, powered: true, pauseBroadcast: () => logs.push('pause') }
  const sound = {
    streetQuiet: (a, b) => (sound.level = [a, b]),
    windowLine: () => logs.push('voice'),
    domestic: (k, p) => logs.push([k, p]),
    behindDrop: () => logs.push('drop'),
  }
  const step = (t, busy = false) => s.tick(t, 0.1, c, e, sound, busy)
  return { s, c, e, sound, logs, step }
}
test('window needs sustained attention and speaks once', () => {
  const { s, c, logs, step } = street()
  c.position.set(0.35, 1.54, -3.023)
  c.rotation.y = -Math.PI / 2
  for (let i = 0; i < 36; i++) step(i / 10)
  c.rotation.y = 0
  step(3.6)
  c.rotation.y = -Math.PI / 2
  for (let i = 37; i < 75; i++) step(i / 10)
  assert.equal(s.watch, 0)
  for (let i = 75; i < 200; i++) step(i / 10)
  assert.equal(logs.filter(k => k === 'voice').length, 1)
  assert.ok(logs.includes('pause'))
})
test('rear exit reveals the worker once, only after automatic relight', () => {
  const { s, c, e, step, logs } = street()
  c.position.set(1.85, 1.54, -15)
  e.running = false
  e.powered = false
  step(0)
  step(2)
  assert.ok(s.weight > 0)
  c.position.z = -20.2
  c.rotation.y = Math.PI
  e.autoRelit = e.powered = true
  step(3)
  step(4)
  assert.ok(s.owner > 0 && s.rear)
  c.position.z = -19
  for (let i = 0; i < 20; i++) step(5 + i / 10)
  assert.equal(s.owner, 0)
  assert.equal(logs.filter(k => k === 'drop').length, 1)
})
test('late street hush places a breath behind the right ear and recovers', () => {
  const { c, sound, step, logs } = street()
  c.position.set(0, 1.54, -23)
  step(0)
  step(6)
  assert.deepEqual(sound.level, [1, 1])
  const [, p] = logs.find(k => k[0] === 'sigh')
  assert.ok(p[0] > 0 && p[2] > -23)
  step(9)
  assert.deepEqual(sound.level, [0, 0])
})
test('torch scatters insects and replay restores them', () => {
  const v = new Vermin(),
    c = new PerspectiveCamera()
  c.position.set(-0.54, 1.54, -5)
  c.lookAt(-0.54, 0, -6.384)
  v.update(c, 0, 1)
  const initial = v.mesh.count
  v.update(c, 1, 1)
  assert.ok(v.mesh.count < initial)
  v.reset()
  v.update(c, 2, 0)
  assert.equal(v.mesh.count, initial)
})
test('bag rustles twice along the path and the dented can rolls once', () => {
  const { s, c, step, logs } = street()
  c.position.set(0.21, 1.54, -6.1)
  step(1)
  step(1.3)
  step(2)
  assert.equal(logs.length, 1)
  c.position.z = -7.75
  step(3)
  assert.equal(logs.filter(x => x[0] === 'rustle').length, 2)
  c.position.set(-0.15, 1.54, -8.5)
  step(4)
  step(5)
  assert.ok(s.roll > 0.96)
  assert.equal(logs.filter(x => x[0] === 'canKick').length, 1)
})
