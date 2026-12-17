import { test } from 'node:test'
import assert from 'node:assert/strict'
import { stock, cutGeometry } from './world/cuts.ts'
import { rack, cutLengths, railY } from '../src/plan.ts'
test('Wing Kee order matches the four printed price tickets and clears the block', () => {
  assert.deepEqual(
    stock.map(s => [s.kind, s.price]),
    [
      ['lean', 'price3'],
      ['rack', 'price1'],
      ['collar', 'price2'],
      ['belly', 'price0'],
    ],
  )
  assert.equal(stock.length, rack.length)
  for (const [i, s] of stock.entries()) {
    assert.ok(railY - 0.114 - cutLengths[i] > 1.15)
    if (i) assert.ok(rack[i] - rack[i - 1] > (s.width + stock[i - 1].width) / 2 + 0.05)
  }
})
test('cuts stay within atlas cells and have continuous normals at the front seam', () => {
  let total = 0
  for (const [i, kind] of ['lean', 'rack', 'collar', 'belly', 'slice', 'chop'].entries()) {
    const g = cutGeometry(kind, 0.22, 0.33, 0.124, 1.31 + i * 1.79)
    const p = g.attributes.position,
      n = g.attributes.normal
    assert.ok(g.attributes.uv.array.every(v => v > 0 && v < 1))
    assert.ok(p.array.every(Number.isFinite) && n.array.every(Number.isFinite))
    const count = i < 4 ? 24 : 16
    for (let j = 0; j < p.count - 2 * count; j += count + 1) {
      for (const a of [n, p])
        for (const axis of ['getX', 'getY', 'getZ']) assert.equal(a[axis](j), a[axis](j + count))
    }
    assert.ok(g.index.array.every(v => v < p.count))
    total += (g.index.count / 3) * (i === 4 ? 5 : i === 5 ? 3 : 1)
    g.dispose()
  }
  assert.ok(total < 8000)
})
