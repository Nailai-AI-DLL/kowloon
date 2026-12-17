import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { NightEye, proxy, textureLimit, dripRate, leaks } from '../src/street-lighting.ts'
test('adaptation recovers gradually and locks during outages', () => {
  const e = new NightEye(),
    dir = new T.Vector3(-1, 0, 0)
  const step = (time, z, lock = false) => e.update(time, 0, z, dir, 0, 1, lock)
  const bright = step(1, -3.84)
  dir.x = 1
  const first = step(1.04, -3.84)
  assert.ok(first > bright && first < 1)
  for (let i = 2; i < 50; i++) step(1 + i * 0.04, -3.84)
  assert.ok(step(3, -3.84) > 1)
  assert.equal(step(3.1, -14, true), 1)
  assert.equal(step(3.2, -38), 1)
})
test('proxy preserves original buffers, slice boundaries and the main index', () => {
  const g = new T.PlaneGeometry(1, 1, 20, 20),
    n = g.index.count
  const { reduced, spans } = proxy(
    g,
    [
      { start: 0, count: n / 2, bounds: [] },
      { start: n / 2, count: n / 2, bounds: [] },
    ],
    0.12,
  )
  assert.equal(reduced.attributes.position, g.attributes.position)
  assert.ok(reduced.index.count < n && reduced.index.count > 0)
  assert.equal(g.index.count, n)
  assert.equal(spans[1].start, spans[0].count)
  assert.equal(spans[1].start + spans[1].count, reduced.index.count)
})
test('small lettering and main bake keep full resolution', () => {
  for (const key of ['scene/lightmap', 'photographs/signs', 'photographs/wares', 'photographs/letters'])
    assert.equal(textureLimit(key), 0)
  for (const [, , p] of leaks) assert.ok(dripRate(p) >= 0.64 && dripRate(p) <= 1.05)
})
