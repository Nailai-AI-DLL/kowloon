import { BufferAttribute, BufferGeometry, LatheGeometry, Vector2 } from 'three'
import {
  area,
  at,
  box,
  light,
  lit,
  loop,
  mat,
  mesh,
  moving,
  oval,
  panel,
  pi,
  pick,
  plain,
  print,
  rand,
  ribbon,
  rod,
  sides,
  solid,
  wall,
  wire,
  type Finish,
  type XYZ,
} from './geometry'
import {
  acUnit,
  black,
  brass,
  bucket,
  bulb,
  cabinet,
  carton,
  concrete,
  copper,
  crate,
  downpipe,
  drain,
  fusebox,
  grey,
  iron,
  mould,
  paint,
  paper,
  rim,
  rubber,
  scarlet,
  shrine,
  sign,
  steel,
  stool,
  strip,
  verdigris,
} from './fixtures'
import { gate, windowGrille } from './fronts'
import { wingNames } from './market-labels'
import { aisleBounds, curtainWidth, innerStart, innerEnd, wing, rack, railY, railZ } from '../../src/plan'
type Label = keyof typeof wingNames
const tile = { ...mat('ceramic', 0xe0e0d4, 1.49, 0.78), density: 52 }
const polished = mat('metal', 0xd5d7c7, 0.49, 0.95)
const darkwood = mat('wood', 0x9a724f, 0.55, 0.32)
const red = plain(0xb4210d, 0.48)
const ivory = plain(0xccc1a3, 0.45)
function label(name: Label, p: XYZ, w: number, h: number, glow = 0) {
  panel(print('wing', glow, [...wingNames[name]]), p, w, h)
}
function plaque(name: Label, p: XYZ, w: number, h: number, glow = 0, depth = 0.043) {
  at(p, 0, () => {
    box(iron, [0, 0, 0], w + 0.021, h + 0.021, depth)
    label(name, [0, 0, depth * 0.5 + 0.002], w, h, glow)
    for (const s of sides)
      for (const f of sides)
        oval(rim, [s * (w * 0.5 - 0.018), f * (h * 0.5 - 0.019), 0.5 * depth + 0.005], 0.015, 0.014, 0.011, 6)
  })
}
function turned(m: Finish, p: XYZ, profile: number[][], segments = 32) {
  const g = new LatheGeometry(
    profile.map(([r, y]) => new Vector2(r, y)),
    segments,
  )
  mesh(m, g, p, undefined, [profile[0][0] * pi * 2, 0.41])
}
function drainCover(x: number, z: number, n: number) {
  const len = n * 0.044
  box(black, [x, 0.003, z], 0.208, 0.006, len)
  for (let i = 0; i < n; i++) box(steel, [x, 0.008, z - len / 2 + 0.022 + i * 0.044], 0.215, 0.009, 0.017)
  for (const s of sides) box(iron, [x + s * 0.108, 0.009, z], 0.023, 0.011, len + 0.028)
}
function walls() {
  const [L, R] = aisleBounds
  box(mould, [(L + R) / 2, 3.435, -17.545], R - L + 0.4, 0.31, 9.12)
  box(mould, [L - 0.116, 1.62, -17.546], 0.232, 3.52, 9.04, true)
  box(mould, [R + 0.116, 1.62, -17.546], 0.232, 3.52, 9.04, true)
  for (const [x0, x1] of [
    [L, -0.922],
    [1.133, R],
  ]) {
    box(concrete, [(x0 + x1) / 2, 1.62, -innerStart + 0.115], x1 - x0, 3.51, 0.23, true)
    box(mould, [(x0 + x1) / 2, 1.62, -innerEnd - 0.115], x1 - x0, 3.51, 0.23, true)
    box(paint, [(x0 + x1) / 2, 0.535, -innerEnd + 0.011], x1 - x0, 1.07, 0.022)
    box(paint, [(x0 + x1) / 2, 0.535, -innerStart - 0.011], x1 - x0, 1.07, 0.022)
  }
  // A second lane passes behind the tiled stall. Both paths lead back to the well.
  box(mould, [-1.146, 1.63, -17.747], 0.212, 3.41, 4.162, true)
  box(tile, [-1.036, 1.2, -17.928], 0.038, 2.476, 3.848)
  box(tile, [2.926, 1.31, -17.77], 0.104, 2.62, 4.025, true)
  for (const x of [-1.125, 2.913]) {
    box(mould, [x, 1.6, -15.796], 0.252, 3.3, 0.329, true)
    box(tile, [x, 1.005, -15.613], 0.264, 2.033, 0.04)
    box(iron, [x, 1.024, -15.576], 0.269, 0.029, 0.056)
  }
  box(concrete, [0.882, 2.861, -15.88], 4.281, 1.229, 0.3)
  box(iron, [0.89, 2.272, -15.603], 4.164, 0.067, 0.334)
  for (let j = 0; j < 3; j++) box(steel, [0.91, 2.251 - j * 0.041, -15.849], 3.86, 0.027, 0.038)
  plaque('wing', [0.9, 2.537, -15.491], 3.884, 0.472, 0.16, 0.106)
  plaque('column', [-1.123, 1.391, -15.549], 0.252, 0.928, 0.08)
  plaque('column', [2.909, 1.411, -15.549], 0.252, 0.928, 0.08)
  for (const [x0, x1] of [
    [-1.137, wing.curtain[0] - curtainWidth / 2],
    [wing.curtain[0] + curtainWidth / 2, 2.952],
  ]) {
    const mid = (x0 + x1) * 0.5
    box(tile, [mid, 1.539, -18.375], x1 - x0, 3.205, 0.132, true)
    box(iron, [mid, 0.174, -18.283], x1 - x0, 0.026, 0.043)
    box(iron, [mid, 1.583, -18.283], x1 - x0, 0.026, 0.043)
  }
  box(steel, [wing.curtain[0], 2.246, -18.321], 1.454, 0.106, 0.154)
  box(concrete, [wing.curtain[0], 2.874, -18.418], 1.38, 1.171, 0.23)
  plaque('work', [wing.curtain[0], 2.431, -18.26], 0.684, 0.188, 0.07)
  for (const s of sides)
    box(iron, [wing.curtain[0] + s * curtainWidth * 0.5, 1.114, -18.33], 0.065, 2.224, 0.154, true)
  // Inner partition hides the exit until you have passed through the strips.
  box(paint, [0.27, 1.682, -19.823], 2.876, 3.526, 0.158, true)
  box(mould, [2.82, 1.682, -19.823], 0.312, 3.526, 0.158, true)
  box(mould, [2.068, 2.688, -19.823], 1.485, 1.053, 0.197)
  for (const x of [1.713, 2.643]) box(steel, [x, 1.101, -19.847], 0.062, 2.21, 0.212, true)
  at([0.717, 0, -19.911], pi, () => {
    sign('warning', [-0.382, 1.32, 0.009], 0.312, 0.429)
    paper(7, [0.605, 1.425, 0.014], 0.348, 0.502, 0.038)
    downpipe(0.259, 0.081, 0.057, steel, 3.4)
    windowGrille([1.17, 1.841, 0.032], 0.986, 0.819, 3)
    cabinet('forbid', [-0.39, 0.869, 0.043], 0.721, 0.203, 0.023)
  })
  for (let j = 0; j < 4; j++) {
    const y = 2.749 + 0.079 * (j % 2),
      d = 13.796 + j * 0.261
    rod(j % 2 ? steel : iron, [L, y, -d], [R, y, -d], 0.029 + 0.02 * (j % 2))
    for (const s of sides)
      rod(copper, [s * 1.24 - 0.042, y, -d], [s * 1.24 + 0.042, y, -d], 0.044 + 0.02 * (j % 2))
  }
  for (const x of [-3.328, -3.126, -2.916, -2.766, -2.589, 2.696, 2.791, 2.827, 2.629, 1.71]) {
    const y = rand(2.861, 3.194),
      r = pick([0.045, 0.021, 0.034, 0.059]),
      m = pick([steel, grey, drain, iron])
    rod(m, [x, y, -13.015], [x, y, -22.078], r)
    for (let i = 0; i < 4; i++) {
      const d = rand(0.19, 0.8) + 13.3 + i * 2.106
      rod(iron, [x, y, -d], [x, y, -d - 0.069], r * 1.27)
    }
  }
  for (let i = 0; i < 17; i++) {
    const d = rand(13.458, 21.72),
      mirror = i % 2 ? 1 : -1
    const a = rand(2.929, 3.139),
      drop = d > 13.8 && d < 16.8 ? 0.075 : rand(0.08, 0.291)
    wire(
      pick(rubber),
      [
        [L, 3.064, -d - 0.157],
        [-2.227, a - drop, -d],
        [-1.206, a + 0.07, -d + 0.066],
        [0.06, a - 0.045, -d + 0.33],
        [1.329, a, -d],
        [2.347, a - (d > 13.8 && d < 16.8 ? 0.06 : rand(0.18, 0.56)), -d + 0.71 * mirror],
        [R, 3.188, -d + 0.733 * mirror],
      ],
      rand(0.006, 0.016),
      21,
    )
  }
  for (let j = 0; j < 5; j++) box(iron, [-0.218, 3.192, -13.329 - j * 1.722], 6.7, 0.214, 0.117)
  for (const x of [-3.118, 2.941]) {
    rod(steel, [x, 2.514, -13.142], [x, 2.514, -21.94], 0.046)
    for (let i = 0; i < 5; i++) {
      rod(copper, [x, 2.514, -13.581 - i * 1.882], [x, 2.514, -13.685 - i * 1.882], 0.057)
      rod(iron, [x, 2.521, -13.631 - i * 1.882], [x, 3.37, -13.631 - i * 1.882], 0.009)
    }
  }
  drainCover(-1.563, -17.54, 22)
  drainCover(1.286, -15.01, 13)
  drainCover(0.694, -21.403, 16)
}

