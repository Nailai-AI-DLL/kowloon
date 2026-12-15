import test from 'node:test'
import assert from 'node:assert/strict'
import { zone, doorClarity } from '../src/acoustics.ts'
import { Residents } from '../src/residents.ts'
import { landingPose } from '../src/landing-render.ts'
test('Seven listening spaces along the playable route', () => {
  assert.deepEqual(
    [
      [0, -5],
      [1, -15],
      [0, -39],
      [5, -41],
      [14, -41],
      [28, -41],
      [46, -41],
    ].map(([x, z]) => zone(x, z)),
    ['alley', 'stall', 'corridor', 'flat', 'court', 'workshop', 'supper'],
  )
  assert.ok(doorClarity(0.6, 0) > doorClarity(0.6, 1.5) * 4)
})
test('A conversation stops at the grille and the neighbour responds only if the player stays', () => {
  for (const stays of [true, false]) {
    const heard = []
    const r = new Residents(
      landingPose(),
      { neighbour: id => heard.push(id), domestic() {}, acoustics() {}, hush() {} },
      () => 0,
    )
    r.start207(0)
    r.out('phone', [1.221, 3.425, -37.9], 5, false, true)
    for (let i = 0; i < 155; i++)
      r.tick(5 + i / 60, 1 / 60, 0.61, 3.44, !stays && i > 40 ? -35 : -37.9, 0, false, false, 1)
    assert.equal(heard.includes('hush'), stays)
  }
})
