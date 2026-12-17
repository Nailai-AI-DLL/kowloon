/**
 * Authored in metres. +Y is up. Street at Z=0, looking towards -Z.
 * All fixtures are built in their own right-handed local coordinates, then
 * flattened into material batches. This file does not run in the browser.
 */
import {
  Vector3 as V,
  Matrix4,
  Euler,
  Quaternion,
  TubeGeometry,
  CylinderGeometry,
  SphereGeometry,
  TorusGeometry,
  CatmullRomCurve3,
  BufferGeometry,
  Color,
} from 'three'

export type XYZ = [number, number, number]
export const pi = Math.PI
export const sides = [-1, 1] as const
export const v = (p: XYZ) => new V(...p)
let seed = 1689
// Decorative work must not shift the deterministic layout of later chapters.
export function detail(seedValue: number, fn: () => void) {
  const old = seed
  seed = seedValue
  try {
    fn()
  } finally {
    seed = old
  }
}
let lane = false
export function streetPass(fn: () => void) {
  lane = true
  try {
    fn()
  } finally {
    lane = false
  }
}
export function rand(a = 0, b = 1) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return a + ((b - a) * seed) / 4294967296
}
export const pick = <T>(items: T[]) => items[Math.floor(rand(0, items.length))]
export type Finish = {
  tex: string
  color: number
  scale?: number
  glow?: number
  uv?: [number, number, number, number]
  shadow?: boolean
  flat?: boolean
  spec?: number
  density?: number
}
export const mat = (tex: string, color = 0xffffff, scale = 1, spec = 0.24): Finish => ({
  tex,
  color,
  scale,
  spec,
})
export const plain = (color: number, spec = 0.18): Finish => mat('plain', color, 1, spec)
export const lit = (color: number, glow = 3): Finish => ({ ...plain(color, 0), glow, shadow: false })
export const print = (tex: string, glow = 0, uv: XYZW = [0, 0, 1, 1]): Finish => ({
  tex,
  color: 0xffffff,
  glow,
  uv,
  spec: 0.04,
  shadow: false,
})
type XYZW = [number, number, number, number]
export type Point = { p: V; n: V; u: number; t: number; m: Finish; lightU: number; lightV: number }
export type Chart = { a: V; b: V; c: V; w: number; h: number; pts: Point[]; x: number; y: number }
export type Light = { pos: XYZ; color: XYZ; extent: XYZ; radius: number; circuit?: number }
export type Batch = { verts: Point[]; inds: number[]; tex: string; zone: number; motion?: string }
export const charts: Chart[] = [],
  batches = new Map<string, Batch>(),
  lights: Light[] = []
