import { BufferAttribute, BufferGeometry, Vector3 } from 'three'
import { at, mesh, print, type XYZ } from './geometry'
import { cutLengths } from '../../src/plan'
export const stock = [
  { kind: 'lean', width: 0.168, depth: 0.114, yaw: 0.29, price: 'price3' },
  { kind: 'rack', width: 0.259, depth: 0.086, yaw: -0.205, price: 'price1' },
  { kind: 'collar', width: 0.251, depth: 0.167, yaw: 0.39, price: 'price2' },
  { kind: 'belly', width: 0.202, depth: 0.095, yaw: -0.33, price: 'price0' },
] as const
type Cut = (typeof stock)[number]['kind'] | 'slice' | 'chop'
const { sin, cos, abs, PI } = Math
// Bottom to top. The top pinches immediately around the hook, not around the centre.
const profiles: Record<Cut, number[]> = {
  lean: [0.41, 0.82, 0.99, 0.88, 0.71, 0.65, 0.54, 0.35, 0.14],
  rack: [0.72, 0.86, 0.93, 1, 0.98, 0.96, 0.85, 0.76, 0.31],
  collar: [0.51, 0.94, 1, 0.96, 0.82, 0.9, 0.69, 0.38, 0.17],
  belly: [0.73, 0.91, 0.89, 0.92, 1, 0.93, 0.84, 0.7, 0.23],
  slice: [0.91, 0.98, 1, 0.99, 0.97, 0.96, 0.98, 0.97, 0.91],
  chop: [0.55, 0.88, 0.97, 0.99, 1, 0.97, 0.9, 0.74, 0.45],
}
function signed(x: number, k: number) {
  return Math.sign(x) * Math.pow(abs(x), k)
}
export function cutGeometry(kind: Cut, w: number, h: number, d: number, phase: number) {
  const flat = kind === 'slice' || kind === 'chop',
    rib = kind === 'rack',
    belly = kind === 'belly'
  const N = flat ? 16 : 24,
    L = flat ? 8 : rib ? 36 : 22
  const vertices: number[] = [],
    uv: number[] = [],
    index: number[] = []
  const shape = profiles[kind]
  for (let i = 0; i <= L; i++) {
    const v = i / L,
      q = v * 8,
      j = Math.min(7, Math.floor(q)),
      r = shape[j] + (shape[j + 1] - shape[j]) * (q - j)
    const bend = flat ? 0 : sin(v * PI) * (0.061 * sin(4 * v + phase) + 0.03)
    const shoulder = flat ? 1 : Math.min(1, (1 - v) * 11 + 0.25)
    for (let n = 0; n <= N; n++) {
      const a = (2 * PI * (n % N)) / N,
        expo = kind === 'slice' ? 0.22 : belly || rib ? 0.48 : 0.79
      const u = signed(sin(a), expo),
        z = signed(cos(a), expo)
      const edge = sin(v * 13 + phase + u * 2) * 0.041 + cos(v * 24 + a * 3 + phase) * 0.022
      const wave = sin(PI * 2 * (8 * v + 0.068 * u + 0.021 * sin(v * 9)))
      const x = u * 0.5 * r * (1 + edge) + bend
      const y =
        v -
        0.5 +
        (flat ? 0.012 : 0.024) * (u * sin(phase + v * 3) + 0.47 * sin(u * 5 + phase + v * 5)) * (1 - v)
      const thickness =
        (flat ? 0.97 : Math.sqrt(r) * shoulder) *
        (1 + 0.045 * sin(7 * u + phase + v * 6) + 0.033 * cos(a * 4 + v * 19) + (rib ? 0.125 * wave : 0))
      const depth = 0.5 * z * thickness + (flat ? 0 : (1 - v) * (0.27 * sin(v * 5 + phase) + 0.28 * u))
      vertices.push(w * x, h * y, d * depth)
      // Project the front face continuously across the centre seam, preserving fat bands.
      const across = 0.5 + 0.466 * u + 0.015 * sin(v * 8 + phase)
      if (rib || belly) uv.push(0.025 + 0.95 * v, across)
      else if (kind === 'slice')
        uv.push(0.5 + 0.42 * u + 0.035 * sin(phase), 0.066 + 0.865 * v + 0.027 * sin(phase + u * 5))
      else uv.push(0.5 + u * 0.39 + 0.08 * sin(phase), 0.085 + 0.83 * v + 0.044 * sin(phase + u * 3))
      const k = i * (N + 1) + n
      if (i < L && n < N) index.push(k, k + 1, k + N + 1, k + 1, k + N + 2, k + N + 1)
    }
  }
  // Separate cap vertices give the exposed cut edges a hard crease and planar UVs.
  for (const top of [false, true]) {
    const base = vertices.length / 3,
      src = top ? L * (N + 1) : 0
    for (let n = 0; n < N; n++) {
      const k = (src + n) * 3
      vertices.push(vertices[k], vertices[k + 1], vertices[k + 2])
      const a = (n * 2 * PI) / N
      uv.push(0.5 + 0.43 * sin(a), 0.5 + 0.41 * cos(a))
    }
    for (let n = 1; n < N - 1; n++)
      if (top) index.push(base, base + n, base + n + 1)
      else index.push(base, base + n + 1, base + n)
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(vertices), 3))
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2))
  g.setIndex(index)
  g.computeVertexNormals()
  const normal = g.getAttribute('normal')
  for (let i = 0; i <= L; i++) {
    const j = i * (N + 1),
      avg = new Vector3()
        .fromBufferAttribute(normal, j)
        .add(new Vector3().fromBufferAttribute(normal, j + N))
        .normalize()
    for (const k of [j, j + N]) normal.setXYZ(k, avg.x, avg.y, avg.z)
  }
  return g
}
function cut(kind: Cut, p: XYZ, rot: XYZ, w: number, h: number, d: number, phase: number) {
  const fat = kind === 'belly' || kind === 'slice'
  const m = {
    ...print('market', 0, [fat ? 0.509 : 0.011, kind === 'rack' ? 0.512 : 0.012, 0.477, 0.474]),
    shadow: true,
    spec: fat ? 0.69 : 0.59,
    color: kind === 'lean' ? 0xd7b6b0 : 0xffffff,
  }
  at(p, rot, () => mesh(m, cutGeometry(kind, w, h, d, phase), [0, 0, 0]))
}
export function hangCut(i: number) {
  const { kind, width, depth, yaw } = stock[i],
    h = cutLengths[i]
  cut(kind, [0, -0.114 - h / 2, 0.008], [0, yaw, 0], width, h, depth, 1.31 + i * 1.79)
}
export function displayCuts() {
  // Three staggered collar chops and two strips behind, leaving the scale clear.
  for (let i = 0; i < 3; i++)
    cut(
      'chop',
      [-0.181 + i * 0.041, 0.877 + i * 0.029, -15.796 - i * 0.071],
      [-PI / 2 + 0.19, 0.31 - i * 0.22, 0],
      0.271 - i * 0.01,
      0.174,
      0.065,
      2 + i * 2.2,
    )
  for (let i = 0; i < 2; i++)
    cut('slice', [-0.146, 0.894, -16.095 - i * 0.085], [0, 0.054, 0], 0.374, 0.099, 0.077, 2.4 + i)
  // Belly slices partly fanned apart on the block. Leave the worn front face exposed.
  for (let i = 0; i < 3; i++)
    cut(
      'slice',
      [0.495 + i * 0.017, 1.082, -16.082 + i * 0.069],
      [0.03, -0.21 + i * 0.094, 0],
      0.305 - i * 0.019,
      0.094 - i * 0.006,
      0.067,
      1.79 + i * 0.24,
    )
}
