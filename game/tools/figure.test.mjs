import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { puppet, cast, motions, hinge } from '../src/figure/actor.ts'
const v = (...args) => new T.Vector3(...args)
test('Two-bone solver maintains lengths near poles and at its reach limits', () => {
  for (const goal of [v(), v(0.4, 0, 0), v(0, 2, 0), v(0.2, 0.1, 0.1)]) {
    const joint = hinge(v(), goal, v(1, 0, 0), 0.31, 0.26)
    assert.ok(Math.abs(joint.length() - 0.31) < 1e-6)
    assert.ok(Math.abs(joint.distanceTo(goal) - 0.26) < 1e-6)
  }
})
for (const [index, { height }] of cast.entries()) {
  test('Articulated figure ' + height + ' cm stands on floor and keeps hold of its props', () => {
    const actor = puppet(new T.Scene(), new T.MeshBasicMaterial(), index)
    const { root, pose, bowl, gripPoint, scale } = actor
    pose('stand', 0)
    const box = new T.Box3().setFromObject(root, true)
    assert.ok(Math.abs(box.max.y - height / 100) < 0.012, String(box.max.y))
    assert.ok(Math.abs(box.min.y) < 0.002)
    for (const action of motions)
      for (const dining of [true, false]) {
        for (let j = 0; j <= 40; j++) {
          pose(action, j / 40, dining)
          root.updateMatrixWorld(true)
          root.traverse(o => assert.ok(o.matrixWorld.elements.every(Number.isFinite)))
          if (action !== 'serve' && action !== 'eat') continue
          if (action === 'serve' && dining) assert.ok(bowl.y * scale > 0.755)
          for (const side of [-1, 1]) {
            const palm = root.getObjectByName(side === 1 ? 'right hand' : 'left hand')
            const target =
              action === 'eat' && side === 1
                ? gripPoint.clone().add(v(0.047, -0.044, 0.044))
                : bowl.clone().add(v(side * 0.108, 0.021, 0.049))
            assert.ok(
              palm.position.distanceTo(target) < 0.006,
              action + ' ' + j + ' ' + palm.position.distanceTo(target),
            )
          }
        }
      }
  })
}

test('The foot travelling forward clears the floor while its partner bears weight', () => {
  const { pose, root } = puppet(new T.Scene(), new T.MeshBasicMaterial(), 0)
  for (const [u, foot, loaded] of [
    [0, 'right foot', 'left foot'],
    [0.5, 'left foot', 'right foot'],
  ]) {
    pose('walk', u)
    const swing = root.getObjectByName(foot).position
    const start = swing.z
    assert.ok(swing.y > root.getObjectByName(loaded).position.y + 0.075)
    pose('walk', u + 0.04)
    assert.ok(swing.z < start)
  }
})

test('Each half-oval is one mesh and supports the bowl at its base', () => {
  for (const index of cast.keys()) {
    const { pose, root, bowl } = puppet(new T.Scene(), new T.MeshBasicMaterial(), index)
    for (const motion of ['eat', 'serve']) {
      pose(motion, 0.5, true)
      for (const name of motion === 'eat' ? ['left hand'] : ['left hand', 'right hand']) {
        const hand = root.getObjectByName(name)
        assert.ok(hand.isMesh)
        assert.equal(hand.children.length, 0)
        hand.updateMatrix()
        const vertices = hand.geometry.attributes.position
        let top = -Infinity
        for (let i = 0; i < vertices.count; i++) {
          const p = v().fromBufferAttribute(vertices, i).applyMatrix4(hand.matrix).sub(bowl)
          // Contact patch under the 34 mm foot of the porcelain bowl.
          if (Math.hypot(p.x, p.z) <= 0.034) top = Math.max(top, p.y)
        }
        assert.ok(Math.abs(top) < 0.002, motion + ' ' + name + ' ' + top)
      }
    }
  }
})

test('Torso shapes remain distinct after accounting for height', () => {
  const shapes = cast.map((_, index) => {
    const { root } = puppet(new T.Scene(), new T.MeshBasicMaterial(), index)
    const torso = root.getObjectByName('torso')
    const pos = torso.geometry.attributes.position
    const chest = new T.Box3(),
      waist = new T.Box3()
    for (let i = 0; i < pos.count; i++) {
      const p = v().fromBufferAttribute(pos, i).multiply(torso.scale)
      if (p.y < 0.26) waist.expandByPoint(p)
      if (p.y > 0.29 && p.y < 0.4) chest.expandByPoint(p)
    }
    return { chest, waist }
  })
  const [adult, woman, elder, child] = shapes
  assert.ok(woman.chest.min.z < adult.chest.min.z - 0.02)
  assert.ok(woman.waist.max.x < woman.chest.max.x)
  for (const other of [adult, woman, child]) {
    assert.ok(elder.waist.max.x > other.waist.max.x)
    assert.ok(elder.waist.getSize(v()).z > other.waist.getSize(v()).z)
  }
})

test('Dinner shadows reproduce the same gaze and lean without a second idle animation', () => {
  const a = puppet(new T.Scene(), new T.MeshBasicMaterial(), 0)
  const b = puppet(new T.Scene(), new T.MeshBasicMaterial(), 0)
  const shoulder = actor => actor.root.getObjectByName('torso').localToWorld(v(0, 0.44, 0))
  a.pose('sit', 0, true, { look: { yaw: 0, pitch: 0 } })
  const still = shoulder(a)
  for (const yaw of [-1.3, 1.3]) {
    const look = { yaw, pitch: -0.6 }
    a.pose('sit', 0, true, { look })
    b.pose('sit', 0, true, { look })
    assert.ok(shoulder(a).distanceTo(shoulder(b)) < 1e-7)
    assert.ok((still.x - shoulder(a).x) * yaw > 0.1)
  }
})

test('The mirrored child bends without leaving the floor', () => {
  const child = puppet(new T.Scene(), new T.MeshBasicMaterial(), 3)
  let height = Infinity
  for (const duck of [0, 0.34, 0.54]) {
    child.pose('stand', 0, false, { duck })
    const bounds = new T.Box3().setFromObject(child.root, true)
    assert.ok(Math.abs(bounds.min.y) < 0.002)
    assert.ok(bounds.max.y < height - 0.025)
    height = bounds.max.y
  }
})

test('The window replay holds the bowl and chopsticks through the last knock and rise', () => {
  const man = puppet(new T.Scene(), new T.MeshBasicMaterial(), 0)
  const poses = []
  for (const yaw of [-1.45, 0, 1.45])
    for (const pitch of [-0.87, 0, 0.78])
      for (const bite of [0, 0.5, 1]) poses.push({ look: { yaw, pitch }, bite })
  for (let i = 0; i <= 20; i++)
    poses.push({ turn: -2.18 * Math.min(i / 10, 1), rise: Math.max(0, i / 10 - 1) })
  for (const cue of poses) {
    man.pose('eat', 0, true, cue)
    const held = (name, p) => assert.ok(man.root.getObjectByName(name).position.distanceTo(p) < 0.001)
    held('left hand', man.bowl.clone().add(v(-0.108, 0.021, 0.049)))
    held('right hand', man.gripPoint.clone().add(v(0.047, -0.044, 0.044)))
    assert.ok(man.bowl.y > 0.755)
    for (const foot of ['left foot', 'right foot'])
      assert.ok(Math.abs(man.root.getObjectByName(foot).position.y - 0.083) < 0.001)
  }
  assert.ok(new T.Box3().setFromObject(man.root, true).max.y > 1.67)
})
