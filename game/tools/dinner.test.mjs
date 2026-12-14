import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PerspectiveCamera } from 'three'
import { Walker } from '../src/walk.ts'
import { Residents } from '../src/residents.ts'
import { landingPose } from '../src/landing-render.ts'
import { axis } from '../src/crossing.ts'
import { threshold } from '../src/dinner.ts'

for (const fps of [20, 60])
  test('04A from the nail to the third knock at ' + fps + ' fps', () => {
    const pose = landingPose(),
      b = pose.bridge,
      m = pose.meal,
      heard = [],
      effects = []
    const sound = {
      neighbour: id => heard.push(id),
      domestic: id => effects.push(id),
      step() {},
      hush() {},
      acoustics() {},
    }
    const home = new Residents(pose, sound),
      d = home.dinner
    const w = new Walker(new PerspectiveCamera(), { sway: false, fov: 68 }, [], sound)
    w.meal = m
    w.bridge = b
    w.startDinner()
    let t = 123
    home.start204(t)
    home.crossing.startDoor(t)
    Object.assign(b, { supper: true, next: true, closed: true })
    const p = w.eye.position,
      x = () => p.z - axis,
      z = () => threshold - p.x
    const face = a => (w.yaw = a - Math.PI / 2)
    function step() {
      t += 1 / fps
      w.update(1 / fps, t, -20)
      home.tailor.yaw = w.yaw
      home.pitch = w.pitch
      home.tick(t, 1 / fps, p.x, p.y, p.z, w.strides, false, false, 1)
    }
    function wait(fn, max = 20) {
      for (let i = 0; i < max * fps; i++) {
        step()
        if (fn()) return
      }
      assert.fail([d.phase, d.prompt, d.hint, x(), z(), fn.toString()].join(' '))
    }
    function act(id) {
      wait(() => d.prompt === id)
      d.act(t)
    }
    function move(yaw, until) {
      face(yaw)
      w.held.add('KeyW')
      wait(until, 6)
      w.held.clear()
    }
    function pass(sec) {
      const limit = t + sec
      wait(() => t >= limit, sec + 1)
    }
    w.held.add('KeyW')
    pass(5)
    assert.ok(z() > 0.2)
    wait(() => z() < -0.98)
    w.held.clear()
    act('takeSeat')
    wait(() => m.ask)
    if (fps === 60) w.held.add('KeyA')
    else w.movingX = -1
    wait(() => m.guest === 1)
    w.held.clear()
    w.movingX = 0
    face(0.68)
    pass(0.21)
    assert.ok(Math.abs(m.other.yaw) < 0.01)
    pass(0.43)
    assert.ok(Math.abs(m.other.yaw - 0.68) < 0.001)
    pass(0.71)
    face(0)
    w.pitch = -0.14
    pass(1)
    wait(() => m.eating > 1)
    assert.ok(m.guest === 1)
    act('leanDown')
    pass(2)
    assert.ok(p.y < 4 && m.rice === 0)
    act('takeBowl')
    pass(1)
    assert.ok(m.carrying)
    move(-Math.PI / 2, () => x() > 4.33)
    move(-Math.PI, () => z() > 3.61)
    assert.ok(p.y > 4.94, 'The rear alley stays on the loft floor')
    move(Math.PI / 2, () => x() < 3.56)
    move(Math.PI, () => z() > 4.73)
    face(-Math.PI / 2)
    act('placeBowl')
    act('tryTap')
    wait(() => m.pail)
    face(Math.PI / 2)
    act('getWater')
    face(-Math.PI / 2)
    assert.ok(p.y > 4.94, 'The old low beam must not affect the mirror')
    act('cleanGlass')
    wait(() => m.child === 1)
    w.duck = true
    pass(0.62)
    assert.ok(m.childY < 0.74)
    w.duck = false
    wait(() => d.phase === 'window')
    move(Math.PI / 2, () => x() < 3.16)
    move(0, () => z() < 4.15)
    act('slideGlass')
    wait(() => m.sash === 1)
    face(Math.PI)
    pass(3)
    assert.ok(m.final < 2)
    face(0)
    wait(() => m.replay.yaw > 0.6)
    wait(() => b.done, 35)
    assert.equal(effects.filter(id => id === 'knuckle').length, 3)
    assert.deepEqual(
      heard.filter(id => !['anotherBowl', 'dryClothes'].includes(id)),
      [
        'openUp',
        'coldRice',
        'sitHere',
        'forgot',
        'oneMore',
        'excuse',
        'moveIn',
        'grateful',
        'pickUp',
        'brother',
        'letHim',
        'followed',
        'scold',
        'washBowl',
        'noWater',
        'yourPail',
        'seeMe',
        'mySeat',
        'goAnswer',
        'yesMum',
        'oldWait',
      ],
    )
    assert.equal(d.hint, 'endFit')
  })
