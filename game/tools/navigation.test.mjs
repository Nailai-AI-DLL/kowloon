import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { PerspectiveCamera } from 'three'
import { Walker, interactions, heightAt } from '../src/walk.ts'

const layout = JSON.parse(fs.readFileSync('public/scene/alley.json'))
const newWalker = () => {
  const cam = new PerspectiveCamera()
  const player = new Walker(cam, { sens: 100, sway: true, fov: 68 }, layout.solids, {
    step() {},
    switchTorch() {},
  })
  player.reset()
  return player
}
function hold(player, keys, duration, rate = 60) {
  player.held = new Set(keys)
  for (let f = 0; f < duration * rate; f++) player.update(1 / rate, f / rate, 12)
}

for (const rate of [20, 60, 120]) {
  for (const inner of [false, true])
    test((inner ? 'Workroom' : 'Side lane') + ' round trip at ' + rate + ' FPS', () => {
      const walk = newWalker()
      const go = (key, seconds) => hold(walk, ['Key' + key], seconds, rate)
      go('W', 9.34)
      go(inner ? 'D' : 'A', 1.32)
      go('W', 4.03)
      if (inner) {
        assert.equal(walk.target()?.id, 'curtain')
        assert.ok(walk.eye.position.z >= -18.085)
        walk.passageOpen = true
        go('W', 1.795)
      }
      go(inner ? 'A' : 'D', 1.319)
      go('W', 9.6)
      assert.equal(walk.target()?.id, 'landing')
      assert.ok(Math.abs(walk.eye.position.z + 32.672) < 0.03)
      assert.ok(Math.abs(walk.eye.position.y - 3.522) < 0.05)
      go('S', 7.29)
      go(inner ? 'D' : 'A', 1.317)
      go('S', 4.0)
      go(inner ? 'A' : 'D', 1.326)
      go('S', 10.745)
      assert.ok(
        walk.eye.position.z > 1.46 && walk.eye.position.z < 1.54,
        'Return stopped at ' + walk.eye.position.toArray(),
      )
    })
}
test('The player cannot walk straight through the counter', () => {
  const walk = newWalker()
  hold(walk, ['KeyW', 'ShiftLeft'], 44, 20)
  assert.ok(Math.abs(walk.eye.position.z + 15.44) < 0.034)
})
test('All authored interaction points have a reachable sight line', () => {
  const walk = newWalker()
  const spots = [
    [0.05, -5],
    [0, -6.26],
    [0, -9.4],
    [0, -7.84],
    [1.1, -14.63],
    [1.72, -14.52],
    [-0.43, -14.68],
    [1.15, -14.717],
    [1.976, -17.21],
    [0.21, -16.944],
    [0.511, -17.11],
    [2.178, -16.079],
    [1.361, -18.893],
    [0.964, -20.961],
    [0, -1.028],
    [0, -7.804],
    [0, -11.537],
    [-1.112, -28.827],
    [-2.37, -16.14],
    [0, -24.779],
    [0.01, -32.61],
    [-1.47, -29.374],
    [0, -34.95],
    [0, -39.45],
    [0, -38.99],
    [0, -42.315],
    [0, -45.685],
    [0, -46.55],
    [0, -43.168],
    ...[36.48, 37.9, 40.72, 41.97, 44.27, 45.53].map(d => [0, -d]),
  ]
  assert.equal(spots.length, interactions.length)
  for (const [
    i,
    {
      id,
      position: [x, y, z],
    },
  ] of interactions.entries()) {
    const [px, pz] = spots[i]
    walk.upstairsOpen = pz < -33.99
    const sight = walk.eye
    sight.position.set(px, 1.54 + heightAt(px, pz), pz)
    sight.lookAt(x, y, z)
    assert.equal(walk.target()?.id, id, id + ' from ' + px + ', ' + pz)
    assert.ok(!layout.solids.some(([x0, z0, x1, z1]) => px > x0 && px < x1 && pz > z0 && pz < z1))
  }
})
test('Sideways movement stops at the wall and crouch changes eye height', () => {
  const walk = newWalker()
  hold(walk, ['KeyW'], 4)
  hold(walk, ['KeyD', 'ShiftLeft', 'KeyC'], 4)
  assert.ok(walk.eye.position.x < 0.8)
  assert.ok(walk.eye.position.y < 1.05)
  hold(walk, ['KeyA'], 4)
  assert.ok(walk.eye.position.x > -0.83)
  assert.ok(walk.eye.position.y > 1.5)
})
test('Packed geometry and light fixtures are internally consistent', async () => {
  const { gunzipSync } = await import('node:zlib')
  const bytes = gunzipSync(fs.readFileSync('public/scene/alley.bin'))
  let cursor = 0
  for (const part of layout.batches) {
    assert.equal(part.indices % 3, 0)
    cursor += part.vertices * 39 + (part.vertices % 4)
    const indices = new Uint32Array(bytes.buffer, bytes.byteOffset + cursor, part.indices)
    assert.ok(indices.every(i => i < part.vertices))
    cursor += part.indices * 4
  }
  assert.equal(bytes.length, cursor)
  assert.ok(layout.fixtures.length > 30)
})
test('At arm’s length, aim also catches the scale pan and the chain above the switch', () => {
  const walk = newWalker()
  for (const [id, x, y, z] of [
    ['cord', 1.833, 2.037, -15.696],
    ['cord', 1.833, 1.366, -15.696],
    ['scale', -0.61, 1.426, -15.775],
  ]) {
    walk.eye.position.set(x, 1.54, -14.72)
    walk.eye.lookAt(x, y, z)
    assert.equal(walk.target()?.id, id)
  }
})

