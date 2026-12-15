import { test } from 'node:test'
import assert from 'node:assert/strict'
import { barberTakes, shopUI } from '../src/barber-text.ts'
import { takes } from '../src/takes.ts'
import { readFileSync } from 'node:fs'
test('04B has 15 distinct story recordings without shadowing earlier lines', () => {
  assert.equal(Object.keys(barberTakes).length, 15)
  for (const [id, take] of Object.entries(barberTakes)) {
    assert.equal(takes[id], take, id)
    assert.match(readFileSync('src/barber.ts', 'utf8'), new RegExp("'" + id + "'"))
    assert.ok(readFileSync('public/sound/tenants/' + id + '.mp3').length > 6000)
  }
})
test('04B subtitles and action prompts cover all five languages', () => {
  for (const row of [...Object.values(shopUI), ...Object.values(barberTakes).map(t => t.lines)]) {
    assert.equal(row.length, 5)
    assert.ok(row.every(s => s.trim()))
  }
})