function lane() {
  wall(-1, 14.169, 3.463, () => {
    cabinet('lane', [0.19, 2.228, 0.056], 1.138, 0.281, 0.169)
    box(mat('shutter', 0x51554b, 1.11), [0.04, 1.045, 0.037], 1.589, 2.089, 0.057)
    for (const s of sides) box(iron, [0.04 + 0.778 * s, 1, 0.08], 0.073, 2.013, 0.093)
    paper(0, [-0.294, 1.356, 0.074], 0.32, 0.471, 0.061)
    paper(6, [0.32, 0.88, 0.073], 0.286, 0.413, -0.076)
    downpipe(0.911, 0.098, 0.075, grey)
    crate([-0.487, 0.021, 0.301], 0.486, 0.283, verdigris)
    solid([-0.49, 0, 0.302], 0.53, 0.373)
  })
  wall(-1, 16.933, 3.463, () => {
    at([-0.822, 0, 0], 0, () => gate(1, 1.044, true))
    downpipe(-0.098, 0.106, 0.078, drain)
    downpipe(0.103, 0.081, 0.043, grey)
    windowGrille([0.817, 1.592, 0.011], 1.264, 0.842, 4)
    acUnit([0.692, 2.379, 0.185], 0.729)
    paper(5, [0.481, 0.807, 0.024], 0.271, 0.401, -0.054)
    stool(1.222, 0.281)
    solid([1.222, 0, 0.281], 0.394, 0.369)
  })
  wall(-1, 20.442, 3.463, () => {
    downpipe(-1.594, 0.099, 0.076, steel)
    downpipe(-1.453, 0.061, 0.045, drain)
    fusebox(-1.052, 1.648, 0.424, 0.603)
    box(paint, [0.033, 0.549, 0.021], 2.892, 1.114, 0.081)
    windowGrille([0.081, 1.562, 0.037], 1.334, 0.931, 1)
    paper(2, [0.957, 1.477, 0.038], 0.492, 0.711, -0.025)
    bucket(-1.04, 0.286, 0.171)
    solid([-1.04, 0, 0.286], 0.357, 0.339)
    downpipe(1.432, 0.133, 0.078, grey)
    bulb([0.435, 2.28, 0.306], 0.521, 0.717)
  })
  wall(1, 17.725, -1.255, () => {
    box(paint, [0, 0.531, 0.004], 3.966, 1.11, 0.063)
    box(mat('shutter', 0x56665d, 1.51), [-0.671, 1.121, 0.038], 1.828, 2.242, 0.076)
    for (const x of [-1.6, 0.222]) box(steel, [x, 1.127, 0.085], 0.06, 2.265, 0.136)
    downpipe(0.366, 0.116, 0.072, steel)
    fusebox(0.739, 1.612, 0.41, 0.51)
    paper(1, [1.471, 1.512, 0.021], 0.616, 0.844, -0.076)
    cabinet('hours', [-0.742, 1.398, 0.116], 0.492, 0.198, 0.016)
    carton([0.533, 0.01, 0.277])
    solid([0.533, 0, 0.277], 0.533, 0.38)
  })
  wall(1, 14.252, 2.969, () => {
    box(paint, [0, 0.543, 0.016], 2.356, 1.103, 0.033)
    downpipe(0.867, 0.138, 0.067, grey)
    downpipe(0.704, 0.112, 0.068, iron)
    windowGrille([0.149, 1.634, 0.029], 0.887, 0.822, 2)
    shrine([-0.671, 0.03, 0.062])
    solid([-0.667, 0, 0.218], 0.529, 0.382)
    bucket(0.421, 0.308, 0.154, 0, 0x477b76)
    solid([0.421, 0, 0.305], 0.325, 0.32)
  })
  wall(1, 20.974, 2.97, () => {
    downpipe(0.23, 0.131, 0.084)
    downpipe(0.436, 0.119, 0.049, drain)
    paper(7, [-0.275, 1.56, 0.026], 0.425, 0.593, -0.015)
    fusebox(0.749, 1.639, 0.383, 0.527)
    stool(0.729, 0.271, 0, verdigris)
    solid([0.729, 0, 0.277], 0.363, 0.378)
  })
  at([0, 0, -13.086], pi, () => {
    cabinet('street', [2.124, 2.181, 0.044], 1.327, 0.372, 0.08)
    windowGrille([2.076, 1.4, 0.032], 1.679, 0.971, 3)
    paper(4, [-1.732, 1.486, 0], 0.484, 0.687, -0.063)
    paper(0, [-2.316, 1.42, 0], 0.393, 0.512, 0.015)
    downpipe(1.237, 0.122, 0.081, iron)
    downpipe(-2.654, 0.136, 0.076, grey)
    crate([2.893, 0.01, 0.312], 0.494, 0.297)
    solid([2.894, 0, 0.314], 0.501, 0.37)
  })
  plaque('left', [-1.742, 2.092, -15.818], 0.747, 0.193, 0.407)
  box(iron, [-1.489, 2.119, -15.889], 0.651, 0.033, 0.036)
  plaque('exitLane', [0, 2.431, -22.011], 1.687, 0.353, 0.216)
  box(concrete, [0.107, 2.856, -22.08], 2.112, 1.272, 0.267)
  at([0, 0, -22.003], 0, () => {
    downpipe(-1.209, 0.119, 0.057, grey, 3.31)
    downpipe(1.328, 0.126, 0.068, steel, 3.31)
    windowGrille([-2.241, 1.54, 0.017], 1.414, 1.094, 4)
    cabinet('sale', [1.753, 1.622, 0.037], 0.312, 0.487, 0.167)
    paper(6, [2.33, 1.427, 0.018], 0.398, 0.561, 0.052)
    carton([-2.73, 0.012, 0.297])
    carton([-2.726, 0.352, 0.298], 0.404, 0.303)
    solid([-2.73, 0, 0.297], 0.495, 0.406)
  })
  strip([-2.598, 2.502, -16.192], 0.887, 0.87, 0xa5ead7, pi * 0.5)
  strip([0.217, 2.571, -20.997], 1.136, 1.048, 0xb4ffe2, 0.028)
  light([-0.41, 2.818, -13.455], 0x8dcec9, 0.438, [1.1, 0.2, 0.25], 3.4)
}