test('From 207 walk through the open leaf and around the table into both rear rooms', () => {
  const w = newWalker()
  w.start207()
  const drive = (key, seconds) => hold(w, ['Key' + key], seconds)
  drive('S', 2.79)
  drive('D', 1.55)
  assert.ok(w.eye.position.x < 0.7)
  w.homeOpen = true
  drive('D', 1.3)
  assert.ok(w.eye.position.x > 2 && w.eye.position.x < 2.5)
  drive('W', 0.91)
  // Clear the edge of the rocking chair, then pass the left stool.
  drive('D', 0.51)
  drive('W', 0.28)
  drive('D', 0.65)
  drive('S', 0.26)
  drive('D', 1.8)
  assert.ok(w.eye.position.x > 6.25, 'bedroom ' + w.eye.position.toArray())
  drive('A', 1.63)
  drive('S', 1.66)
  drive('D', 1.69)
  assert.ok(w.eye.position.x > 6.25 && w.eye.position.z > -41.4, 'kitchen ' + w.eye.position.toArray())
})
test('Flat 204 interactions are local to their rooms, reachable and labelled in all languages', async () => {
  const { roomItems, canReach } = await import('../src/flat.ts')
  const { inside } = await import('../src/plan.ts')
  const { messages } = await import('../src/i18n.ts')
  const w = newWalker()
  w.start207()
  w.homeOpen = true
  const points = [
    [0, -0.84],
    [-1.2, -1.593],
    [0.894, -1.52],
    [1.38, -2.67],
    [0.826, -2.957],
    [-0.884, -5.46],
    [-0.93, -4.7],
    [1.14, -4.36],
    [1.066, -4.976],
    [1.025, -5.57],
  ]
  assert.equal(points.length, roomItems.length)
  for (const [i, spot] of roomItems.entries()) {
    const [x0, z0] = points[i]
    const [x, y, z] = inside(x0, 1.542, z0)
    assert.ok(messages[spot.id], spot.id)
    assert.ok(
      !layout.solids.some(
        ([a, b, c, d]) =>
          Math.hypot(x - Math.min(c, Math.max(x, a)), z - Math.min(d, Math.max(z, b))) < 0.209,
      ),
      spot.id + ' clear floor',
    )
    w.eye.position.set(x, y, z)
    w.eye.lookAt(...spot.position)
    assert.equal(w.target()?.id, spot.id)
    assert.ok(!canReach(0, -41.97, spot))
    if (spot.id === 'pail') assert.equal(canReach(6.714, -42.54, spot), false)
  }
})
