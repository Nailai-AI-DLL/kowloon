import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PerspectiveCamera } from 'three'
import { Walker } from '../src/walk.ts'
import { Residents } from '../src/residents.ts'
import { landingPose } from '../src/landing-render.ts'
import { axis, bridgeItems, farDoor } from '../src/crossing.ts'
import { takes } from '../src/takes.ts'

const { solids } = JSON.parse(readFileSync('public/scene/alley.json', 'utf8'))

// Start at the same point as ?start=204. No writes to Walker coordinates,
// story flags or timers. Key input drives both collision and cue timing.
function kitchen(fps) {
  const dt = 1 / fps
  let t = 2
  const lines = [],
    sounds = []
  const sound = {
    neighbour: (id, p, story) => lines.push({ id, p, story, t }),
    domestic: (id, p) => sounds.push({ id, p, t }),
    acoustics() {},
    hush() {},
    step() {},
  }
  const pose = landingPose()
  const b = pose.bridge
  const homes = new Residents(pose, sound, () => 0.41)
  const walk = new Walker(new PerspectiveCamera(), { sway: false, sens: 100, fov: 68 }, solids, sound)
  walk.bridge = b
  walk.start204()
  homes.start204(t)
  const p = walk.eye.position
  const frame = () => {
    t += dt
    if (!b.done) walk.update(dt, t, -20)
    homes.tick(t, dt, p.x, p.y, p.z, walk.strides, false, false, 1)
    walk.upstairsOpen = homes.passable
    walk.homeOpen = homes.flat.open
    walk.bucketOnFloor = pose.bucket === 'floor'
  }
  const hold = (keys, seconds, until) => {
    walk.held = new Set(keys)
    for (let n = 0; n < Math.ceil(seconds * fps); n++) {
      frame()
      if (until?.()) return
    }
    if (until) assert.fail(`Timed out at ${p.toArray()} after ${t.toFixed(2)}s, waiting for ${until}`)
  }
  const wait = (until, seconds = 10) => hold([], seconds, until)
  const heard = id => lines.some(line => line.id === id)
  const use = (expected, prompt) => {
    const id = walk.target()?.id
    assert.equal(id, expected, `Looking from ${p.toArray()}`)
    const owner = id === 'backDoor' ? homes.flat : homes.crossing
    assert.equal(owner.prompt(id), prompt)
    return owner.act(id, t)
  }
  const open = () => {
    use('backDoor', 'leavePail')
    assert.equal(pose.bucket, 'placed')
    assert.equal(homes.flat.prompt('backDoor'), undefined)
    hold(['KeyW', 'ShiftLeft'], 1)
    assert.ok(p.x > 7.55 && p.x < 7.65)
    wait(() => heard('unlockMing'), 18)
    assert.deepEqual(
      lines.filter(l => l.story).map(l => l.id),
      ['backWay', 'saveMeal', 'unlockMing'],
    )
    hold(['KeyW'], takes.unlockMing.duration + 0.91)
    assert.equal(b.chain, 1)
    assert.equal(b.open, 0)
    assert.ok(p.x < 7.65)
    wait(() => b.open === 1)
    assert.equal(pose.bucket, 'carried')
    assert.equal(homes.flat.prompt('backDoor'), undefined)
  }
  const hint = () => homes.crossing.hint(t, p.x)
  return { pose, b, walk, homes, p, frame, hold, wait, heard, lines, sounds, use, open, hint }
}

