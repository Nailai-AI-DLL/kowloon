import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PerspectiveCamera } from 'three'
import { Walker } from '../src/walk.ts'
import { Residents } from '../src/residents.ts'
import { landingPose } from '../src/landing-render.ts'
import { axis, farDoor } from '../src/crossing.ts'
import { tailorItems } from '../src/tailor.ts'
import { machines, workProps } from '../src/machine-plan.ts'
import { takes } from '../src/takes.ts'

const { solids } = JSON.parse(readFileSync('public/scene/alley.json', 'utf8'))
const run = ['KeyW', 'ShiftLeft']
const tapeLines = ['kidPlane', 'careful', 'measureBoy', 'taller', 'heelsTape', 'whoKnocks', 'ignoreHim']

// Use the same initialization as ?start=door. Move by key presses only.
// Aim directly at authored interaction points, then let Walker test reach.
function visit(fps) {
  const dt = 1 / fps
  let t = 2
  const lines = [],
    effects = [],
    starts = []
  const sound = {
    neighbour(id, p, story) {
      lines.push({ id, p: [...p], story, t })
    },
    domestic(id, p) {
      effects.push({ id, p: [...p], t })
    },
    tailor(_x, speed) {
      speed.forEach((v, i) => {
        if (v > 0.01 && !starts.includes(i)) starts.push(i)
      })
    },
    hush() {},
    acoustics() {},
    step() {},
  }
  const pose = landingPose(),
    b = pose.bridge,
    sewing = pose.sewing
  const residents = new Residents(pose, sound, () => 0.43)
  const tailor = residents.tailor
  const walk = new Walker(new PerspectiveCamera(), { sway: false, sens: 100, fov: 68 }, solids, sound)
  walk.bridge = b
  walk.startDoor()
  residents.start204(t)
  residents.crossing.startDoor(t)
  const p = walk.eye.position
  const frame = () => {
    t += dt
    if (!b.done) walk.update(dt, t, -20)
    tailor.yaw = walk.yaw
    residents.tick(t, dt, p.x, p.y, p.z, walk.strides, false, false, 1)
    walk.upstairsOpen = residents.passable
    walk.homeOpen = residents.flat.open
    walk.bucketOnFloor = pose.bucket === 'floor'
  }
  const hold = (keys, seconds, until) => {
    walk.held = new Set(keys)
    for (let i = 0; i < Math.ceil(seconds * fps); i++) {
      frame()
      if (until?.()) return
    }
    if (until)
      assert.fail('Timed out at ' + p.toArray() + ' after ' + t.toFixed(3) + 's waiting for ' + until)
  }
  const wait = (until, seconds = 12) => hold([], seconds, until)
  const heard = id => lines.some(l => l.id === id)
  const hint = (mobile = false) => tailor.hint(t, p.x, p.y, mobile)
  const interact = (id, prompt = id) => {
    const spot = tailorItems.find(s => s.id === id)
    assert.ok(spot, id)
    walk.eye.lookAt(...spot.position)
    assert.equal(walk.target()?.id, id, 'Facing ' + id + ' at ' + p.toArray())
    assert.equal(tailor.prompt(id), prompt)
    return tailor.act(id, t)
  }
  const enter = () => {
    assert.equal(walk.target()?.id, 'farDoor')
    assert.equal(residents.crossing.prompt('farDoor'), 'knockWood')
    assert.equal(pose.bucket, 'carried')
    residents.crossing.act('farDoor', t)
    hold(run, 14, () => b.next)
    assert.ok(p.x < 24)
    assert.equal(b.done, false)
    assert.equal(b.fade, 0)
    wait(() => heard('bridgeMan'))
    assert.equal(residents.caption?.speaker, 'mingVoice')
    assert.ok(sewing.leaf > 0 && sewing.leaf < 0.18)
    hold(run, 16, () => heard('shutDoor'))
    assert.ok(p.x < 24, 'No slipping through the chain gap')
    assert.deepEqual(
      lines.filter(l => l.story).map(l => l.id),
      ['otherMing', 'bridgeMan', 'letPass', 'youDid', 'shutDoor'],
    )
    wait(() => sewing.leaf === 1)
    hold(run, 3, () => p.x > 25.43)
    wait(() => sewing.closed === 1)
    assert.equal(b.closed, true)
    assert.equal(hint(), 'findPan')
  }
  const place = () => {
    assert.equal(interact('setPail'), 'panClue')
    assert.equal(pose.bucket, 'basin')
    assert.equal(tailor.prompt('setPail'), undefined)
    wait(() => heard('putBack'))
    assert.equal(effects.filter(e => e.id === 'pailSet').length, 1)
  }
  const work = () => {
    hold(run, 3, () => p.x > 28.1)
    wait(() => sewing.spin[0] === Math.PI)
    assert.deepEqual(starts, [])
    assert.deepEqual(effects.find(e => e.id === 'pedal')?.p, machines[0].treadle)
    hold(run, 3, () => p.x > 29.4)
    assert.equal(interact('cloth1', 'partCloth'), undefined)
    wait(() => sewing.part[0] > 0.96)
    hold(run, 3, () => p.x > 33.25)
    hold(run, 1.1)
    assert.ok(p.x < 33.5, 'The shift has not ended yet')
    assert.equal(hint(), 'waitShift')
    assert.ok(sewing.part[1] > 0.94)
    wait(() => sewing.speed.every(v => v > 0.99))
    assert.deepEqual(starts, [3, 2, 1, 0])
    wait(() => heard('workDone'))
    wait(() => effects.some(e => e.id === 'snip'))
    assert.deepEqual(sewing.speed.slice(0, 3), [0, 0, 0])
    assert.ok(sewing.speed[3] > 0.65, 'The final handwheel coasts')
    wait(() => sewing.fan === 0)
    assert.equal(hint(), 'goLoft')
    assert.equal(effects.filter(e => e.id === 'pedal').length, 1)
  }
  const upstairs = () => {
    hold(run, 2.4)
    assert.ok(p.x > 35 && p.x < 36.52, 'Standing clearance ends before the beam, at ' + p.x)
    assert.equal(hint(), 'duckLow')
    assert.equal(hint(true), 'duckTouch')
    hold(['KeyW', 'KeyC'], 7, () => p.x > 39.67)
    assert.ok(effects.some(e => e.id === 'overhead'))
    hold(run, 2, () => p.x > 40.91)
    hold([], 0.65)
    assert.ok(Math.abs(p.y - 4.962) < 0.01)
    assert.equal(hint(), 'followTape')
  }
  return {
    walk,
    p,
    pose,
    b,
    sewing,
    lines,
    effects,
    hold,
    wait,
    heard,
    hint,
    interact,
    enter,
    place,
    work,
    upstairs,
    frame,
    tailor,
    residents,
  }
}

