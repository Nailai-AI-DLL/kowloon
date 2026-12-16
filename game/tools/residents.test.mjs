import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { PerspectiveCamera } from 'three'
import { windows } from '../src/crossing.ts'
import { takes } from '../src/takes.ts'
import { Residents, homes, acousticPath, doorReplies } from '../src/residents.ts'
import { stairwellOutage } from '../src/hall-lights.ts'
import { landingPose } from '../src/landing-render.ts'
import { Walker } from '../src/walk.ts'
import { tenement } from '../src/plan.ts'

const layout = JSON.parse(readFileSync('public/scene/alley.json'))
function fixture(seed = 0) {
  let t = 0
  const heard = [],
    events = [],
    mix = []
  const pose = landingPose()
  const r = new Residents(
    pose,
    {
      neighbour: (id, p, plot) => heard.push({ t, id, p, plot }),
      hush: () => events.push({ t, id: 'hush' }),
      domestic: (id, p) => events.push({ t, id, p }),
      acoustics: (gain, hz) => mix.push([gain, hz]),
    },
    typeof seed === 'function' ? seed : () => seed,
  )
  const walk = (d, seconds, x = 0, running = true, step = 0, main = false) => {
    for (let i = 0; i < Math.round(seconds * 60); i++) {
      t += 1 / 60
      r.tick(t, 1 / 60, x, d > 32 ? 3.52 : 1.54, -d, step, main, running, 1)
    }
  }
  return { r, pose, heard, events, mix, walk, time: () => t }
}
test('Every Cantonese cue has five captions, a finite duration, and a packaged MP3', () => {
  const files = readdirSync('public/sound/tenants')
    .filter(n => n.endsWith('.mp3'))
    .sort()
  assert.deepEqual(
    files,
    Object.keys(takes)
      .map(n => n + '.mp3')
      .sort(),
  )
  for (const [id, c] of Object.entries(takes)) {
    assert.ok(c.duration > 0.5 && c.duration < 7, id)
    assert.equal(c.lines.length, 5)
    assert.ok(c.lines.every(s => s.trim().length))
    if (doorReplies.includes(id)) {
      assert.ok(!homes.some(h => h.lines.includes(id)), id)
    } else if (c.kind === 'court')
      assert.ok(
        windows.some(w => w[0] === id || w[2] === id),
        id,
      )
    else if (c.kind !== 'story')
      assert.ok(
        homes.some(h => h.lines.includes(id)),
        id,
      )
  }
  assert.equal(new Set(homes.map(h => h.p.join(':'))).size, homes.length)
  for (const home of homes) assert.ok(home.lines.length >= 3)
})
test('An occupied room loses treble with distance and obstruction; no crosstalk from remote rooms', () => {
  const p = [-1.13, 1.45, -7.804]
  const a = acousticPath(p, -0.39, 1.55, -7.7, 0),
    b = acousticPath(p, 0, 1.55, -4.29, 0)
  assert.ok(a.level > b.level && a.cutoff > b.cutoff)
  assert.equal(acousticPath(p, 0, 3.4, -35.77, 1).level, 0)
  assert.ok(
    acousticPath(tenement.entry, 0, 3.525, -35, 0).level <
      acousticPath(tenement.entry, 0, 3.525, -35, 1).level,
  )
})
test('The side lane has a continuous rear window and an occluded passage through the shop wall', () => {
  const window = [-3.573, 1.562, -20.523]
  const listen = z => acousticPath(window, -2.67, 1.51, z, 1)
  assert.ok(listen(-20.4).level > 0.99 && listen(-20.42).level > 0.99)
  assert.ok(acousticPath([-3.573, 1.592, -17.75], -0.4, 1.57, -17.82, 1).level < 0.33)
})
test('A shy household goes quiet at arm’s reach; captions disappear with it', () => {
  const f = fixture()
  f.walk(7.8, 2.48, -0.04)
  assert.equal(f.heard.length, 1)
  assert.deepEqual(f.heard[0].p, [-1.34, 1.48, -7.804])
  assert.ok(f.r.caption)
  f.walk(7.8, 0.3, -0.56)
  assert.equal(f.r.caption, undefined)
  assert.deepEqual(f.events.at(-1).id, 'hush')
  assert.equal(f.mix.at(-1)[0], 0)
  f.walk(7.8, 1.31, -0.56)
  assert.equal(f.heard.length, 1)
})
test('Waiting hears several households without immediate repetition or a loop', () => {
  const f = fixture(0.67)
  f.walk(24.047, 60)
  assert.ok(f.heard.length >= 4 && f.heard.length <= 10)
  assert.ok(new Set(f.heard.map(s => s.p[0])).size > 1)
  for (const [i, s] of f.heard.entries())
    if (i) {
      const last = f.heard[i - 1]
      assert.notEqual(s.id, last.id)
      const reply =
        {
          homework: 'finished',
          finished: 'testPaper',
          stopTiles: 'rentReply',
          rentReply: 'tomorrow',
          tomorrow: 'hush',
        }[last.id] === s.id
      if (reply) assert.deepEqual(s.p, last.p)
      assert.ok(s.t - last.t > takes[last.id].duration + (reply ? 0.29 : 1.9))
    }
})
test('Gate, radio, remembered pipe rhythm, lamp, seep and skipped tap persist separately', () => {
  const f = fixture(0.55)
  for (const t of [0.0, 0.413, 1.041]) f.r.touch('pipe', t, 6.3, 1)
  f.r.touch('tv', 1.3, 5, 1)
  f.r.touch('cord', 1.47, 15, 1)
  f.r.knock(2)
  f.walk(32.67, 5.41)
  assert.equal(f.r.passable, false)
  f.walk(32.67, 1.85)
  assert.equal(f.r.passable, true)
  f.walk(36.5, 3.58, 0, false)
  const echo = f.events.filter(e => e.id === 'pipe')
  assert.equal(echo.length, 3)
  assert.ok(Math.abs(echo[1].t - echo[0].t - 0.413) < 0.021)
  assert.ok(Math.abs(echo[2].t - echo[0].t - 1.041) < 0.021)
  f.walk(41.37, 12.5, 0, false)
  assert.ok(f.pose.wet > 0.8 && f.pose.red > 0.98)
  assert.deepEqual(
    f.heard.filter(h => h.plot).map(h => h.id),
    ['oldAsk', 'oldTwo', 'rain'],
  )
  const g = fixture(0.21)
  g.r.knock(0)
  g.walk(32.52, 5.1)
  g.walk(35.33, 1.37)
  assert.equal(g.heard.at(-1).id, 'oldSkip')
  assert.equal(g.pose.wet + g.pose.red, 0)
})
test('Footfall after stopping, bell answer, fan coast and the 22 steps to 207', () => {
  const f = fixture(0.87)
  f.r.knock(0)
  f.walk(32.63, 5)
  f.walk(39.52, 8, 0, false)
  f.walk(42, 1, 0, false, 4)
  assert.ok(f.events.some(e => e.id === 'step'))
  assert.equal(f.r.caption.id, 'tread')
  f.r.touch('bell', f.time(), 38.9, 1)
  f.walk(39.67, 2, 0, false, 4)
  assert.equal(f.events.filter(e => e.id === 'bell').length, 2)
  f.r.touch('fan', f.time(), 39.48, 1)
  f.walk(39.67, 6, 0, false, 4)
  const a = f.pose.rotation
  f.walk(39.67, 1, 0, false, 4)
  assert.ok(f.pose.rotation > a && f.pose.rotation - a < 0.016)
  f.r.knockLast(f.time())
  f.walk(46.65, 16, 0, false, 12)
  assert.equal(f.heard.at(-1).id, 'mimic')
  assert.equal(f.events.filter(e => e.id === 'wetStep').length, 22)
  f.r.knockLast(f.time())
  f.walk(46.65, 2, 0, false, 12)
  assert.equal(f.heard.filter(e => e.id === 'mimic').length, 1)
})
test('A knock at 207 during or before the answer from 204 cannot duplicate the reply', () => {
  for (const delay of [0.81, 2.1]) {
    const f = fixture(0.8)
    f.r.knock(0)
    f.walk(41.94, 9, 0, false)
    f.r.door(tenement.old, f.time())
    f.walk(44, delay, 0, false)
    f.r.knockLast(f.time())
    f.walk(46.68, 17, 0, false)
    assert.equal(f.heard.filter(e => e.id === 'oldWait').length, 1)
    assert.equal(f.events.filter(e => e.id === 'wetStep').length, 22)
    assert.equal(f.heard.filter(h => h.id === 'mimic').length, 1)
    assert.deepEqual(
      f.heard
        .filter(h => h.plot)
        .slice(-2)
        .map(h => h.id),
      ['mimic', 'invite'],
    )
  }
})
for (const rate of [20, 60, 120])
  test('Both ways through the gate at ' + rate + ' FPS', () => {
    const w = new Walker(new PerspectiveCamera(), { fov: 68, sway: true, sens: 100 }, layout.solids, {
      step() {},
    })
    const go = (key, t) => {
      w.held = new Set([key, 'ShiftLeft'])
      for (let i = 0; i < rate * t; i++) w.update(1 / rate, i / rate, 5)
    }
    w.reset(true)
    go('KeyW', 1)
    assert.equal(w.target().id, 'landing')
    w.upstairsOpen = true
    go('KeyW', 7)
    assert.equal(w.target().id, 'lastDoor')
    assert.ok(w.eye.position.y > 3.47)
    go('KeyS', 6.8)
    assert.ok(w.eye.position.z > -29.1)
    assert.ok(w.eye.position.y < 1.61)
  })