const run = ['KeyW', 'ShiftLeft']
for (const fps of [20, 60, 120]) {
  for (const delayed of [false, true]) {
    test(`204 to the wooden door at ${fps} FPS, moving aside ${delayed ? 'after the second request' : 'immediately'}`, () => {
      const { b, walk, homes, p, hold, wait, heard, lines, sounds, use, open, hint } = kitchen(fps)
      open()
      hold(run, 4, () => p.x > 13.65)
      hold(run, 4, () => b.gust > 0.98)
      assert.ok(p.x > 14.1 && p.x < 14.74)
      assert.equal(b.footprints, 0)
      wait(() => heard('excuse'))
      assert.equal(b.footprints, 10)
      assert.equal(homes.caption?.speaker, 'stranger')
      wait(() => b.makeWay)
      assert.equal(b.sealed, false)
      if (delayed) {
        hold(run, 7, () => heard('closer'))
        assert.equal(b.footprints, 11)
        assert.ok(p.x < 14.74)
        assert.equal(b.sealed, false)
        assert.equal(hint(), 'stepAside')
      }
      hold(['KeyD'], 5, () => b.sealed)
      assert.ok(p.z - axis > 0.62 && p.z - axis < 1.4)
      assert.equal(b.hold, true)
      hold(['KeyA'], 0.28)
      assert.ok(p.z - axis > 0.56, 'The visitor needs the centre of the bridge')
      wait(() => !b.hold)
      hold(['KeyA'], 2, () => p.z - axis <= 0.02)
      hold(run, 5, () => p.x > 22.8)
      assert.equal(use('farDoor', 'knockWood'), 'listenHome')
      wait(() => b.footprints === 26)
      wait(() => heard('washUp'))
      assert.equal(b.open, 0)
      assert.equal(sounds.filter(e => e.id === 'slam').length, 1)
      assert.equal(heard('closer'), delayed)
      wait(() => hint() === 'lookMarks')
      walk.eye.lookAt(...bridgeItems.find(s => s.id === 'redMarks').position)
      assert.equal(use('redMarks', 'notches'), 'sameMarks')
      assert.equal(hint(), 'crossOver')
      hold([], 1)
      walk.eye.lookAt(...farDoor)
      assert.equal(use('farDoor', 'knockWood'), undefined)
      assert.equal(homes.crossing.prompt('farDoor'), undefined)
      wait(() => heard('otherMing'))
      assert.equal(homes.caption?.speaker, 'woodVoice')
      assert.equal(b.dark, 0)
      wait(() => b.dark === 1)
      assert.ok(b.seep < 0.1)
      wait(() => b.seep === 1)
      assert.equal(b.fade, 0)
      wait(() => b.next)
      assert.equal(b.fade, 0)
      assert.equal(b.done, false)
      assert.equal(homes.crossing.prompt('farDoor'), undefined)
      const story = lines.filter(l => l.story).map(l => l.id)
      assert.deepEqual(story, [
        'backWay',
        'saveMeal',
        'unlockMing',
        'excuse',
        ...(delayed ? ['closer'] : []),
        'grateful',
        'homeMing',
        'washUp',
        'otherMing',
      ])
      const knocks = sounds.filter(e => e.id === 'knuckle' && e.p[0] > 23)
      assert.equal(knocks.length, 7)
      // The last three knocks from the bridge scene now cue the next
      // exchange without showing a finale or needing another keypress.
      wait(() => heard('bridgeMan'))
      assert.equal(homes.caption?.speaker, 'mingVoice')
      assert.equal(b.done, false)
      assert.equal(b.fade, 0)
      for (const [i, offset] of [0, 0.35, 1.13].entries()) {
        const t = knocks[4 + i].t - knocks[4].t
        assert.ok(Math.abs(t - offset) <= 1 / fps + 1e-6)
      }
    })
  }
}

test('The open 204 door gives no shortcut through the bedroom wall or either side of the kitchen frame', () => {
  const { p, b, walk, hold, open } = kitchen(20)
  open()
  // Go back through the parlour and enter the bedroom through its own door.
  hold(['KeyS'], 2.3)
  hold(['KeyA'], 1.27)
  hold(run, 2)
  assert.ok(p.z < -42.6 && p.x > 6.7)
  for (const key of ['KeyA', 'KeyD']) {
    hold([key], 1)
    hold(run, 1)
    assert.ok(p.x < 7.64 && p.z < -42.3)
    walk.eye.lookAt(7.81, 3.31, axis)
    assert.notEqual(walk.target()?.id, 'backDoor')
  }
  hold(['KeyA'], 1, () => p.z < -42.89)
  hold(['KeyS'], 3, () => p.x < 4.2)
  hold(['KeyD'], 3, () => p.z >= axis - 0.04)
  hold(run, 3, () => p.x > 6.55)
  assert.ok(p.z > -41.2)
  for (const key of ['KeyA', 'KeyD']) {
    hold([key], 2)
    assert.ok(Math.abs(p.z - axis) > 0.35)
    hold(run, 1.5)
    assert.ok(p.x < 7.65)
    hold(['KeyS'], 1, () => p.x < 6.6)
  }
  hold(['KeyA'], 1, () => Math.abs(p.z - axis) < 0.04)
  hold(run, 2, () => p.x > 9.1)
  assert.equal(b.footprints, 0)
})