for (const [fps, crouched] of [
  [20, false],
  [60, true],
  [120, false],
]) {
  test('Wooden door to the new red mark at ' + fps + ' FPS, ' + (crouched ? 'crouching' : 'standing'), () => {
    const {
      walk,
      p,
      b,
      sewing,
      lines,
      effects,
      hold,
      wait,
      heard,
      hint,
      interact,
      enter,
      place,
      work,
      upstairs,
      tailor,
      frame,
    } = visit(fps)
    enter()
    place()
    work()
    upstairs()
    hold(run, 2, () => p.x > 42.82)
    assert.equal(interact('peekGap'), 'followTape')
    assert.equal(sewing.peek, 0)
    hold(['KeyS'], 2, () => p.x < 41.17)
    interact('playTape')
    wait(() => sewing.play)
    assert.equal(tailor.prompt('playTape'), undefined)
    wait(() => heard('kidPlane'))
    const before = structuredClone(sewing)
    walk.stop()
    assert.deepEqual(sewing, before)
    frame()
    assert.ok(sewing.reel > before.reel)
    assert.equal(lines.filter(l => l.id === 'kidPlane').length, 1)
    wait(() => !sewing.play, 48)
    assert.deepEqual(
      lines.filter(l => tapeLines.includes(l.id)).map(l => l.id),
      tapeLines,
    )
    const end = effects.find(e => e.id === 'recStop')
    assert.ok(end)
    wait(() => hint() === 'goSlit')
    // The tape's final knock pattern is answered from the wood in front of us.
    wait(() => effects.filter(e => e.id === 'knuckle' && e.p[0] > 40).length === 6, 1)
    const knocks = effects.filter(e => e.id === 'knuckle' && e.p[0] > 40)
    assert.equal(knocks.length, 6)
    for (let i = 0; i < 6; i++) {
      assert.equal(knocks[i].p[0], i < 3 ? 41.04 : 43.782)
      assert.ok(Math.abs(knocks[i].t - knocks[i - (i % 3)].t - [0, 0.35, 1.13][i % 3]) < 1 / fps + 1e-5)
    }
    assert.ok(knocks[2].t < end.t && end.t < knocks[3].t)
    hold(run, 2, () => p.x > 42.82)
    assert.equal(interact('readFrame'), 'heightClue')
    assert.equal(interact('peekGap'), 'recognise')
    assert.equal(tailor.prompt('peekGap'), undefined)
    const keys = crouched ? ['KeyC'] : []
    hold(keys, 20, () => sewing.ready)
    assert.equal(heard('naughty'), crouched)
    assert.ok(heard('heels') && heard('standUp'))
    assert.equal(sewing.ink, 1)
    assert.ok(Math.abs(sewing.markY - (p.y - 3.42 + 0.123)) < 0.01)
    assert.equal(hint(), 'markHint')
    interact(crouched ? 'peekGap' : 'readFrame', 'newMark')
    assert.equal(tailor.prompt('readFrame'), undefined)
    hold(keys, 26, () => b.supper)
    assert.equal(b.fade, 0)
    assert.equal(b.done, false)
    assert.deepEqual(
      lines.slice(-3).map(l => l.id),
      ['notMe', 'iKnow', 'finishRice'],
    )
    assert.equal(effects.filter(e => e.id === 'nailDrop').length, 1)
    assert.ok(effects.find(e => e.id === 'nailDrop').t > effects.find(e => e.id === 'nail').t)
    const stopped = p.clone()
    hold(run, 1)
    assert.ok(Math.abs(stopped.x - p.x) < 1e-6)
    assert.ok(Math.abs(p.z - axis) < 0.01)
  })
}