function pendant(id: 'bigLamp' | 'littleLamp', len: number, width: number) {
  const anchor = wing[id]
  at(anchor, 0, () => {
    box(iron, [0, 0.035, 0], 0.11, 0.074, 0.115)
    rod(iron, [0, 0.03, 0], [0, 0.595, 0], 0.015)
    moving(id, () => {
      rod(black, [0, 0, 0], [0, -len + 0.19, 0], 0.008)
      rod(iron, [0, -len + 0.103, 0], [0, -len + 0.213, 0], 0.036, 0.032)
      for (let i = 0; i < 4; i++)
        rod(rim, [0, -len + 0.143 + i * 0.012, 0], [0, -len + 0.148 + i * 0.012, 0], 0.037)
      const deep = { ...plain(0xff2011, 0.8), glow: 0.648, shadow: false }
      const inner = { ...plain(0xff6b38, 0.37), glow: 1.48, shadow: false }
      const shell = [
        [1, -0.034],
        [0.981, -0.013],
        [0.927, 0.029],
        [0.81, 0.079],
        [0.63, 0.118],
        [0.46, 0.144],
        [0.26, 0.159],
        [0.23, 0.173],
        [0.147, 0.185],
      ]
      turned(
        deep,
        [0, -len, 0],
        shell.map(([r, h]) => [width * r, h]),
        48,
      )
      turned(inner, [0, -len, 0], shell.map(([r, h]) => [(width - 0.004) * r, h - 0.004]).reverse(), 48)
      at([0, -len - 0.033, 0], [pi / 2, 0, 0], () =>
        loop({ ...red, shadow: false, glow: 0.318 }, [0, 0, 0], width, 0.007, 48),
      )
      rod({ ...black, shadow: false }, [0, -len + 0.028, 0], [0, -len + 0.178, 0], 0.032)
      oval(lit(0xffd196, 10.4), [0, -len - 0.029, 0], 0.121, 0.147, 0.121, 20)
      rod(lit(0xffd268, 3), [0, -len + 0.017, 0], [0, -len + 0.069, 0], 0.031, 0.023)
    })
    light([0, -len - 0.102, 0.008], 0xff7247, width * 6.24, [0.162, 0.112, 0.152], 4.17, 1)
    light([0, -len + 0.06, 0.184], 0xff2d17, width * 1.977, [0.28, 0.145, 0.061], 3.63, 1)
  })
}
// A closed, curved cut. Irregular contour, a rounded cross section with flatter
// broad faces, and a different projection for belly grain, ribs and shoulder.
function pork(kind: number, p: XYZ, width: number, height: number, depth: number, tilt: number, yaw: number) {
  const uv: [number, number, number, number] = [
    kind === 1 ? 0.509 : 0.011,
    kind === 2 ? 0.512 : 0.012,
    0.477,
    0.474,
  ]
  const cut = { ...print('market', 0, uv), shadow: true, spec: 0.803 }
  const a: number[] = [],
    tex: number[] = [],
    indices: number[] = []
  const N = 24,
    levels = 23
  const phi = rand(0, 7)
  function rounded(x: number, k: number) {
    return Math.sign(x) * Math.pow(Math.abs(x), k)
  }
  for (let i = 0; i <= levels; i++) {
    const v = i / levels
    const end = Math.min(1, (1 - v) * 12, v * 12)
    const shape =
      kind === 0
        ? 0.52 + 0.52 * Math.pow(Math.max(0, Math.sin(v * 3.145)), 0.68)
        : 0.8 + 0.2 * Math.sin(v * 3.142)
    const r = (0.018 + 0.982 * Math.sqrt(end)) * shape
    const twist = 0.124 * Math.sin(phi + v * 4.67)
    for (let n = 0; n <= N; n++) {
      const angle = (n * 2 * pi) / N
      const u = rounded(Math.sin(angle), 0.548)
      const z = rounded(Math.cos(angle), 0.632)
      const edge = 0.958 + 0.066 * Math.sin(14.13 * v + phi + u) + 0.033 * Math.cos(phi + angle * 5 + v * 24)
      const xx = 0.5 * r * u * edge,
        zz = 0.5 * r * z * (0.94 + 0.094 * Math.sin(angle * 3 + phi + v * 7))
      const rib = kind === 2 ? 0.028 * Math.sin((v * 9.17 + u * 0.08) * 6.28) : 0
      a.push(
        width * (xx + 0.033 * Math.cos(4.13 * v + phi) + zz * twist),
        height * (v - 0.5 + 0.015 * Math.sin(6.8 * u + phi + v * 17) + 0.034 * u),
        depth *
          (zz -
            xx * twist +
            rib +
            0.139 * Math.sin(phi + v * 4.91) +
            0.033 * Math.cos(u * 21 + phi + v * 8.61)),
      )
      if (kind === 0) tex.push(((n % 12) / 12) * 0.88 + 0.04, v)
      else tex.push(v, u * 0.481 + 0.5)
      const j = i * (N + 1) + n
      if (n < N && i < levels) indices.push(j, j + 1, j + N + 1, j + 1, j + N + 2, j + N + 1)
    }
  }
  if (kind === 0)
    for (let i = 0; i <= levels; i++)
      for (let j = 0; j <= N; j++) tex[(i * (N + 1) + j) * 2] = 0.5 + 0.48 * Math.sin((j * 2 * pi) / N)
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array(a), 3))
  g.setAttribute('uv', new BufferAttribute(new Float32Array(tex), 2))
  g.setIndex(indices)
  g.computeVertexNormals()
  at(p, [0, yaw, tilt], () => mesh(cut, g, [0, 0, 0]))
}
function counter() {
  box(tile, [-0.024, 0.389, -16.056], 2.039, 0.778, 0.814, true)
  box(iron, [-0.014, 0.06, -15.637], 2.06, 0.11, 0.032)
  box(polished, [-0.022, 0.79, -16.056], 2.103, 0.067, 0.879)
  for (let i = 0; i < 3; i++) box(iron, [-0.712 + 0.694 * i, 0.806, -15.612], 0.028, 0.051, 0.018)
  plaque('bench', [-0.007, 0.372, -15.625], 1.348, 0.258, 0.018, 0.032)
  // Old end-grain chopping block with a heavy iron band.
  at([0.52, 0.815, -15.982], 0.043, () => {
    rod(darkwood, [0, 0.001, 0], [0, 0.206, 0], 0.322, 0.313, 43)
    for (const h of [0.022, 0.159]) rod(iron, [0, h, 0], [0, h + 0.025, 0], 0.323, 0.321, 44, false)
    for (let j = 0; j < 12; j++) {
      const a = (j * pi) / 6
      oval(rim, [0.322 * Math.cos(a), 0.17, 0.322 * Math.sin(a)], 0.016, 0.015, 0.017, 5)
    }
    const endgrain = print('market', 0, [0.513, 0.517, 0.468, 0.462])
    const g = new LatheGeometry(
      [
        new Vector2(0.315, 0.204),
        new Vector2(0.307, 0.219),
        new Vector2(0.253, 0.223),
        new Vector2(0.156, 0.214),
        new Vector2(0.001, 0.209),
      ],
      48,
    )
    const pos = g.getAttribute('position')
    for (let j = 0; j < pos.count; j++)
      g.getAttribute('uv').setXY(j, 0.5 + pos.getX(j) * 1.52, 0.5 + pos.getZ(j) * 1.52)
    mesh(endgrain, g, [0, 0, 0])
    for (let i = 0; i < 4; i++) {
      const x = rand(-0.17, 0.17)
      at([x, 0.218, rand(-0.122, 0.093)], rand(-1, 1), () =>
        oval(i % 2 ? plain(0xb86d5a) : plain(0xce9b80), [0, 0, 0], 0.044, 0.012, 0.021, 8),
      )
    }
  })
  box(polished, [-0.139, 0.835, -15.983], 0.487, 0.013, 0.615)
  for (const s of sides) box(rim, [-0.139 + s * 0.246, 0.853, -15.983], 0.014, 0.034, 0.617)
  for (let i = 0; i < 3; i++)
    at([-0.174 + i * 0.026, 0.866 + i * 0.046, -15.846], [-pi / 2, rand(-0.16, 0.16), 0], () =>
      pork(i % 2, [0, 0, 0], 0.293, 0.174, 0.073, 0.065, -0.26),
    )
  // Mechanical scales, glazed enamel case with brass bezel.
  at(wing.scale, 0, () => {
    box(verdigris, [0, -0.236, -0.119], 0.41, 0.081, 0.328)
    rod(verdigris, [0, 0, -0.247], [0, 0, -0.028], 0.19, 0.207, 40)
    rod(polished, [0, 0, -0.04], [0, 0, -0.001], 0.211, 0.207, 40)
    rod(black, [0, 0, -0.001], [0, 0, 0.002], 0.195, 0.195, 40)
    label('dial', [0, 0, 0.006], 0.377, 0.377)
    loop(brass, [0, 0, 0.004], 0.191, 0.009, 48)
    moving('needle', () => {
      ribbon(red, [0, -0.047, 0.011], [0, 0.156, 0.011], 0.007, 0.004)
      oval(red, [0, -0.037, 0.011], 0.021, 0.023, 0.012)
    })
    rod(brass, [0, 0, 0.014], [0, 0, 0.038], 0.018, 0.014)
    for (const s of sides) box(steel, [s * 0.159, -0.154, -0.13], 0.023, 0.138, 0.141)
    moving('pan', () => {
      rod(rim, [0, 0.196, -0.135], [0, 0.282, -0.135], 0.021)
      turned(
        polished,
        [0, 0.252, -0.135],
        [
          [0.001, 0],
          [0.128, 0],
          [0.192, 0.033],
          [0.226, 0.073],
          [0.221, 0.078],
          [0.19, 0.04],
          [0.123, 0.01],
          [0.001, 0.01],
        ],
      )
    })
  })
  rod(polished, [-1.035, railY, railZ], [1.014, railY, railZ], 0.018)
  for (const x of [-0.926, 0.874]) {
    rod(iron, [x, railY, railZ], [x, 2.35, railZ], 0.018)
    rod(polished, [x, 0.803, railZ], [x, railY, railZ], 0.015)
    rod(iron, [x, 0.813, railZ], [x, 0.884, railZ], 0.026)
    rod(steel, [x - 0.041, railY, railZ], [x + 0.041, railY, railZ], 0.026)
  }
  for (const [i, x] of rack.entries()) {
    const length = [0.363, 0.573, 0.415, 0.524][i],
      width = [0.166, 0.19, 0.237, 0.151][i]
    moving('hang' + i, () =>
      at([x, railY, railZ], 0, () => {
        wire(
          polished,
          [
            [0.017, -0.031, 0.013],
            [0.024, 0.011, 0.012],
            [0.001, 0.027, -0.005],
            [-0.026, -0.012, -0.017],
            [0.019, -0.09, -0.023],
            [0.033, -0.145, 0.01],
            [-0.009, -0.166, 0.024],
            [-0.047, -0.119, 0.008],
          ],
          0.0054,
          20,
        )
        pork(
          [1, 2, 0, 1][i],
          [0, -0.112 - length * 0.5, 0.04 * rand(-1, 1)],
          width,
          length,
          rand(0.078, 0.142),
          rand(-0.157, 0.122),
          rand(-0.584, 0.406),
        )
      }),
    )
  }
  for (let i = 0; i < 4; i++) {
    at([rack[i] - 0.054, 1.808 + rand(-0.037, 0.046), -15.631], [0.088, 0.09, rand(-0.092, 0.097)], () => {
      rod(rubber[0], [0, 0.111, 0], [0, 0.327, 0], 0.0016)
      box(ivory, [0, 0, 0], 0.104, 0.188, 0.003)
      label((['price3', 'price1', 'price2', 'price0'] as const)[i], [0, 0, 0.003], 0.104, 0.188)
      box(red, [0, 0.096, 0], 0.022, 0.042, 0.011)
    })
  }
  rod(rim, [-1, 2.072, -15.631], [0.983, 2.072, -15.631], 0.007)
  box(iron, [-0.038, 2.077, -15.657], 1.91, 0.022, 0.031)
  pendant('bigLamp', 0.572, 0.263)
  pendant('littleLamp', 0.625, 0.224)
  // Warm bounce at the edge of the arcade, together with the red pendants.
  light([0.571, 1.42, -15.17], 0xff2510, 0.593, [1.863, 0.49, 0.246], 4.54, 1)
  light([0.273, 1.715, -16.374], 0xffaa77, 0.529, [1.7, 0.245, 0.183], 3.13, 1)
  light([0.899, 2.294, -14.959], 0xffb37d, 0.45, [3.164, 0.194, 0.155], 2.295, 1)
}

