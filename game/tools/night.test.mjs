import test from 'node:test'
import assert from 'node:assert/strict'
import { Echoes, Listeners } from '../src/echoes.ts'
import { nightTakes, nightUI } from '../src/night-text.ts'
import { statSync } from 'node:fs'
test('207 preserves overlapping knock patterns and limits tape silence', () => {
  const e = new Echoes()
  assert.deepEqual(e.rhythm, [0, 0.197, 1.28])
  e.knock(43)
  e.knock(43.5)
  assert.deepEqual(
    e.rhythm.map(t => Number(t.toFixed(3))),
    [0, 0.197, 0.5, 0.697, 1.28, 1.78],
  )
  e.capture('bell', 2)
  e.capture('canKick', 68)
  assert.deepEqual(
    e.cassette.map(v => v.at),
    [0.3, 3.05],
  )
})
test('sound travels through the bunks, then decays except for the watcher', () => {
  const l = new Listeners()
  l.add(-22, 3.4, 1)
  assert.equal(l.reaction(-27, 2, 1), 0)
  assert.equal(l.reaction(-27, 2, 2), 1)
  for (let t = 2; t < 12; t += 0.05) l.tick(t, 0.05)
  assert.equal(l.reaction(-27, 2, 12), 0)
  assert.equal(l.reaction(-22, 6, 12), 1)
})
test('04C speech and UI are available in all languages', () => {
  assert.equal(Object.keys(nightTakes).length, 19)
  for (const key in nightTakes) assert.ok(statSync('public/sound/tenants/' + key + '.mp3').size > 1024)
  for (const row of [...Object.values(nightUI), ...Object.values(nightTakes).map(v => v.lines)]) {
    assert.equal(row.length, 5)
    assert.ok(row.every(v => v.trim()))
  }
})
