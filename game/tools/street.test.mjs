import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { slices } from './world/slices.ts'
test('street bins preserve winding and contain even long crossing triangles', () => {
  const p = new Float32Array([0, 1, 2, 1, 1, 3, 1, 2, 4, 0, 1, -12])
  const idx = new Uint32Array([0, 1, 2, 3, 2, 0])
  const bins = slices(p, idx)
  assert.deepEqual([...idx], [3, 2, 0, 0, 1, 2])
  for (const { start, count, bounds } of bins)
    for (const n of idx.slice(start, start + count))
      for (let a = 0; a < 3; a++) assert.ok(bounds[a] <= p[n * 3 + a] && bounds[a + 3] >= p[n * 3 + a])
})
test('twelve street windows share a single atlas and moving geometry remains unsliced', () => {
  const { batches } = JSON.parse(fs.readFileSync('public/scene/alley.json', 'utf8'))
  assert.equal(
    batches.filter(b => b.material === 'rooms').reduce((n, b) => n + b.indices, 0),
    72,
  )
  assert.ok(batches.some(b => b.slices))
  for (const b of batches.filter(b => b.slices)) {
    assert.ok(b.zone < 6 && !b.motion)
    assert.equal(
      b.slices.reduce((n, s) => n + s.count, 0),
      b.indices,
    )
  }
})
test('both strips clear the jamb and sit within 3mm of the wall', async () => {
  const { batches } = await import('./world/geometry.ts')
  const { doorstep } = await import('./world/patina.ts')
  for (const [id, w] of [
    [1, 1.087],
    [3, 0.934],
    [5, 1.044],
  ]) {
    batches.clear()
    doorstep(id, w)
    const strips = [...batches.values()]
      .filter(b => b.tex === 'blessings')
      .flatMap(b => b.verts)
      .filter(v => v.m.uv[0] < 0.66)
    assert.equal(strips.length, 8)
    for (const { p } of strips) {
      assert.ok(Math.abs(p.x) > w / 2 + 0.073)
      assert.ok(p.z > 0 && p.z <= 0.003)
      assert.ok(p.y < 1.786)
    }
  }
  batches.clear()
})
test('cut letters have a front and side depth and share the existing finish', async () => {
  const { batches } = await import('./world/geometry.ts')
  const { raised, traceLetters } = await import('./world/raised.ts')
  await traceLetters()
  for (const name of ['grocer', 'dentist', 'wing']) {
    batches.clear()
    raised(name, 3, 0.5, 0)
    const letters = [...batches.values()]
      .filter(b => b.tex === 'plain')
      .flatMap(b => b.verts)
      .filter(v => v.m.glow)
    assert.ok(letters.length > 300)
    assert.ok(letters.some(v => v.p.z > 0.005 && v.n.z > 0.99))
    assert.ok(letters.some(v => Math.abs(v.n.z) < 0.01))
    assert.ok(letters.every(v => Math.abs(v.p.x) < 1.5 && Math.abs(v.p.y) < 0.25))
  }
  batches.clear()
})