function plumbing() {
  // A cast brass gooseneck and an enamel sink. The spout aligns with the running stream.
  box(tile, [1.295, 0.341, -15.701], 0.594, 0.682, 0.543, true)
  box(polished, [1.297, 0.692, -15.621], 0.652, 0.046, 0.636, true)
  for (const s of sides) {
    box(rim, [1.297 + s * 0.297, 0.763, -15.622], 0.044, 0.169, 0.639)
    box(polished, [1.297, 0.756, -15.622 + s * 0.292], 0.639, 0.151, 0.05)
  }
  box(tile, [1.297, 1.041, -15.948], 0.662, 0.638, 0.119, true)
  box(steel, [1.297, 1.369, -15.948], 0.682, 0.034, 0.142)
  rod(copper, [1.284, 0.122, -15.812], [1.284, 1.128, -15.812], 0.024)
  rod(brass, [1.286, 1.119, -15.889], [1.286, 1.119, -15.774], 0.063, 0.046, 8)
  rod(polished, [1.286, 1.11, -15.772], [1.286, 1.19, -15.772], 0.033, 0.028, 8)
  wire(
    polished,
    [
      [1.286, 1.122, -15.782],
      [1.286, 1.114, -15.708],
      [1.284, 1.122, -15.593],
      [1.28, 1.101, -15.553],
      [1.28, 1.06, -15.553],
    ],
    0.021,
    18,
    14,
  )
  rod(brass, [1.28, 1.074, -15.553], [1.28, 1.051, -15.553], 0.028, 0.026, 12, false)
  moving('lever', () =>
    at(wing.tap, 0, () => {
      for (const s of sides) {
        rod(red, [s * 0.081, 0, 0], [0, 0, s * 0.002], 0.013)
        rod(red, [0, 0, s * 0.081], [s * 0.002, 0, 0], 0.013)
        oval(scarlet, [s * 0.081, 0, 0], 0.032, 0.032, 0.032, 7)
        oval(scarlet, [0, 0, s * 0.081], 0.032, 0.032, 0.032, 7)
      }
      rod(brass, [0, -0.028, 0], [0, 0.018, 0], 0.024, 0.016, 8)
    }),
  )
  rod(polished, [1.29, 0.707, -15.543], [1.29, 0.754, -15.543], 0.219, 0.217, 28, false)
  label('stop', [1.28, 0.346, -15.421], 0.361, 0.302, 0.025)
  rod(steel, [1.833, 2.281, -15.696], [1.833, 2.182, -15.696], 0.031, 0.027)
  moving('string', () =>
    at(wing.cord, 0, () => {
      rod(ivory, [0, 0.632, 0], [0, 0.031, 0], 0.0032)
      for (let i = 0; i < 20; i++) oval(brass, [0, 0.052 + 0.021 * i, 0], 0.009, 0.012, 0.009, 6)
      rod(red, [0, 0.03, 0], [0, -0.049, 0], 0.014, 0.023)
      loop(brass, [0, -0.076, 0], 0.039, 0.005)
      at([0, -0.142, 0], 0.123, () => {
        rod(red, [0, 0.037, 0], [0, -0.033, 0], 0.009)
        rod(scarlet, [0, -0.026, 0], [0, -0.113, 0], 0.012, 0.026)
      })
    }),
  )
  bucket(0.992, -16.789, 0.118, 0.01, 0x973523)
  solid([0.992, 0.01, -16.789], 0.245, 0.24)
}
function fan() {
  const [x, y, z] = wing.fan
  box(iron, [x, y, -18.262], 0.137, 0.279, 0.066)
  rod(steel, [x, y - 0.121, -18.237], [x, y, -17.842], 0.026)
  rod(verdigris, [x, y, -18.001], [x, y, -17.814], 0.095, 0.088, 18)
  at([x, y, z], 0, () => {
    for (let i = 0; i < 8; i++)
      loop(i === 7 ? rim : iron, [0, 0, 0.108 - i * 0.011], 0.061 + i * 0.029, 0.0033, 28)
    loop(iron, [0, 0, -0.071], 0.262, 0.006, 32)
    for (let j = 0; j < 20; j++) {
      const a = (j * pi) / 10
      wire(
        iron,
        [
          [0, 0, 0.125],
          [Math.sin(a) * 0.19, Math.cos(a) * 0.19, 0.088],
          [Math.sin(a) * 0.269, Math.cos(a) * 0.269, 0.018],
          [Math.sin(a) * 0.262, Math.cos(a) * 0.262, -0.071],
          [0.02 * Math.sin(a), 0.02 * Math.cos(a), -0.114],
        ],
        0.0029,
        8,
        4,
      )
    }
    moving('fan', () => {
      for (let j = 0; j < 3; j++)
        at([0, 0, 0], [0, 0, (pi * 2 * j) / 3], () =>
          at([0, 0.137, 0], [0, 0.287, -0.332], () => {
            oval(verdigris, [0.018, 0, 0], 0.137, 0.216, 0.027, 14)
            box(steel, [0, -0.101, 0], 0.04, 0.108, 0.013)
          }),
        )
    })
    rod(iron, [0, 0, 0.118], [0, 0, 0.143], 0.063, 0.055, 16)
    oval(brass, [0, 0, 0.147], 0.053, 0.053, 0.017)
  })
}
function backroom() {
  // Slatted radio on the shelf, supplies, a calendar and a ticket pad.
  box(darkwood, [-0.121, 1.206, -18.106], 1.489, 0.053, 0.379)
  for (const s of sides) {
    box(iron, [-0.131 + 0.515 * s, 1.187, -18.107], 0.032, 0.022, 0.404)
    ribbon(iron, [-0.131 + 0.515 * s, 1.183, -17.947], [-0.131 + 0.515 * s, 0.913, -18.278], 0.017, 0.018)
  }
  at(wing.radio, 0.093, () => {
    box(darkwood, [0, -0.014, -0.053], 0.426, 0.297, 0.187)
    box(black, [0, -0.02, 0.044], 0.392, 0.246, 0.012)
    label('radio', [0, 0.058, 0.053], 0.367, 0.065, 0.421)
    for (let j = 0; j < 13; j++) box(steel, [-0.041, -0.117 + j * 0.0099, 0.053], 0.269, 0.004, 0.009)
    for (const y of [-0.036, -0.101]) rod(polished, [0.144, y, 0.043], [0.144, y, 0.081], 0.024, 0.021)
    rod(steel, [0.116, 0.108, -0.069], [0.307, 0.628, -0.067], 0.003)
    oval(lit(0xff4213, 2), [0.179, 0.059, 0.058], 0.013, 0.013, 0.01)
  })
  for (let i = 0; i < 3; i++) {
    const x = -0.684 + i * 0.145,
      h = rand(0.176, 0.284)
    rod(
      i % 2 ? darkwood : plain(0x45412b, 0.8),
      [x, 1.234, -18.114],
      [x, 1.234 + h, -18.114],
      0.061,
      0.061,
      13,
    )
    rod(scarlet, [x, 1.234 + h, -18.114], [x, 1.266 + h, -18.114], 0.039)
    sign('label', [x, 1.307, -18.05], 0.072, 0.091)
  }
  label('calendar', [0.736, 1.922, -18.298], 0.432, 0.551, 0.028)
  rod(black, [0.503, 2.193, -18.295], [0.967, 2.193, -18.295], 0.017)
  label('tag', [0.933, 1.182, -18.281], 0.346, 0.492)
  label('tilePig', [-0.389, 0.623, -18.289], 0.386, 0.386)
  box(verdigris, [-0.428, 0.441, -17.99], 1.15, 0.863, 0.606, true)
  box(steel, [-0.428, 0.889, -17.99], 1.188, 0.051, 0.63)
  box(black, [-0.428, 0.776, -17.681], 0.228, 0.041, 0.027)
  box(iron, [-0.423, 0.773, -17.651], 0.21, 0.029, 0.036)
  for (let i = 0; i < 6; i++) box(iron, [-0.79, 0.121 + i * 0.033, -17.683], 0.276, 0.016, 0.029)
  carton([-0.678, 0.915, -18.001], 0.416, 0.247, 0.349)
  stool(0.663, -17.934, 0)
  solid([0.663, 0, -17.934], 0.352, 0.389)
  at([2.867, 0, -17.076], -pi * 0.5, () => {
    downpipe(0.439, 0.107, 0.031, steel, 2.841)
    downpipe(0.531, 0.087, 0.047, drain, 2.877)
    box(tile, [0, 0.406, 0.212], 1.63, 0.821, 0.446, true)
    box(steel, [0, 0.851, 0.206], 1.68, 0.067, 0.463)
    for (let i = 0; i < 3; i++) {
      const x = 0.433 - i * 0.456
      rod(i === 2 ? red : polished, [x, 0.885, 0.267], [x, 0.993, 0.267], 0.097, 0.146, 19, false)
      rod(black, [x, 0.886, 0.267], [x, 0.966, 0.267], 0.094, 0.135, 19)
    }
    plaque('tag', [-0.141, 1.785, 0.03], 0.416, 0.608, 0.031)
    sign('warning', [0.871, 1.544, 0.009], 0.324, 0.438, 0.021)
    rod(iron, [-0.359, 2.389, 0.064], [0.717, 2.389, 0.064], 0.019)
    for (let j = 0; j < 2; j++) {
      const x = 0.376 + 0.168 * j
      box(mat('flake', j ? 0xfaf1c1 : 0x853523, 0.41), [x, 1.971, 0.15], 0.16, 0.835, 0.019)
    }
  })
  for (const [x, y, z] of [
    [-0.693, 0.003, -18.932],
    [-0.692, 0.295, -18.937],
    [-0.13, 0, -19.331],
    [-0.102, 0.288, -19.337],
  ])
    crate([x, y, z], 0.52, 0.287, pick([verdigris, scarlet]))
  solid([-0.699, 0, -18.921], 0.573, 0.397)
  solid([-0.117, 0, -19.332], 0.578, 0.391)
  at([0, 0, -19.733], 0, () => {
    fusebox(0.644, 1.686, 0.409, 0.536, 0.081)
    paper(5, [-0.208, 1.566, 0.021], 0.513, 0.715, 0.067)
    sign('warning', [1.259, 1.553, 0.012], 0.291, 0.417)
    downpipe(-0.716, 0.117, 0.084, steel)
    downpipe(0.188, 0.108, 0.067)
    rod(iron, [-0.854, 2.314, 0.056], [1.375, 2.314, 0.056], 0.032)
    wire(
      black,
      [
        [0.44, 2.851, 0.119],
        [0.63, 2.56, 0.181],
        [1.087, 2.374, 0.159],
        [1.586, 2.325, 0.188],
        [1.834, 2.625, 0.128],
      ],
      0.011,
    )
    bucket(1.174, 0.25, 0.149, 0, 0x35706a)
    solid([1.172, 0, 0.243], 0.32, 0.331)
  })
  strip([0.737, 2.354, -18.985], 0.75, 0.938, 0x9ce5da, 0.039)
  light([2.522, 1.629, -16.606], 0x95d4cd, 0.528, [0.137, 0.946, 0.527], 2.994)
  light([0.665, 1.943, -17.922], 0xff8631, 0.253, [0.963, 0.133, 0.078], 2.491)
  fan()
}
export function market() {
  area(5, () => {
    walls()
    lane()
    counter()
    plumbing()
    backroom()
  })
}