export const solids: number[][] = []
let motion: string | undefined
let section: number | undefined
export function moving(name: string, build: () => void) {
  const previous = motion
  motion = name
  build()
  motion = previous
}
export function area(zone: number, build: () => void) {
  const previous = section
  section = zone
  build()
  section = previous
}
let frame = new Matrix4()
export function at(pos: XYZ, rot: number | XYZ, build: () => void) {
  const parent = frame
  const q = new Quaternion().setFromEuler(
    new Euler(...(typeof rot === 'number' ? ([0, rot, 0] as XYZ) : rot), 'YXZ'),
  )
  frame = frame.clone().multiply(new Matrix4().makeRotationFromQuaternion(q).setPosition(...pos))
  build()
  frame = parent
}
export function wall(side: number, depth: number, offset: number, build: () => void) {
  at([side * offset, 0, -depth], (-side * pi) / 2, build)
}
export const world = (p: XYZ) => v(p).applyMatrix4(frame).toArray()
export function light(
  p: XYZ,
  color: number,
  power: number,
  extent: XYZ = [0.08, 0.08, 0.08],
  radius = 5,
  circuit?: number,
) {
  const rgb = new Color(color).multiplyScalar(power)
  const e = v(extent)
    .applyMatrix4(frame)
    .sub(v(world([0, 0, 0])))
  lights.push({
    pos: world(p),
    color: [rgb.r, rgb.g, rgb.b],
    extent: [Math.abs(e.x), Math.abs(e.y), Math.abs(e.z)],
    radius,
    circuit,
  })
}
// Axis-aligned footprints for interaction-height obstacles.
export function solid(p: XYZ, w: number, d: number) {
  const [x, , z] = world(p),
    [x1, , z1] = world([p[0] + w / 2, p[1], p[2] + d / 2])
  solids.push(
    [x - Math.abs(x1 - x), z - Math.abs(z1 - z), x + Math.abs(x1 - x), z + Math.abs(z1 - z)].map(
      t => +t.toFixed(4),
    ),
  )
}
function batch(m: Finish, p: V) {
  const zone =
    section ?? (p.y > 6 ? 4 : p.z > 0.1 ? 0 : p.z > -8.5 ? 1 : p.z > -13.05 ? 2 : p.z > -22 ? 5 : 3)
  const key = m.tex + '_' + zone + '_' + (motion ?? '')
  if (!batches.has(key)) batches.set(key, { tex: m.tex, zone, motion, verts: [], inds: [] })
  return batches.get(key)!
}
function point(p: V, n: V, u: number, t: number, m: Finish): Point {
  if (m.uv) {
    const [x, y, w, h] = m.uv
    u = x + w * u
    t = 1 - y - h + h * t
  }
  return { p, n, u, t, m, lightU: 0, lightV: 0 }
}
/** Quad with edges r and u from its bottom-left corner. */
function quad(c: V, r: V, u: V, m: Finish) {
  const width = r.length(),
    height = u.length()
  const n = new V().crossVectors(r, u).normalize()
  const a = c.clone().addScaledVector(r, -0.5).addScaledVector(u, -0.5)
  const qu = m.uv ? 0 : rand(),
    qv = m.uv ? 0 : rand()
  const su = m.uv ? 1 : width / (m.scale || 1),
    sv = m.uv ? 1 : height / (m.scale || 1)
  const vertices = [
    point(a, n, qu, qv, m),
    point(a.clone().add(r), n, qu + su, qv, m),
    point(a.clone().add(r).add(u), n, qu + su, qv + sv, m),
    point(a.clone().add(u), n, qu, qv + sv, m),
  ]
  const b = batch(m, c),
    i = b.verts.length
  b.verts.push(...vertices)
  b.inds.push(i, i + 1, i + 2, i, i + 2, i + 3)
  if (
    !m.flat &&
    (m.glow ?? 0) < 1 &&
    width * height > 0.024 &&
    Math.min(width, height) > 0.065 &&
    c.y < 7 &&
    c.z < 4
  ) {
    const density =
      m.density ?? (c.x > 24 ? 35 : c.z < -33.5 ? 44 : c.y > 3.4 || Math.abs(c.x) > 2.6 ? 18 : 44)
    charts.push({
      a,
      b: r,
      c: u,
      w: Math.min(768, Math.ceil(width * density) + 1),
      h: Math.min(768, Math.ceil(height * density) + 1),
      pts: vertices,
      x: 0,
      y: 0,
    })
  }
}
export function panel(m: Finish, p: XYZ, w: number, h: number) {
  const c = v(p).applyMatrix4(frame)
  quad(
    c,
    new V(w, 0, 0).transformDirection(frame).multiplyScalar(w),
    new V(0, h, 0).transformDirection(frame).multiplyScalar(h),
    m,
  )
}
export function box(m: Finish, p: XYZ, w: number, h: number, d: number, block = false) {
  if (block) solid(p, w, d)
  const c = v(p).applyMatrix4(frame)
  const x = new V(),
    y = new V(),
    z = new V()
  frame.extractBasis(x, y, z)
  x.multiplyScalar(w)
  y.multiplyScalar(h)
  z.multiplyScalar(d)
  for (const s of sides) {
    quad(c.clone().addScaledVector(z, s * 0.5), x.clone().multiplyScalar(s), y, m)
    quad(c.clone().addScaledVector(x, s * 0.5), z.clone().multiplyScalar(-s), y, m)
    quad(c.clone().addScaledVector(y, s * 0.5), x, z.clone().multiplyScalar(-s), m)
  }
}
export function mesh(m: Finish, g: BufferGeometry, pos: XYZ, rotation?: Quaternion, uvSize = [1, 1]) {
  const transform = frame
    .clone()
    .multiply(new Matrix4().makeRotationFromQuaternion(rotation ?? new Quaternion()).setPosition(...pos))
  const p = g.getAttribute('position'),
    n = g.getAttribute('normal'),
    uv = g.getAttribute('uv')
  const b = batch(m, v(pos).applyMatrix4(frame)),
    base = b.verts.length
  const du = m.uv ? 0 : rand(),
    dv = m.uv ? 0 : rand()
  for (let i = 0; i < p.count; i++) {
    const worldPos = new V().fromBufferAttribute(p, i).applyMatrix4(transform)
    const normal = new V().fromBufferAttribute(n, i).transformDirection(transform)
    const u = m.uv ? uv.getX(i) : du + (uv.getX(i) * uvSize[0]) / (m.scale || 1)
    const t = m.uv ? uv.getY(i) : dv + (uv.getY(i) * uvSize[1]) / (m.scale || 1)
    b.verts.push(point(worldPos, normal, u, t, m))
  }
  if (g.index) for (const i of g.index.array) b.inds.push(i + base)
  else for (let i = 0; i < p.count; i++) b.inds.push(base + i)
  g.dispose()
}
export function rod(
  m: Finish,
  a: XYZ,
  b: XYZ,
  r: number,
  r2 = r,
  N = r < 0.012 ? 6 : r < 0.05 ? 10 : 16,
  caps = true,
) {
  const diff = v(b).sub(v(a))
  const len = diff.length()
  const q = new Quaternion().setFromUnitVectors(new V(0, 1, 0), diff.normalize())
  const g = new CylinderGeometry(
    r2,
    r,
    len,
    lane && r <= 0.05 ? Math.min(N, r < 0.011 ? 5 : 8) : N,
    Math.min(18, Math.ceil(len / (lane ? (r < 0.02 ? 0.94 : 0.54) : r < 0.02 ? 0.64 : 0.36))),
    !caps,
  )
  mesh(m, g, v(a).lerp(v(b), 0.5).toArray(), q, [2 * pi * r, len])
}
export function wire(m: Finish, line: XYZ[], r: number, count = (line.length - 1) * 5, sides = 6) {
  const path = new CatmullRomCurve3(line.map(v))
  const geo = new TubeGeometry(
    path,
    lane ? Math.max(line.length - 1, Math.ceil(count * 0.71)) : count,
    r,
    lane && r < 0.018 ? Math.min(5, sides) : sides,
  )
  // Put the long texture axis along the run of the wire.
  mesh(m, geo, [0, 0, 0], undefined, [path.getLength(), 2 * pi * r])
}
export function loop(m: Finish, p: XYZ, r: number, tube: number, n = 16) {
  mesh(m, new TorusGeometry(r, tube, 6, n), p, undefined, [2 * pi * r, 2 * pi * tube])
}
export function oval(m: Finish, p: XYZ, w: number, h = w, d = w, n = 12) {
  mesh(m, new SphereGeometry(0.5, n, Math.ceil(n * 0.66)).scale(w, h, d), p, undefined, [
    pi * w,
    (pi * h) / 2,
  ])
}
export function ribbon(m: Finish, a: XYZ, b: XYZ, w: number, d: number) {
  const diff = v(b).sub(v(a)),
    len = diff.length()
  const q = new Quaternion().setFromUnitVectors(new V(0, 1, 0), diff.normalize())
  const parent = frame
  frame = frame
    .clone()
    .multiply(new Matrix4().makeRotationFromQuaternion(q).setPosition(v(a).lerp(v(b), 0.5)))
  box(m, [0, 0, 0], w, len, d)
  frame = parent
}