test('TV cannot force laughter, even in a room with a laugh in its repertoire', () => {
  const f = fixture(0)
  f.walk(7.8, 145, 0, true, 0, true)
  assert.ok(f.heard.length >= 5)
  assert.ok(f.heard.every(s => takes[s.id].kind !== 'laugh' && !doorReplies.includes(s.id)))
})
test('The bike and windows share a cooldown and never replay the same laugh consecutively', () => {
  const f = fixture(0)
  for (let i = 0; i < 16; i++) {
    f.r.touch('bell', f.time(), 38.99, 1)
    f.walk(37.4, 5)
  }
  assert.equal(f.events.filter(e => e.id === 'bell').length, 32)
  const laughter = f.heard.filter(s => takes[s.id].kind === 'laugh')
  assert.ok(laughter.length > 0)
  for (let i = 1; i < laughter.length; i++) {
    const prev = laughter[i - 1],
      next = laughter[i]
    assert.notEqual(prev.id, next.id)
    assert.ok(next.t - prev.t >= 60 + takes[prev.id].duration)
  }
})
test('A quiet neighbour can ignore knocks, and a volley cannot stack or restart a complaint', () => {
  const pos = [1.067, 1.448, -1.028]
  const quiet = fixture(0.39)
  quiet.r.door(pos, 0)
  quiet.walk(1.028, 3.4)
  assert.equal(quiet.heard.length, 0)
  const f = fixture(0.13)
  for (let i = 0; i < 12; i++) {
    f.r.door(pos, f.time())
    f.walk(1.028, 1.1)
  }
  const replies = () => f.heard.filter(s => doorReplies.includes(s.id))
  assert.equal(replies().length, 1)
  assert.ok(replies()[0].t > 0.6 && replies()[0].t < 1.8)
  assert.deepEqual(replies()[0].p, pos)
  assert.equal(replies()[0].plot, false)
  f.walk(1.028, 1.4)
  f.r.door(pos, f.time())
  f.walk(1.028, 2)
  assert.equal(replies().length, 2)
  assert.notEqual(replies()[0].id, replies()[1].id)
})
test('Male and female knock takes are reachable, grounded at the door, and cannot interrupt the gate', () => {
  const pos = [1.067, 1.448, -1.028]
  const heard = new Set()
  for (let i = 0; i < doorReplies.length; i++) {
    const choices = [0.21, (i + 0.5) / doorReplies.length, 0.49]
    const f = fixture(() => choices.shift() ?? 0.6)
    f.r.door(pos, 0)
    f.walk(1.028, 1.4)
    assert.equal(f.heard.length, 1)
    heard.add(f.heard[0].id)
    assert.ok(f.r.caption)
    f.walk(11.54, 0.06)
    assert.equal(f.r.caption, undefined)
  }
  assert.deepEqual([...heard], doorReplies)
  const g = fixture(0.2)
  g.r.door(pos, 0)
  g.r.knock(0.1)
  g.walk(32.5, 4.9)
  assert.equal(g.heard.length, 0)
  assert.ok(g.r.passable)
})