test('Entry locks behind the player, water gates the workroom and radio clicks are debounced', () => {
  const { p, enter, place, hold, wait, interact, effects, lines, heard, tailor } = visit(60)
  enter()
  hold(['KeyS', 'ShiftLeft'], 1.6)
  assert.ok(p.x > 24)
  hold(run, 2)
  assert.ok(p.x > 26.36 && p.x < 26.74)
  hold(['KeyS'], 1, () => p.x < 25.54)
  assert.equal(interact('readBill'), 'billClue')
  assert.equal(interact('checkMeter'), 'meterClue')
  place()
  hold(run, 3, () => p.x > 28.64)
  assert.equal(interact('sew1', 'seeSew'), 'sewA')
  assert.equal(interact('sew2', 'seeSew'), 'sewB')
  wait(() => heard('putBack'))
  hold([], takes.putBack.duration + 0.41)
  for (const id of ['chan1', 'chan2', 'chan3', 'chan4', 'chan1']) {
    const count = lines.length
    interact('tuneAM')
    interact('tuneAM')
    wait(() => lines.length > count)
    assert.equal(lines.at(-1).id, id)
    assert.deepEqual(lines.at(-1).p, workProps.radio)
    hold([], takes[id].duration + 0.4)
  }
  assert.equal(effects.filter(e => e.id === 'hiss' && e.p[0] === workProps.radio[0]).length, 5)
  assert.equal(tailor.prompt('setPail'), undefined)
  hold(run, 3, () => p.x > 31.35)
  assert.equal(interact('sew3', 'seeSew'), 'sewC')
  assert.equal(interact('sew4', 'seeSew'), 'sewD')
  assert.equal(interact('checkLedger'), 'ledgerClue')
  hold(run, 2, () => p.x > 32.76)
  assert.equal(interact('checkIron'), 'ironClue')
  assert.equal(interact('checkRate'), 'rateClue')
  assert.equal(interact('cloth2', 'partCloth'), undefined)
  assert.equal(effects.filter(e => e.id === 'slam' && e.p[0] === farDoor[0]).length, 1)
})

test('Optional loft clues, the second set of knocks, and stepping away during measurement', () => {
  const { p, b, sewing, enter, place, work, upstairs, hold, wait, interact, effects, lines, heard, tailor } =
    visit(60)
  enter()
  place()
  work()
  upstairs()
  assert.equal(interact('checkPortrait'), 'portraitClue')
  assert.equal(interact('lookCopy'), 'copyClue')
  assert.equal(interact('seePencil'), 'pencilClue')
  assert.equal(interact('seeShoes'), 'shoesClue')
  // Move closer to the back of the desk to reach the tin.
  hold(['KeyA'], 1, () => p.z < axis - 0.396)
  assert.equal(interact('checkTin'), 'tinClue')
  interact('playTape')
  wait(() => sewing.play)
  hold(['KeyD'], 1, () => p.z > axis - 0.011)
  hold(['KeyW'], 2, () => p.x > 42.13)
  assert.equal(interact('checkPlane'), 'planeClue')
  assert.equal(interact('seeDate'), 'dateClue')
  hold(['KeyW'], 1, () => p.x > 42.92)
  assert.equal(interact('seeClock'), 'clockClue')
  assert.equal(interact('peekGap'), undefined)
  assert.equal(sewing.peek, 0)
  wait(() => effects.some(e => e.id === 'recStop'), 44)
  assert.equal(interact('peekGap'), undefined)
  hold([], 2.7)
  assert.equal(interact('peekGap'), 'recognise')
  wait(() => heard('standUp'))
  hold(['KeyS'], 1, () => p.x < 42.1)
  wait(() => heard('holdStill'))
  hold([], 4)
  assert.equal(sewing.markY, 0)
  assert.equal(sewing.ready, false)
  assert.equal(tailor.prompt('peekGap'), undefined)
  hold(['KeyW'], 2, () => p.x > 42.81)
  wait(() => sewing.ready)
  assert.equal(lines.filter(l => l.id === 'holdStill').length, 1)
  assert.equal(effects.filter(e => e.id === 'pencil' && e.p[0] > 43).length, 1)
  assert.equal(b.done, false)
})
