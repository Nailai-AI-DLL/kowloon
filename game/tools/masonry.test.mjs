import { test } from 'node:test'
import assert from 'node:assert/strict'
import { batches, solids } from './world/geometry.ts'
import { masonry, tread } from './world/masonry.ts'
test('chipped stair edges preserve all twelve walking heights', () => {
  for (let i = 0; i < 12; i++) {
    batches.clear()
    const top = 0.165 * (i + 1),
      d = 20.101 + (i + 0.5) * 0.271
    tread(i, top, d)
    const points = [...batches.values()].flatMap(b => b.verts.map(v => v.p))
    assert.ok(points.every(p => p.y <= top + 0.004 && p.y >= -1e-6))
    for (const side of [-1, 1]) assert.ok(points.some(p => Math.abs(p.y - top) < 1e-6 && p.x * side > 0.905))
  }
  batches.clear()
})
test('masonry stays out of collisions and uses existing surface families', () => {
  const n = solids.length
  masonry()
  assert.equal(solids.length, n)
  const all = [...batches.values()]
  assert.ok(all.length > 0)
  for (const b of all) {
    assert.ok(['cement', 'stucco', 'jade', 'rust'].includes(b.tex))
    assert.ok(b.verts.every(v => v.p.toArray().every(Number.isFinite)))
  }
  batches.clear()
})