test('The view through the stairwell goes dark with the first relay, only from upstairs', () => {
  assert.equal(stairwellOutage(46.4, -1, 0), 0)
  assert.equal(stairwellOutage(46.4, 0.145, 0), 0.5)
  assert.equal(stairwellOutage(46.4, 0.29, 0), 1)
  assert.equal(stairwellOutage(33.6, 7.2, 0), 1)
  assert.equal(stairwellOutage(31.7, 7.2, 0), 0)
  assert.equal(stairwellOutage(12, 7.2, 0), 0)
  assert.equal(stairwellOutage(46.4, 9.3, 0.25), 0.75)
  assert.equal(stairwellOutage(46.4, 9.6, 1), 0)
})
test('All six hall circuits stay off through the whisper. Power returns before 204 opens', () => {
  for (const rate of [20, 60, 120]) {
    const p = landingPose(),
      clicks = [],
      spoken = []
    let t = 2
    const r = new Residents(p, {
      domestic(id, pos) {
        if (id === 'breaker') clicks.push([t, pos[2]])
      },
      neighbour(id) {
        spoken.push([t, id])
      },
      hush() {},
      acoustics() {},
    })
    r.start207(t)
    r.knockLast(t)
    let restoredAt,
      doorAt,
      darkFrames = 0
    for (let i = 0; i < rate * 21; i++) {
      t += 1 / rate
      r.tick(t, 1 / rate, 0, 3.52, -46.46, 0, false, false, 1)
      if (r.caption?.id === 'mimic') {
        assert.equal(p.restore, 0)
        darkFrames++
      }
      if (p.arrival > 0 && p.restore === 1) restoredAt ??= t
      if (p.door > 0.001) doorAt ??= t
    }
    assert.equal(clicks.length, 8)
    assert.deepEqual(
      clicks.slice(0, 6).map(c => c[1]),
      [-33.8, -36.91, -39.19, -41.24, -44.19, -46.52],
    )
    assert.ok(darkFrames > rate * 1.95)
    const whisper = spoken.find(c => c[1] === 'mimic')[0]
    assert.ok(clicks[5][0] < whisper && clicks[6][0] >= whisper + takes.mimic.duration)
    assert.ok(doorAt > restoredAt && r.flat.open)
    assert.equal(spoken.at(-1)[1], 'invite')
  }
})
test('Supper clues can be explored out of order without skipping the photo or replaying the ending', () => {
  const f = fixture(0.4),
    r = f.r,
    h = r.flat
  r.start207(0)
  r.knockLast(0)
  f.walk(46.46, 21, 0, false)
  assert.ok(h.open)
  f.walk(41.96, 2, 2.09, false)
  h.act('rice', f.time())
  h.act('flatTV', f.time())
  assert.equal(f.pose.tv, false)
  assert.equal(h.act('pail', f.time()), 'lookPhoto')
  assert.equal(h.act('backDoor', f.time()), 'lookPhoto')
  f.walk(42.92, 13, 6.58, false)
  h.readPhoto(f.time())
  h.readPhoto(f.time())
  f.walk(42.92, 10, 6.58, false)
  assert.equal(h.act('backDoor', f.time()), 'getWater')
  h.act('pail', f.time())
  assert.equal(f.pose.bucket, 'carried')
  h.act('backDoor', f.time())
  h.act('backDoor', f.time())
  f.walk(40.9, 14, 6.77, false)
  assert.equal(f.pose.bucket, 'placed')
  assert.equal(h.finished, true)
  assert.deepEqual(
    f.heard.map(v => v.id),
    ['oldWait', 'mimic', 'invite', 'comeSit', 'eat', 'friend', 'son', 'water', 'backWay', 'saveMeal'],
  )
  assert.equal(f.events.filter(e => e.id === 'knuckle').length, 3)
})

test('Idle households leave room for corridor sounds between conversations', () => {
  let seed = 17
  const f = fixture(() => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296))
  f.walk(37.5, 180)
  const chatter = f.heard.filter(s => !s.plot)
  assert.ok(chatter.length > 0 && chatter.length <= 21)
  for (let i = 1; i < chatter.length; i++) {
    const previous = chatter[i - 1]
    const current = chatter[i]
    if (previous.p !== current.p)
      assert.ok(current.t - previous.t >= takes[previous.id].duration + 7.5)
  }
})