test('Solid landing corners, narrow rails, and the one right-hand passing place', () => {
  for (const dir of [-1, 1]) {
    const { p, b, hold, open } = kitchen(20)
    open()
    const side = dir < 0 ? 'KeyA' : 'KeyD'
    hold(run, 3, () => p.x > 9)
    hold([side], 1.5)
    hold(run, 1.5)
    assert.ok((p.z - axis) * dir > 1.2 && p.x < 9.96)
    hold([dir < 0 ? 'KeyD' : 'KeyA'], 2, () => Math.abs(p.z - axis) < 0.06)
    hold(run, 2, () => p.x > 11.9)
    hold([side], 1)
    assert.ok((p.z - axis) * dir > 0.3 && Math.abs(p.z - axis) < 0.37)
    hold(run, 1, () => p.x > 13.5)
    hold(['KeyA'], 1)
    assert.ok(p.z - axis > -0.37)
    hold(['KeyD'], 2)
    assert.ok(p.z - axis > 1.28 && p.z - axis < 1.41)
    assert.equal(b.sealed, false, 'The empty bay cannot trigger the passing scene on its own')
  }
})

test('Backtracking, pausing during the request and turning back after the visitor passes', () => {
  const { p, b, walk, hold, wait, open, lines, sounds, heard, frame } = kitchen(60)
  open()
  hold(['KeyW'], 4, () => p.x > 11.6)
  hold(['KeyS'], 5, () => p.x < 6.9)
  assert.equal(b.sealed, false)
  assert.equal(b.footprints, 0)
  hold(['KeyW'], 6, () => p.x > 13.7)
  wait(() => b.makeWay, 18)
  hold(['KeyD'], 0.17)
  const before = structuredClone(b)
  const stopped = p.clone()
  walk.stop()
  assert.equal(walk.held.size, 0)
  // The pause menu stops advancing gameplay time. The first resumed frame
  // must not inherit the strafe key, accept the request, or repeat its cue.
  assert.deepEqual(b, before)
  frame()
  assert.ok(stopped.distanceTo(p) < 1e-6)
  assert.equal(b.sealed, false)
  assert.equal(b.footprints, before.footprints)
  assert.equal(lines.filter(l => l.id === 'excuse').length, 1)
  hold(['KeyD'], 2, () => b.sealed)
  wait(() => !b.hold)
  hold(['KeyA'], 2, () => p.z - axis < 0.03)
  walk.yaw = Math.PI / 2
  hold(run, 3)
  assert.ok(p.x > 12.8 && p.x < 13.3)
  wait(() => heard('homeMing'))
  assert.equal(b.open, 0)
  assert.equal(sounds.filter(e => e.id === 'slam').length, 1)
  assert.equal(b.footprints, 26)
  const steps = sounds.filter(e => ['wetStep', 'timber'].includes(e.id) && e.p[1] === 2.015)
  assert.equal(steps.length, 26)
  for (let i = 1; i < steps.length; i++) {
    assert.ok(steps[i].p[0] < steps[i - 1].p[0])
    assert.ok((steps[i].p[2] - axis) * (steps[i - 1].p[2] - axis) < 0)
  }
  walk.yaw = -Math.PI / 2
  hold(run, 6)
  assert.ok(p.x > 23.4 && p.x < 23.8)
  assert.equal(walk.target()?.id, 'farDoor')
})
