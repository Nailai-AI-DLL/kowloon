// The rear half of 204. Positions are local to the flat, floor at y = 0.
// The two long kitchen walls and the sealed doorway are built face-on.
import { BufferGeometry, Float32BufferAttribute, LatheGeometry, Vector2 } from 'three'
import {
  at,
  box,
  lit,
  loop,
  mat,
  mesh,
  moving,
  oval,
  panel,
  pi,
  plain,
  print,
  ribbon,
  rod,
  sides,
  solid,
  wire,
  type Finish,
  type XYZ,
} from './geometry'
import { black, brass, carton, grey, iron, paper, pine, rim, stool } from './fixtures'

const { cos, sin, exp, sqrt } = Math
const half = pi / 2,
  tau = pi * 2
const origin: XYZ = [0, 0, 0]
const chrome = mat('metal', 0xfff9ef, 0.45, 0.87)
const pewter = mat('metal', 0xd9d8c8, 0.68, 0.71)
const lacquer = mat('wood', 0xba8259, 0.91, 0.44)
const dark = mat('wood', 0x6a5147, 0.79, 0.34)
const bamboo = mat('wood', 0xffdf9b, 0.43, 0.28)
const teal = mat('sheet', 0x92c2ac, 0.77, 0.45)
const flake = mat('flake', 0xb4b590, 0.74, 0.35)
const jade = plain(0x3a776b, 0.56)
const oxide = plain(0xa82e1d, 0.33)
const red = plain(0xde3926, 0.49)
const ink = plain(0x2b2920, 0.06)
const paperWhite = plain(0xf4e4be, 0.1)
const cream = plain(0xf5ebd6, 0.45)
const glassBlue = plain(0x224b6c, 0.5)
const linen = mat('porcelain', 0xe4d9c4, 0.38, 0.065)

function turned(m: Finish, profile: [number, number][], segments = 24) {
  const g = new LatheGeometry(
    profile.map(([r, y]) => new Vector2(r, y)),
    segments,
  )
  mesh(m, g, origin, undefined, [tau * Math.max(...profile.map(([r]) => r)), 0.38])
}
function band(m: Finish, y: number, r: number, t: number, segments = 22) {
  at([0, y, 0], [half, 0, 0], () => loop(m, origin, r, t, segments))
}

// A grid with its visible normal given by du cross dv. Where the reverse or
// the cut edge can be seen, build a stitched second surface, offset along n.
type Cloth = (u: number, v: number) => XYZ
function drape(m: Finish, nx: number, ny: number, shape: Cloth, span: [number, number], thickness = 0) {
  const g = new BufferGeometry(),
    p: number[] = [],
    uv: number[] = [],
    index: number[] = []
  const stride = nx + 1
  for (let j = 0; j <= ny; j++)
    for (let i = 0; i <= nx; i++) {
      p.push(...shape(i / nx, j / ny))
      uv.push(i / nx, j / ny)
      if (i < nx && j < ny) {
        const k = i + j * stride
        index.push(k, k + 1, k + stride, k + 1, k + stride + 1, k + stride)
      }
    }
  const apply = () => {
    g.setAttribute('position', new Float32BufferAttribute(p, 3))
    g.setAttribute('uv', new Float32BufferAttribute(uv, 2))
    g.setIndex(index)
  }
  apply()
  g.computeVertexNormals()
  if (thickness) {
    const normal = Array.from(g.getAttribute('normal').array)
    const count = p.length / 3
    for (let k = 0; k < normal.length; k++) p.push(p[k] - normal[k] * thickness)
    const top = index.length
    for (let k = 0; k < top; k += 3) index.push(index[k] + count, index[k + 2] + count, index[k + 1] + count)
    const edge = (a: number, b: number) => index.push(a, b + count, b, a, a + count, b + count)
    for (let k = 0; k < nx; k++) {
      edge(k, k + 1)
      edge(ny * stride + k + 1, ny * stride + k)
    }
    for (let j = 0; j < ny; j++) {
      edge((j + 1) * stride, j * stride)
      edge(j * stride + nx, (j + 1) * stride + nx)
    }
    uv.push(...uv)
    apply()
    g.setAttribute('normal', new Float32BufferAttribute([...normal, ...normal.map(x => -x)], 3))
  }
  mesh(m, g, origin, undefined, span)
}

// Deep wrinkles turn down over the exposed edge. The lower bunk is unmade;
// its little occupant has kicked the quilt towards the foot rail.
function bedding(upper: boolean) {
  const sheet = upper ? mat('porcelain', 0x86a4a0, 0.47, 0.02) : linen
  const cover = mat('quilt', upper ? 0xdecbb1 : 0xffffff, 1.3, 0.07)
  box(sheet, [0, -0.041, 0], 0.794, 0.082, 1.838)
  for (const y of [-0.008, -0.073]) rod(sheet, [0.397, y, -0.91], [0.397, y, 0.912], 0.006)
  at([-0.003, 0, -0.702], upper ? -0.042 : 0.052, () => {
    const pillow: Cloth = (u, v) => {
      const a = u * 2 - 1,
        b = v * 2 - 1
      const puff = Math.max(0, (1 - a * a) * (1 - b * b)) ** 0.375
      const crease = sin(39 * u + 5 * b) + 0.52 * cos(56 * v - 3 * a)
      return [
        0.309 * a * (1 + 0.11 * (1 - b * b)),
        0.039 + puff * (0.121 + 0.009 * crease * (a * a + b * b)) - 0.057 * exp(-8 * a * a - 5 * b * b),
        -0.144 * b * (1 + 0.16 * (1 - a * a)),
      ]
    }
    drape(linen, 24, 15, pillow, [0.673, 0.348], 0.037)
    for (const j of sides) {
      const line = Array.from({ length: 15 }, (_, k) => pillow(j > 0 ? 1 : 0, k / 14))
      wire(upper ? glassBlue : oxide, line, 0.0027, 16, 4)
    }
    for (const u of [0.069, 0.079])
      wire(
        jade,
        Array.from({ length: 13 }, (_, k) => pillow(u, k / 12)),
        0.0023,
        13,
        4,
      )
  })
  const top: Cloth = (u, v) => {
    const edge = Math.max(0, (u - 0.75) * 4)
    const tuck = sin(v * pi) ** 0.64
    const crease =
      0.026 * sin(15 * u + 4 * v) +
      0.017 * sin(28 * u - 9 * v) +
      0.013 * sin(35 * v + 6 * u) +
      0.008 * sin(57 * v + 11 * u)
    const x =
      -0.38 + Math.min(u, 0.75) * 1.025 + 0.032 * sin(edge * half) + edge * (0.008 + 0.021 * sin(v * 23))
    const slip = upper ? 0.032 * cos(11 * u) : 0.092 * cos(7 * u) + 0.148 * u + 0.08 * sin(12 * u)
    const z = 0.88 - v * (upper ? 1.451 : 1.284) + v * v * slip + 0.013 * sin(u * 9 + v) * tuck
    const roll = (upper ? 0.071 : 0.119) * exp(-((v - 0.893) ** 2) / 0.0027)
    const y =
      0.054 +
      (upper ? 0.052 : 0.118) * tuck * sin(pi * u) +
      crease * (0.5 + 0.52 * tuck) +
      roll -
      0.5 * edge * edge * tuck * (upper ? 0.36 : 0.67)
    return [x, y, z]
  }
  drape(cover, 32, 42, top, [1.11, 1.47], 0.027)
  for (const v of [0.033, 0.973])
    wire(
      linen,
      Array.from({ length: 29 }, (_, i) => top(i / 28, v)),
      0.006,
      30,
      5,
    )
  wire(
    upper ? glassBlue : oxide,
    Array.from({ length: 36 }, (_, i) => top(1, i / 35)),
    0.007,
    37,
    6,
  )
}

function bunks() {
  const tube = mat('metal', 0xaac4b2, 0.61, 0.52)
  solid([0.016, 0, 0], 0.925, 1.975)
  for (const s of sides) {
    for (const f of sides) {
      const x = 0.416 * s,
        z = 0.947 * f
      rod(tube, [x, 0.028, z], [x, 1.924, z], 0.023, 0.023, 12)
      rod(black, [x, 0, z], [x, 0.067, z], 0.027, 0.025, 10)
      oval(tube, [x, 1.926, z], 0.047, 0.034, 0.047, 10)
      for (const y of [0.249, 0.721, 1.262, 1.862]) {
        rod(iron, [x, y - 0.021, z], [x, y + 0.021, z], 0.027, 0.027, 10)
        rod(brass, [x, y, z + 0.021 * f], [x, y, z + 0.031 * f], 0.009, 0.009, 6)
      }
    }
    for (const y of [0.25, 0.72, 1.27, 1.86]) rod(tube, [-0.416, y, 0.947 * s], [0.416, y, 0.947 * s], 0.016)
    for (let j = -2; j <= 2; j++)
      for (const upper of [false, true]) {
        const y = upper ? 1.273 : 0.25
        rod(tube, [j * 0.139, y, 0.947 * s], [j * 0.139, upper ? 1.86 : 0.72, 0.947 * s], 0.009, 0.009, 7)
      }
  }
  for (const upper of [false, true]) {
    const y = upper ? 1.263 : 0.249
    for (const s of sides) box(tube, [s * 0.406, y, 0], 0.025, 0.06, 1.874)
    for (let i = -7; i <= 7; i++) box(pine, [0, y + 0.017, i * 0.124], 0.801, 0.022, 0.092)
    at([0, y + 0.113, 0], 0, () => bedding(upper))
  }
  // Stationary handrail and bowed ladder at the foot of the upper bunk.
  for (const t of [1.679, 1.853]) {
    rod(tube, [0.42, t, -0.94], [0.42, t, 0.231], 0.014)
    wire(
      tube,
      [
        [0.42, t, 0.231],
        [0.42, t - 0.016, 0.302],
        [0.42, t - 0.077, 0.322],
      ],
      0.014,
      7,
      8,
    )
  }
  rod(tube, [0.42, 1.279, 0.322], [0.42, 1.79, 0.322], 0.014)
  for (const z of [-0.638, -0.306, 0.02]) rod(tube, [0.42, 1.272, z], [0.42, 1.851, z], 0.0095)
  for (const z of [0.44, 0.826]) {
    wire(
      tube,
      [
        [0.483, 0.02, z],
        [0.469, 0.658, z],
        [0.461, 1.298, z],
        [0.45, 1.414, z],
        [0.411, 1.458, z],
        [0.35, 1.44, z],
      ],
      0.017,
      16,
      9,
    )
    rod(black, [0.483, 0, z], [0.481, 0.047, z], 0.022)
    for (const y of [0.249, 1.262]) box(iron, [0.445, y, z], 0.087, 0.028, 0.045)
  }
  for (const y of [0.214, 0.499, 0.784, 1.069, 1.354]) {
    const x = 0.483 - 0.017 * y
    rod(tube, [x, y, 0.44], [x, y, 0.826], 0.016)
    rod(black, [x, y, 0.518], [x, y, 0.746], 0.018)
  }
  carton([0.08, 0.004, -0.527], 0.48, 0.177, 0.372)
  box(lacquer, [0.135, 0.107, 0.015], 0.477, 0.175, 0.463)
  for (const z of [-0.14, 0.14]) box(dark, [0.14, 0.108, z], 0.485, 0.181, 0.025)
  box(brass, [0.381, 0.128, 0.016], 0.01, 0.037, 0.044)
  wire(
    iron,
    [
      [0.381, 0.1, -0.055],
      [0.402, 0.064, -0.039],
      [0.402, 0.064, 0.063],
      [0.381, 0.1, 0.083],
    ],
    0.006,
    10,
  )
}

function wardrobe() {
  solid([0, 0, 0.249], 0.735, 0.49)
  box(dark, [0, 0.934, 0.227], 0.694, 1.85, 0.431)
  for (const y of [0.086, 1.862]) {
    box(lacquer, [0, y, 0.24], 0.737, 0.081, 0.481)
    box(bamboo, [0, y - 0.029, 0.481], 0.718, 0.006, 0.004)
  }
  for (const s of sides) {
    const x = s * 0.172
    box(lacquer, [x, 0.977, 0.461], 0.338, 1.677, 0.035)
    for (const [y, h] of [
      [0.49, 0.47],
      [1.269, 0.966],
    ]) {
      box(dark, [x, y, 0.481], 0.27, h, 0.014)
      box(pine, [x, y, 0.489], 0.246, h - 0.03, 0.006)
      box(lacquer, [x, y, 0.493], 0.238, h - 0.038, 0.005)
    }
    const a = 0.052 * s
    box(brass, [a, 0.999, 0.499], 0.029, 0.168, 0.01)
    wire(
      brass,
      [
        [a, 0.95, 0.501],
        [a, 0.947, 0.531],
        [a, 1.02, 0.538],
        [a, 1.074, 0.529],
        [a, 1.073, 0.501],
      ],
      0.007,
      12,
    )
    rod(iron, [a, 0.921, 0.504], [a, 0.921, 0.51], 0.005)
    for (const y of [0.29, 1.022, 1.65])
      rod(brass, [s * 0.346, y - 0.034, 0.48], [s * 0.346, y + 0.034, 0.48], 0.008)
  }
  paper(1, [0.162, 1.417, 0.498], 0.239, 0.264, -0.037)
  rod(oxide, [0.163, 1.537, 0.497], [0.163, 1.537, 0.512], 0.006)
  // A worn trunk, with brass corner caps and twin latches.
  box(mat('wood', 0x8e5641, 0.56), [0, 2.023, 0.235], 0.614, 0.235, 0.401)
  box(dark, [0, 2.066, 0.235], 0.621, 0.018, 0.41)
  for (const s of sides) {
    box(dark, [s * 0.191, 2.024, 0.235], 0.031, 0.241, 0.407)
    box(brass, [s * 0.191, 2.068, 0.445], 0.048, 0.054, 0.01)
    for (const h of [1.926, 2.115]) box(iron, [s * 0.286, h, 0.413], 0.049, 0.047, 0.054)
  }
  wire(
    iron,
    [
      [-0.07, 2.034, 0.436],
      [-0.042, 2.009, 0.48],
      [0.041, 2.009, 0.48],
      [0.07, 2.034, 0.436],
    ],
    0.008,
    9,
  )
  carton([0.03, 2.149, 0.229], 0.344, 0.236, 0.292)
}

// School-height pencil marks on the jamb survived two coats of paint.
// Narrow strokes retain their silhouettes at a grazing flashlight angle.
function growth() {
  const painted = mat('flake', 0xdac09a, 0.54, 0.11)
  box(dark, [0, 1.051, 0.026], 1.116, 2.102, 0.044)
  for (const s of sides) {
    box(lacquer, [s * 0.493, 1.067, 0.054], 0.126, 2.134, 0.064)
    box(painted, [s * 0.493, 1.07, 0.087], 0.124, 2.14, 0.01)
    box(dark, [s * 0.431, 1.024, 0.073], 0.015, 2.048, 0.032)
    for (const y of [0.226, 0.911, 1.823]) {
      rod(iron, [s * 0.532, y, 0.09], [s * 0.532, y, 0.098], 0.007, 0.007, 7)
      if (s < 0) {
        box(iron, [-0.444, y, 0.098], 0.038, 0.112, 0.008)
        rod(iron, [-0.426, y - 0.065, 0.102], [-0.426, y + 0.065, 0.102], 0.007)
      }
    }
  }
  box(lacquer, [0, 2.105, 0.072], 1.12, 0.136, 0.045)
  box(painted, [0, 2.08, 0.096], 1.085, 0.086, 0.008)
  // A blocked opening. Re-used boards sit shy of the old door stops.
  for (let i = 0; i < 6; i++) {
    const x = 0.14 * (i - 2.5)
    box(i % 2 ? pine : lacquer, [x, 1.033, 0.053], 0.137, 2.008, 0.026)
    box(i % 2 ? teal : flake, [x, 1.031, 0.067], 0.134, 1.991, 0.008)
    for (const y of [0.496, 1.605]) {
      const delta = 0.025 * x * (y < 1 ? 1 : -1)
      if (i === 0)
        at([0, y, 0], [0, 0, y < 1 ? 0.025 : -0.025], () => box(lacquer, [0, 0, 0.084], 0.843, 0.096, 0.025))
      for (const d of [-0.023, 0.023])
        rod(iron, [x + d, y + d + delta, 0.095], [x + d, y + d + delta, 0.102], 0.005, 0.004, 6)
    }
  }
  box(dark, [0, 0.024, 0.058], 1.102, 0.043, 0.107)
  const graphite = plain(0x44372b)
  const digits = [
    '01230',
    '12',
    '014532',
    '0145423',
    '05412',
    '105423',
    '1053245',
    '012',
    '014505324',
    '50145423',
  ]
  // A few irregular graphite numerals, each squeezed into the width of the rail.
  function date(year: number, y: number, i: number) {
    const pts = [
      [0, 1],
      [0.61, 1],
      [0.61, 0],
      [0, 0],
      [0.61, 0.5],
      [0, 0.5],
    ]
    for (const [k, n] of [8, year].entries()) {
      const p = digits[n]
      const point = (d: string): XYZ => {
        const [a, b] = pts[+d]
        return [0.466 + k * 0.028 + 0.031 * a + 0.003 * b, y + 0.026 + b * 0.031, 0.095 + i * 0.00002]
      }
      for (let j = 1; j < p.length; j++) ribbon(graphite, point(p[j - 1]), point(p[j]), 0.0024, 0.0018)
    }
  }
  for (const [i, y] of [0.874, 0.966, 1.074, 1.156, 1.252, 1.334, 1.394].entries()) {
    const dx = 0.004 * cos(i * 2)
    const m = i === 6 ? oxide : graphite
    ribbon(m, [0.439 + dx, y, 0.095], [0.527 - dx, y + dx, 0.095], 0.0039, 0.002)
    ribbon(m, [0.437 + dx, y - 0.002, 0.095], [0.455, y + 0.006, 0.095], 0.0029, 0.002)
    date(i + 2, y - 0.017, i)
  }
  // A last red stroke without a date above the earlier marks.
  ribbon(oxide, [0.433, 1.561, 0.095], [0.54, 1.568, 0.095], 0.005, 0.002)
  // 明, crudely penned in red pencil.
  const glyph = [
    [
      [0, 0],
      [0, 7],
      [3.1, 7],
      [3.1, 1],
      [0, 1],
    ],
    [
      [0, 4],
      [3.1, 4],
    ],
    [
      [3.2, -1],
      [4.5, 1.8],
      [4.5, 8],
      [8, 8],
      [8, -0.6],
      [6.4, 0.2],
    ],
    [
      [4.5, 5.5],
      [8, 5.5],
    ],
    [
      [4.5, 2.8],
      [8, 2.8],
    ],
  ]
  for (const path of glyph) {
    const v = path.map(([x, y]) => [0.45 + 0.01 * x + 0.001 * y, 1.69 + 0.009 * y, 0.096] as XYZ)
    for (let i = 1; i < v.length; i++) ribbon(oxide, v[i - 1], v[i], 0.0048, 0.0028)
  }
  solid([0, 0, 0.05], 1.116, 0.099)
}

function deskLamp() {
  // Mint-green enamel with two rolled edges, a sprung neck and a ceramic holder.
  turned(jade, [
    [0.104, 0],
    [0.112, 0.005],
    [0.108, 0.022],
    [0.093, 0.036],
    [0.046, 0.049],
    [0.001, 0.05],
  ])
  band(black, 0.006, 0.11, 0.004)
  rod(cream, [0.041, 0.041, 0.061], [0.041, 0.053, 0.061], 0.011)
  rod(iron, [0, 0.047, 0], [0, 0.079, 0], 0.024, 0.02)
  const neck: XYZ[] = [
    [0, 0.074, 0],
    [-0.013, 0.203, 0],
    [0.017, 0.349, 0.017],
    [0.083, 0.467, 0.045],
    [0.163, 0.506, 0.08],
    [0.214, 0.485, 0.106],
  ]
  wire(chrome, neck, 0.0125, 29, 9)
  for (let i = 0; i < 7; i++) band(iron, 0.081 + i * 0.015, 0.0125, 0.0028, 10)
  at([0.218, 0.424, 0.125], [-0.185, 0, 0.267], () => {
    rod(black, [0, 0.054, 0], [0, 0.112, 0], 0.026, 0.022, 15)
    turned(
      jade,
      [
        [0.118, -0.049],
        [0.113, -0.033],
        [0.086, 0.035],
        [0.064, 0.067],
        [0.033, 0.075],
        [0.018, 0.077],
      ],
      28,
    )
    turned(
      lit(0xffce83, 0.83),
      [
        [0.017, 0.066],
        [0.054, 0.054],
        [0.077, 0.032],
        [0.104, -0.028],
        [0.116, -0.049],
      ],
      24,
    )
    band(jade, -0.048, 0.118, 0.0053, 28)
    oval(lit(0xffdf9b, 4), [0, 0.007, 0], 0.073, 0.094, 0.073, 16)
    rod(cream, [0, 0.049, 0], [0, 0.068, 0], 0.024)
  })
}

function portrait() {
  // The photograph itself stays a single uncropped 4:3 rectangle.
  at([-0.915, 0.94, -6.23], [-0.237, -0.052, 0], () => {
    box(dark, [0, 0, -0.019], 0.428, 0.336, 0.02)
    box(paperWhite, [0, 0, -0.007], 0.391, 0.298, 0.006)
    panel(print('family', 0.1), origin, 0.348, 0.261)
    for (const s of sides) {
      box(lacquer, [s * 0.203, 0, 0.002], 0.026, 0.332, 0.029)
      box(lacquer, [0, s * 0.157, 0.002], 0.381, 0.025, 0.029)
      box(brass, [s * 0.188, 0, 0.009], 0.004, 0.295, 0.007)
      box(brass, [0, s * 0.143, 0.009], 0.372, 0.004, 0.007)
      for (const y of [-0.154, 0.154]) oval(brass, [s * 0.202, y, 0.016], 0.009, 0.009, 0.004, 6)
    }
  })
  ribbon(dark, [-0.913, 0.997, -6.28], [-0.913, 0.763, -6.414], 0.089, 0.016)
  box(lacquer, [-0.914, 0.772, -6.195], 0.37, 0.024, 0.069)
}

function studies() {
  // Red square-copy exercise paper, a half-written row, and a broken pencil.
  box(glassBlue, [0, 0.006, 0], 0.33, 0.012, 0.215)
  box(paperWhite, [0, 0.017, 0], 0.326, 0.011, 0.211)
  const rule = plain(0xcd8062, 0.08)
  for (const s of sides) {
    const x = s * 0.081
    for (let i = -4; i < 5; i++) box(rule, [x + i * 0.0178, 0.0233, 0], 0.00065, 0.0006, 0.174)
    for (let i = -5; i <= 5; i++) box(rule, [x, 0.0233, i * 0.0174], 0.142, 0.0006, 0.00065)
  }
  box(dark, [0, 0.023, 0], 0.002, 0.0014, 0.208)
  for (let k = 0; k < 21; k++) {
    const x = 0.143 - 0.0178 * Math.floor(k / 9),
      z = -0.0783 + 0.0174 * (k % 9)
    for (const j of [-1, 1]) box(ink, [x + 0.003 * j, 0.0243, z], 0.0009, 0.0008, 0.0101)
    box(ink, [x, 0.0245, z - 0.0035], 0.009, 0.0008, 0.0009)
    box(ink, [x, 0.0245, z + 0.003], 0.009, 0.0008, 0.0009)
  }
  rod(oxide, [-0.13, 0.029, 0.064], [-0.039, 0.029, -0.052], 0.004, 0.004, 6)
  rod(bamboo, [-0.039, 0.029, -0.052], [-0.032, 0.029, -0.061], 0.004, 0.0008, 6)
  rod(ink, [-0.033, 0.029, -0.059], [-0.03, 0.029, -0.063], 0.001, 0.0005, 6)
}

// A little green double-decker made out of painted blocks. The front four
// windows and domed wheels remain readable from the foot of the bed.
function bus() {
  box(jade, [0, 0.047, 0], 0.174, 0.051, 0.069)
  box(cream, [0, 0.092, 0], 0.173, 0.044, 0.068)
  box(jade, [0, 0.117, 0], 0.17, 0.009, 0.064)
  for (const s of sides) {
    for (const y of [0.056, 0.095]) {
      for (let i = -2; i <= 2; i++) box(glassBlue, [i * 0.032, y, 0.0346 * s], 0.027, 0.024, 0.003)
      for (const k of sides) box(glassBlue, [s * 0.087, y, 0.015 * k], 0.003, 0.024, 0.027)
    }
    for (const x of [-0.051, 0.048]) {
      rod(black, [x, 0.02, 0.03 * s], [x, 0.02, 0.039 * s], 0.02, 0.02, 12)
      rod(rim, [x, 0.02, 0.038 * s], [x, 0.02, 0.04 * s], 0.01, 0.009, 9)
    }
    box(oxide, [-0.088, 0.036, 0.021 * s], 0.003, 0.007, 0.009)
    box(cream, [0.087, 0.035, 0.024 * s], 0.003, 0.007, 0.009)
  }
}

function desk() {
  solid([-1.011, 0, -6.205], 1.359, 0.561)
  const surface = 0.76
  box(lacquer, [-1.011, surface - 0.023, -6.205], 1.359, 0.046, 0.561)
  box(bamboo, [-1.011, surface - 0.015, -5.923], 1.331, 0.012, 0.009)
  for (const s of sides)
    for (const f of sides) {
      const x = -1.011 + s * 0.609,
        z = -6.205 + f * 0.205
      box(dark, [x, 0.36, z], 0.074, 0.72, 0.065)
      box(iron, [x, 0.029, z], 0.081, 0.058, 0.071)
    }
  box(dark, [-1.011, 0.571, -6.435], 1.21, 0.312, 0.026)
  box(lacquer, [-1.013, 0.64, -6.172], 1.277, 0.165, 0.404)
  for (const s of sides) {
    box(pine, [-1.011 + s * 0.304, 0.644, -5.96], 0.586, 0.141, 0.027)
    box(lacquer, [-1.011 + s * 0.304, 0.65, -5.944], 0.562, 0.116, 0.009)
    at([-1.011 + s * 0.304, 0.658, -5.938], 0, () => {
      box(brass, origin, 0.127, 0.038, 0.009)
      wire(
        iron,
        [
          [-0.047, 0, 0.006],
          [-0.047, -0.026, 0.031],
          [0.047, -0.026, 0.031],
          [0.047, 0, 0.006],
        ],
        0.0068,
        8,
      )
    })
  }
  stool(-1.421, -5.856, 0, dark)
  solid([-1.421, 0, -5.856], 0.388, 0.347)
  portrait()
  at([-1.531, surface, -6.33], 0, deskLamp)
  wire(
    black,
    [
      [-1.602, 0.771, -6.338],
      [-1.694, 0.768, -6.408],
      [-1.724, 0.707, -6.425],
      [-1.739, 0.248, -6.461],
      [-1.583, 0.061, -6.514],
      [-0.987, 0.043, -6.528],
    ],
    0.004,
    21,
    5,
  )
  at([-1.095, surface, -6.054], 0.041, studies)
  at([-1.497, surface, -6.095], -0.23, bus)
  for (let i = 0; i < 5; i++) {
    at([-0.535, surface + i * 0.037, -6.265], 0.087 * cos(i * 4), () => {
      box([oxide, glassBlue, jade, dark, red][i], [0, 0.018, 0], 0.215, 0.036, 0.283)
      box(paperWhite, [0, 0.019, 0.008], 0.209, 0.028, 0.272)
    })
  }
  at([-0.678, surface, -6.028], 0, () => {
    rod(cream, [0, 0, 0], [0, 0.116, 0], 0.037, 0.041, 18, false)
    band(glassBlue, 0.116, 0.041, 0.003)
    rod(ink, [0, 0.102, 0], [0, 0.104, 0], 0.039)
    for (let i = 0; i < 7; i++) {
      const x = sin(i * 2.33),
        z = cos(i * 2.33)
      const m = [oxide, ink, jade, glassBlue, bamboo][i % 5]
      const y = 0.183 + 0.047 * x
      rod(m, [x * 0.019, 0.098, z * 0.019], [x * 0.061, y, z * 0.061], 0.004, 0.004, 6)
    }
  })
  carton([-0.583, 0.001, -6.217], 0.368, 0.262, 0.306)
}

// Right-hand worktop, facing out from the tiled wall towards the kitchen aisle.
// Make a continuous pressed-steel sink with radiused corners, return lip,
// sloped floor and an actual drain recess rather than a dark panel.
function sink() {
  const contour = (r: number, y: number, a: number): XYZ => {
    const sq = (n: number) => Math.sign(n) * Math.pow(Math.abs(n), 0.348)
    return [0.337 * r * sq(cos(a)), y, 0.201 * r * sq(-sin(a))]
  }
  const sections = [
    [1.052, 0.855],
    [1.051, 0.868],
    [1.033, 0.876],
    [0.934, 0.876],
    [0.916, 0.869],
    [0.884, 0.85],
    [0.796, 0.72],
    [0.762, 0.707],
    [0.65, 0.703],
    [0.075, 0.698],
  ]
  const facets = 48
  drape(
    pewter,
    facets,
    sections.length - 1,
    (u, v) => {
      const [r, y] = sections[Math.round(v * (sections.length - 1))]
      return contour(r, y, u * tau)
    },
    [1.64, 0.51],
  )
  rod(iron, [0, 0.686, 0], [0, 0.699, 0], 0.044, 0.046, 19)
  band(chrome, 0.7, 0.042, 0.0025)
  for (let j = 0; j < 7; j++) {
    const a = (tau * j) / 7
    const x = 0.024 * sin(a),
      z = 0.024 * cos(a)
    rod(black, [x, 0.699, z], [x, 0.701, z], 0.0055, 0.0055, 7)
  }
  // A single cold tap, a flexible arched spout and its cruciform handle.
  const water = mat('metal', 0xffedcc, 0.517, 0.86)
  rod(water, [0, 0.863, -0.251], [0, 0.89, -0.251], 0.049, 0.037)
  rod(water, [0, 0.88, -0.251], [0, 1.044, -0.251], 0.019)
  for (const y of [0.906, 0.977, 1.004, 1.046]) bandAt(water, [0, y, -0.251], 0.021, 0.004)
  rod(water, [0, 0.942, -0.252], [0.094, 0.952, -0.252], 0.032, 0.027, 14)
  rod(brass, [0.08, 0.95, -0.252], [0.08, 1.015, -0.252], 0.014)
  rod(chrome, [0.08, 1.001, -0.252], [0.08, 1.032, -0.252], 0.019)
  rod(glassBlue, [0.08, 1.031, -0.252], [0.08, 1.034, -0.252], 0.014)
  for (let i = 0; i < 4; i++) {
    const a = half * i + 0.236
    const tip: XYZ = [0.08 + 0.064 * sin(a), 1.016, -0.252 + 0.064 * cos(a)]
    rod(chrome, [0.08, 1.016, -0.252], tip, 0.007, 0.01)
    oval(chrome, tip, 0.024, 0.022, 0.024, 8)
  }
  wire(
    water,
    [
      [0, 1.035, -0.251],
      [0, 1.176, -0.25],
      [0, 1.262, -0.217],
      [0, 1.292, -0.139],
      [0, 1.278, -0.067],
      [0, 1.244, -0.027],
      [0, 1.209, -0.018],
    ],
    0.0135,
    28,
    10,
  )
  rod(rim, [0, 1.211, -0.018], [0, 1.177, -0.018], 0.019, 0.021)
  rod(ink, [0, 1.184, -0.018], [0, 1.176, -0.018], 0.016, 0.015)
  // Chipped bowl with a second, smaller one resting in it. Keep the
  // centre free to see straight down from the tap into the grate.
  at([0.157, 0.712, 0.016], [0.061, 0.03, -0.09], () => bowls(2))
  at([-0.172, 0.712, -0.024], [0.02, 0.16, -0.133], () => {
    oval(cream, [0, 0.009, 0], 0.103, 0.034, 0.048, 14)
    oval(plain(0x9b8b73), [0, 0.023, 0], 0.071, 0.012, 0.036)
    wire(
      cream,
      [
        [0.031, 0.013, 0],
        [0.052, 0.018, 0],
        [0.107, 0.041, 0],
        [0.131, 0.044, 0],
      ],
      0.008,
      9,
      7,
    )
    oval(cream, [0.128, 0.044, 0], 0.019, 0.014, 0.026, 8)
  })
}

function bandAt(m: Finish, p: XYZ, r: number, t: number, n = 16) {
  at(p, [half, 0, 0], () => loop(m, origin, r, t, n))
}
function bowls(count: number) {
  for (let i = 0; i < count; i++)
    at([0.002 * sin(i * 6), 0.022 * i, 0.002 * cos(i * 4)], 0, () => {
      turned(
        i % 3 === 1 ? linen : cream,
        [
          [0.031, 0.002],
          [0.036, 0.003],
          [0.037, 0.012],
          [0.056, 0.025],
          [0.074, 0.055],
          [0.079, 0.074],
          [0.075, 0.076],
          [0.071, 0.057],
          [0.054, 0.029],
          [0.033, 0.015],
          [0.001, 0.015],
        ],
        20,
      )
      band(i % 3 ? glassBlue : oxide, 0.075, 0.077, 0.0026, 20)
    })
}

function hob() {
  // Low tabletop stove, pressed drip trays, cast-iron trivets and knobs.
  box(black, [-0.611, 0.902, 0.339], 1.079, 0.081, 0.506)
  box(pewter, [-0.611, 0.919, 0.34], 1.093, 0.058, 0.528)
  box(glassBlue, [-0.611, 0.91, 0.606], 1.009, 0.042, 0.005)
  for (const x of [-0.893, -0.336]) {
    rod(iron, [x, 0.947, 0.364], [x, 0.958, 0.364], 0.174, 0.166, 24)
    bandAt(chrome, [x, 0.956, 0.364], 0.166, 0.003, 26)
    rod(black, [x, 0.958, 0.364], [x, 0.984, 0.364], 0.079, 0.076, 18)
    bandAt(brass, [x, 0.982, 0.364], 0.076, 0.005)
    if (x > -0.6) {
      for (let j = 0; j < 23; j++) {
        const a = (j * tau) / 23
        rod(
          lit(0x5fa6ff, 1.5),
          [x + 0.075 * cos(a), 0.983, 0.364 + 0.075 * sin(a)],
          [x + 0.081 * cos(a), 0.996 + 0.002 * sin(1.72 * j), 0.364 + 0.081 * sin(a)],
          0.004,
          0.002,
          4,
          false,
        )
      }
    }
    for (let j = 0; j < 5; j++)
      at([x, 0.973, 0.364], (j * tau) / 5, () => {
        box(iron, [0, 0.001, 0.13], 0.013, 0.036, 0.09)
        box(black, [0, 0.019, 0.122], 0.016, 0.013, 0.098)
      })
    at([x, 0.914, 0.608], [0, 0, x > -0.6 ? 0.88 : 0.102], () => {
      rod(brass, [0, 0, -0.002], [0, 0, 0.015], 0.037, 0.037, 16)
      rod(black, [0, 0, 0.015], [0, 0, 0.044], 0.033, 0.031, 16)
      box(black, [0, 0, 0.044], 0.017, 0.057, 0.028)
      box(paperWhite, [0, 0.021, 0.059], 0.0026, 0.012, 0.002)
    })
  }
  // Porcelain soup pot. The lid is slightly off centre; steam comes
  // through its hole rather than through a plastic knob.
  at([-0.336, 0.998, 0.364], 0, () => {
    const clay = mat('porcelain', 0xf6ca89, 0.44, 0.55)
    turned(
      clay,
      [
        [0.001, 0.001],
        [0.094, 0.001],
        [0.115, 0.012],
        [0.136, 0.035],
        [0.143, 0.079],
        [0.146, 0.115],
        [0.143, 0.142],
        [0.131, 0.169],
        [0.133, 0.186],
        [0.124, 0.188],
        [0.117, 0.177],
        [0.121, 0.145],
        [0.001, 0.134],
      ],
      32,
    )
    for (const y of [0.116, 0.128, 0.14]) band(y === 0.128 ? oxide : glassBlue, y, 0.144, 0.0028, 28)
    band(dark, 0.186, 0.13, 0.007, 32)
    for (const s of sides)
      wire(
        clay,
        [
          [s * 0.133, 0.121, -0.052],
          [s * 0.184, 0.126, -0.043],
          [s * 0.203, 0.14, 0.001],
          [s * 0.181, 0.135, 0.048],
          [s * 0.136, 0.116, 0.055],
        ],
        0.014,
        14,
        9,
      )
    at([-0.021, 0, 0.003], [0, 0, -0.03], () => {
      turned(
        clay,
        [
          [0.116, 0.183],
          [0.129, 0.19],
          [0.126, 0.195],
          [0.097, 0.201],
          [0.062, 0.207],
          [0.024, 0.21],
          [0.001, 0.211],
        ],
        32,
      )
      band(oxide, 0.197, 0.112, 0.002, 28)
      rod(black, [-0.028, 0.208, 0], [-0.028, 0.221, 0], 0.014, 0.013)
      oval(black, [-0.028, 0.228, 0], 0.052, 0.024, 0.052, 12)
      bandAt(iron, [0.024, 0.211, 0], 0.007, 0.0018, 10)
      rod(black, [0.024, 0.209, 0], [0.024, 0.212, 0], 0.006, 0.006, 10)
    })
  })
  // A hand-hammered wok nesting in its heavy ring.
  at([-0.893, 0.979, 0.364], -0.32, () => {
    const blackened = mat('metal', 0x594c43, 0.419, 0.55)
    turned(
      blackened,
      [
        [0.001, 0.005],
        [0.071, 0.012],
        [0.112, 0.026],
        [0.145, 0.043],
        [0.181, 0.069],
        [0.203, 0.096],
        [0.218, 0.128],
        [0.216, 0.132],
        [0.212, 0.129],
        [0.199, 0.098],
        [0.177, 0.072],
        [0.143, 0.046],
        [0.111, 0.03],
        [0.069, 0.017],
        [0.001, 0.009],
      ],
      30,
    )
    band(iron, 0.129, 0.216, 0.004, 30)
    for (const s of sides) {
      wire(
        iron,
        [
          [s * 0.203, 0.104, -0.05],
          [s * 0.239, 0.14, -0.061],
          [s * 0.27, 0.159, -0.037],
          [s * 0.27, 0.157, 0.04],
          [s * 0.244, 0.142, 0.057],
          [s * 0.203, 0.104, 0.05],
        ],
        0.009,
        16,
        7,
      )
      for (const f of sides) oval(brass, [0.201 * s, 0.102, 0.051 * f], 0.018, 0.018, 0.018, 7)
    }
    at([0.022, 0.049, 0.081], [-0.588, 0.22, 0], () => {
      box(bamboo, [0, 0.001, 0.014], 0.065, 0.009, 0.101)
      rod(bamboo, [0, 0.002, 0.028], [0, 0.01, 0.291], 0.016, 0.009)
    })
  })
}

function shelfBrackets(y: number, width: number, depth: number) {
  box(lacquer, [0, y - 0.015, depth * 0.5], width, 0.03, depth)
  for (const s of sides) {
    const x = s * width * 0.418
    box(iron, [x, y - 0.11, 0.009], 0.029, 0.215, 0.018)
    box(iron, [x, y - 0.036, depth * 0.445], 0.028, 0.012, depth * 0.885)
    ribbon(iron, [x, y - 0.197, 0.013], [x, y - 0.037, depth * 0.761], 0.023, 0.01)
  }
}

function condiment(i: number) {
  const m = [plain(0x42281b, 0.77), plain(0x25442c, 0.81), plain(0x7e4427, 0.79)][i % 3]
  const tall = i % 2 === 0
  const h = tall ? 0.293 : 0.197
  turned(
    m,
    [
      [0.001, 0.001],
      [0.032, 0.001],
      [0.04, 0.005],
      [0.041, h * 0.57],
      [0.04, h * 0.634],
      [0.036, h * 0.675],
      [0.019, h * 0.747],
      [0.016, h],
      [0.001, h],
    ],
    13,
  )
  rod(i === 1 ? jade : i % 2 ? oxide : red, [0, h - 0.011, 0], [0, h + 0.008, 0], 0.02, 0.019, 12)
  // Narrow cuts of the old shop's sauce shelf printed onto the fronts.
  const cols = [0.005, 0.066, 0.135, 0.206, 0.278, 0.346, 0.416]
  const w = 0.917
  const label: Finish = {
    ...print('shelves', 0.026, [cols[i % cols.length], 0.385, 0.048, 0.054]),
    spec: 0.26,
  }
  drape(
    label,
    8,
    1,
    (u, v) => [0.0419 * sin((u - 0.5) * w * 2), 0.038 + 0.068 * v, 0.0419 * cos((u - 0.5) * w * 2)],
    [1, 1],
  )
}

function hood() {
  box(iron, [0, 2.178, 0.157], 0.979, 0.258, 0.312)
  for (const s of sides) {
    box(grey, [s * 0.499, 2.093, 0.209], 0.025, 0.204, 0.418)
    box(iron, [s * 0.521, 2.06, 0.27], 0.018, 0.124, 0.447)
  }
  at([0, 2.173, 0.371], [0.609, 0, 0], () => {
    box(grey, origin, 0.998, 0.179, 0.024)
    box(black, [0, 0.033, 0.016], 0.63, 0.044, 0.008)
    for (let i = -3; i <= 3; i++)
      box(i === 1 ? oxide : cream, [0.04 * i - 0.113, 0.033, 0.029], 0.026, 0.022, 0.026)
  })
  box(iron, [0, 2.007, 0.246], 1.074, 0.074, 0.48)
  box(rim, [0, 2.001, 0.487], 1.088, 0.081, 0.026)
  for (const s of sides) {
    box(black, [s * 0.261, 1.967, 0.246], 0.439, 0.011, 0.363)
    for (let j = -6; j <= 6; j++) box(grey, [s * 0.261, 1.961, 0.246 + 0.026 * j], 0.411, 0.006, 0.012)
  }
  rod(grey, [0, 2.302, 0.156], [0, 2.666, 0.156], 0.114, 0.114, 18)
  for (let i = 0; i < 11; i++) bandAt(iron, [0, 2.314 + i * 0.033, 0.156], 0.116, 0.0034, 18)
  wire(
    black,
    [
      [0.442, 2.11, 0.062],
      [0.607, 2.179, 0.054],
      [0.697, 2.413, 0.029],
      [0.686, 2.662, 0.024],
    ],
    0.009,
    14,
  )
}

function utensils() {
  rod(rim, [-0.602, 1.753, 0.093], [0.592, 1.753, 0.093], 0.011)
  for (const s of sides) rod(iron, [s * 0.56, 1.753, 0], [s * 0.56, 1.753, 0.102], 0.021)
  for (let i = 0; i < 6; i++) {
    const x = [-0.423, -0.25, -0.059, 0.107, 0.272, 0.442][i]
    wire(
      chrome,
      [
        [x, 1.709, 0.113],
        [x, 1.768, 0.103],
        [x, 1.765, 0.082],
        [x, 1.721, 0.085],
        [x, 1.681, 0.112],
        [x, 1.694, 0.131],
      ],
      0.0038,
      10,
      5,
    )
    at([x, 1.694, 0.112], [0.04, -0.22 * cos(i), 0.065 * sin(i * 2)], () => {
      loop(iron, origin, 0.014, 0.0034, 11)
      if (i === 5) {
        // A scarred end-grain chopping board, hung by a hemp loop.
        wire(
          bamboo,
          [
            [-0.026, -0.052, 0.004],
            [0, -0.006, 0],
            [0.026, -0.052, 0.004],
          ],
          0.004,
          7,
        )
        rod(dark, [0, -0.077, 0.036], [0, -0.311, 0.036], 0.031, 0.041, 12)
        rod(pine, [0, -0.216, 0.023], [0, -0.216, 0.079], 0.132, 0.133, 26)
        for (let k = 0; k < 12; k++)
          ribbon(
            dark,
            [-0.06 + 0.027 * sin(k), -0.191 + k * 0.006, 0.08],
            [0.028 + 0.046 * cos(k), -0.167 - 0.012 * k, 0.081],
            0.0014,
            0.001,
          )
      } else {
        const len = [0.267, 0.24, 0.293, 0.33, 0.25][i]
        rod(rim, [0, -0.012, 0], [0, -len, 0.013], 0.005, 0.008, 7)
        rod(
          i === 3 ? jade : i % 2 ? bamboo : black,
          [0, -0.027, 0.001],
          [0, -0.138, 0.005],
          0.0125,
          0.0125,
          8,
        )
        if (i === 2) {
          loop(chrome, [0, -len - 0.059, 0.017], 0.064, 0.003, 24)
          for (let j = -4; j <= 4; j++) {
            const a = j * 0.012,
              b = sqrt(0.061 ** 2 - a * a)
            for (let t = 0; t <= 1; t++) {
              const p = (s: number, f: number): XYZ => [t ? a : s, -len - 0.059 + (t ? s : a), 0.017 - f]
              wire(
                iron,
                [p(-b, 0), p(-b * 0.5, b * 0.373), p(0, b * 0.5), p(b * 0.5, b * 0.373), p(b, 0)],
                0.0014,
                7,
                4,
              )
            }
          }
        } else if (i === 3 || i === 0) {
          oval(pewter, [0, -len - 0.041, 0.027], 0.097, 0.107, 0.044, 15)
          oval(iron, [0, -len - 0.042, 0.047], 0.077, 0.087, 0.017, 14)
        } else {
          box(i === 4 ? pine : rim, [0, -len - 0.032, 0.019], 0.076, 0.079, 0.008)
          if (i === 1)
            for (let k = -2; k <= 2; k++) box(black, [k * 0.012, -len - 0.031, 0.024], 0.003, 0.041, 0.001)
        }
      }
    })
  }
}

function cooktop() {
  solid([0, 0, 0.319], 2.643, 0.638)
  box(dark, [0, 0.341, 0.28], 2.54, 0.632, 0.541)
  box(dark, [0, 0.739, 0.543], 2.54, 0.144, 0.024)
  box(teal, [0, 0.093, 0.292], 2.566, 0.096, 0.531)
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * 0.418
    box(i % 3 ? teal : flake, [x, 0.455, 0.574], 0.411, 0.673, 0.039)
    box(iron, [x, 0.441, 0.596], 0.344, 0.543, 0.006)
    box(teal, [x, 0.441, 0.603], 0.333, 0.528, 0.011)
    const h = x + (i % 2 ? -0.142 : 0.142)
    wire(
      brass,
      [
        [h, 0.576, 0.605],
        [h, 0.576, 0.645],
        [h, 0.701, 0.645],
        [h, 0.701, 0.605],
      ],
      0.007,
      10,
      7,
    )
    for (const y of [0.206, 0.652])
      rod(
        iron,
        [x - (i % 2 ? -0.194 : 0.194), y, 0.597],
        [x - (i % 2 ? -0.194 : 0.194), y + 0.06, 0.597],
        0.007,
      )
  }
  const tile = mat('ceramic', 0xfff2d8, 0.912, 0.49)
  box(tile, [-0.448, 0.828, 0.325], 1.718, 0.061, 0.628)
  box(tile, [1.177, 0.828, 0.325], 0.27, 0.061, 0.628)
  for (const z of [0.08, 0.585]) box(tile, [0.733, 0.828, z], 0.695, 0.061, z < 0.2 ? 0.138 : 0.108)
  box(pewter, [0, 0.837, 0.645], 2.637, 0.056, 0.021)
  box(iron, [0, 0.812, 0.645], 2.637, 0.008, 0.023)
  box(tile, [0, 0.904, 0.017], 2.613, 0.158, 0.035)
  // The cabinet top is open below the bowl.
  at([0.745, 0, 0.344], 0, sink)
  at([0.224, 0.861, 0.366], 0, () => {
    box(grey, origin, 0.346, 0.016, 0.482)
    for (let j = -4; j <= 4; j++) rod(rim, [j * 0.034, 0.008, -0.217], [j * 0.034, 0.008, 0.221], 0.004)
    bowls(3)
    for (let i = -1; i < 3; i++)
      rod(
        i % 2 ? bamboo : oxide,
        [i * 0.009, 0.015, 0.143],
        [0.108 + i * 0.009, 0.016, -0.049],
        0.003,
        0.004,
        6,
      )
  })
  at([1.191, 0.859, 0.141], 0.146, () => condiment(1))
  at([1.15, 0.859, 0.258], 0.04, () => condiment(0))
  at([1.194, 0.879, 0.423], -0.18, () => {
    box(jade, origin, 0.121, 0.036, 0.172)
    oval(cream, [0, 0.031, 0], 0.092, 0.044, 0.127, 12)
  })
  hob()
  at([-0.623, 0, 0], 0, hood)
  at([-0.619, 0, 0], 0, utensils)
  at([0.69, 1.7, 0], 0, () => {
    shelfBrackets(0, 1.048, 0.231)
    for (let i = 0; i < 5; i++) at([-0.423 + i * 0.101, 0, 0.106], 0.224 * sin(i * 3), () => condiment(i))
    at([0.136, 0, 0.128], 0, () => bowls(4))
    at([0.356, 0, 0.128], 0, () => bowls(2))
    shelfBrackets(0.436, 1.047, 0.241)
    at([-0.286, 0.436, 0.115], 0, () => bowls(3))
    for (let i = 0; i < 4; i++) {
      const x = i * 0.156 - 0.059
      rod(i % 2 ? glassBlue : oxide, [x, 0.436, 0.114], [x, 0.625, 0.114], 0.06, 0.06, 17)
      rod(i % 2 ? cream : brass, [x, 0.621, 0.114], [x, 0.639, 0.114], 0.063, 0.063, 17)
      for (const y of [0.455, 0.604]) bandAt(cream, [x, y, 0.114], 0.06, 0.003)
    }
  })
}

// Red moulded pail. Keep all of it in one named moving set, including
// the dark water, the floating ladle and the folded wire handle.
function pail() {
  const shell: Finish = { ...plain(0xd72a19, 0.53), shadow: false }
  const edge: Finish = { ...plain(0xe73e22, 0.47), shadow: false }
  const handle: Finish = { ...rim, shadow: false }
  const enamel: Finish = { ...cream, shadow: false }
  const surface: Finish = { ...plain(0x38655d, 0.92), shadow: false }
  turned(
    shell,
    [
      [0.001, 0.004],
      [0.166, 0.004],
      [0.174, 0.011],
      [0.179, 0.044],
      [0.209, 0.358],
      [0.218, 0.444],
      [0.218, 0.462],
      [0.209, 0.462],
      [0.202, 0.376],
      [0.197, 0.211],
      [0.16, 0.017],
      [0.001, 0.017],
    ],
    36,
  )
  for (const y of [0.381, 0.397, 0.44, 0.454]) band(edge, y, 0.179 + 0.09 * y, 0.0058, 32)
  turned(
    edge,
    [
      [0.225, 0.442],
      [0.227, 0.463],
      [0.226, 0.472],
      [0.217, 0.475],
      [0.209, 0.473],
      [0.208, 0.451],
    ],
    34,
  )
  band(edge, 0.014, 0.173, 0.003, 34)
  rod(surface, [0, 0.397, 0], [0, 0.401, 0], 0.204, 0.204, 36)
  band({ ...plain(0x9bafb1, 0.84), shadow: false }, 0.401, 0.201, 0.0014, 36)
  for (const s of sides) {
    rod(shell, [s * 0.212, 0.411, 0], [s * 0.229, 0.411, 0], 0.027, 0.026, 13)
    rod(handle, [s * 0.226, 0.411, 0], [s * 0.237, 0.411, 0], 0.01, 0.01)
  }
  wire(
    handle,
    Array.from({ length: 15 }, (_, i) => {
      const a = (pi * i) / 14
      return [0.234 * cos(a), 0.411 - 0.133 * sin(a), 0.217 * sin(a)]
    }),
    0.005,
    24,
  )
  // The centre of the lowered bail is farther out than the taper of the shell.
  at([0.013, 0.401, 0.025], -0.67, () => {
    turned(
      enamel,
      [
        [0.001, -0.022],
        [0.052, -0.022],
        [0.066, -0.009],
        [0.077, 0.032],
        [0.077, 0.041],
        [0.072, 0.041],
        [0.064, -0.004],
        [0.052, -0.016],
        [0.001, -0.016],
      ],
      21,
    )
    band({ ...glassBlue, shadow: false }, 0.04, 0.076, 0.003, 24)
    rod(enamel, [0.065, 0.033, 0], [0.211, 0.122, 0], 0.012, 0.018)
    oval(enamel, [0.211, 0.122, 0], 0.033, 0.039, 0.029, 8)
  })
}

// Bamboo steamer baskets. The lid has two layers of crossing strips and a
// bent bamboo pull. The metal staples follow the overlap in the split cane.
function steamers() {
  for (let i = 0; i < 3; i++)
    at([0, 0.088 * i, 0], i * 0.26, () => {
      rod(bamboo, [0, 0.002, 0], [0, 0.088, 0], 0.165, 0.165, 26)
      for (const y of [0.008, 0.075]) band(lacquer, y, 0.165, 0.0033, 28)
      for (let j = 0; j < 6; j++)
        at(origin, (j * tau) / 6, () => {
          box(pine, [0, 0.045, 0.165], 0.016, 0.074, 0.004)
          for (const y of [0.027, 0.061]) rod(iron, [-0.009, y, 0.167], [0.009, y, 0.167], 0.0018, 0.0018, 5)
        })
    })
  rod(lacquer, [0, 0.263, 0], [0, 0.272, 0], 0.166, 0.166, 26)
  band(pine, 0.283, 0.161, 0.005, 26)
  for (const h of [0, 1])
    at(origin, 0.31 + h * half, () => {
      for (let i = -8; i <= 8; i++) {
        const x = 0.018 * i
        const depth = 2 * sqrt(0.16 ** 2 - x * x)
        box(i % 3 ? bamboo : pine, [x, 0.274 + h * 0.005, 0], 0.013, 0.004, depth)
      }
    })
  wire(
    lacquer,
    [
      [-0.04, 0.282, 0],
      [-0.03, 0.317, 0],
      [0.004, 0.325, 0],
      [0.035, 0.317, 0],
      [0.046, 0.282, 0],
    ],
    0.0075,
    12,
  )
}

function clothRail() {
  for (const s of sides) {
    rod(iron, [0.313 * s, 1.709, 0], [0.313 * s, 1.709, 0.119], 0.015)
    rod(pewter, [0.313 * s, 1.709, 0], [0.313 * s, 1.709, 0.025], 0.036)
  }
  rod(chrome, [-0.336, 1.709, 0.099], [0.336, 1.709, 0.099], 0.011)
  for (const s of sides) {
    const cloth: Cloth = (u, v) => {
      const x = u - 0.5
      const fold = (0.021 * sin(18 * x + 2 * v) + 0.01 * cos(27 * x + 3 * v)) * (1 - v ** 6)
      return [
        s * 0.184 + 0.226 * x + 0.012 * cos(v * 3 + s),
        1.709 - (1 - v) * (s > 0 ? 0.624 : 0.45) + 0.009 * cos(18 * x) * (1 - v),
        0.119 + fold + 0.015 * (1 - v),
      ]
    }
    drape(s < 0 ? linen : mat('porcelain', 0x49968b, 0.413, 0.07), 18, 14, cloth, [0.237, 0.562], 0.003)
    for (const v of [0.041, 0.071, 0.831])
      drape(
        s < 0 ? oxide : cream,
        18,
        1,
        (u, t) => {
          const [x, y, z] = cloth(u, v + 0.02 * t)
          return [x, y, z + 0.002]
        },
        [1, 1],
      )
    drape(
      linen,
      18,
      6,
      (u, t) => {
        const [x, y, z] = cloth(u, 1)
        return [x, y + 0.02 * sin(pi * t), z - 0.02 + 0.02 * cos(pi * t)]
      },
      [0.226, 0.063],
      0.002,
    )
  }
}

function larder() {
  solid([0, 0, 0.206], 1.101, 0.412)
  box(lacquer, [0, 0.782, 0.208], 1.12, 0.043, 0.411)
  for (const s of sides) {
    const x = s * 0.514
    for (const z of [0.037, 0.354]) box(dark, [x, 0.385, z], 0.044, 0.768, 0.052)
    for (let j = 0; j < 4; j++) box(pine, [x, 0.122 + 0.174 * j, 0.208], 0.026, 0.062, 0.334)
  }
  for (const y of [0.107, 0.487]) box(lacquer, [0, y, 0.204], 1.063, 0.033, 0.381)
  at([0.252, 0.804, 0.207], -0.357, steamers)
  at([-0.263, 0.804, 0.194], 0.28, () => {
    const clay = mat('porcelain', 0xb86231, 0.648, 0.38)
    turned(
      clay,
      [
        [0.001, 0.002],
        [0.093, 0.002],
        [0.112, 0.018],
        [0.136, 0.095],
        [0.14, 0.195],
        [0.128, 0.24],
        [0.101, 0.276],
        [0.098, 0.31],
        [0.001, 0.31],
      ],
      26,
    )
    for (const y of [0.139, 0.16, 0.18]) band(dark, y, 0.141, 0.002)
    turned(
      lacquer,
      [
        [0.108, 0.299],
        [0.108, 0.312],
        [0.093, 0.323],
        [0.015, 0.328],
        [0.001, 0.328],
      ],
      18,
    )
    oval(iron, [0, 0.334, 0], 0.057, 0.034, 0.051, 12)
  })
  for (let i = 0; i < 3; i++) at([0.062 + i * 0.176, 0.504, 0.188], 0, () => bowls(i + 2))
  for (let j = 0; j < 3; j++) at([-0.411 + j * 0.139, 0.504, 0.177], 0.35, () => condiment(3))
  carton([0.208, 0.125, 0.206], 0.439, 0.306, 0.28)
  at([-0.281, 0.125, 0.205], 0, () => {
    rod(oxide, [0, 0, 0], [0, 0.26, 0], 0.102, 0.128, 22)
    band(brass, 0.233, 0.126, 0.005)
    rod(lacquer, [0, 0.26, 0], [0, 0.281, 0], 0.132, 0.131, 22)
    oval(black, [0, 0.293, 0], 0.056, 0.03, 0.052)
  })
  at([-0.061, 1.763, 0], 0, () => {
    shelfBrackets(0, 0.951, 0.228)
    for (let i = 0; i < 6; i++) at([-0.36 + i * 0.143, 0, 0.13], 0.084 * sin(i), () => condiment(i))
  })
  paper(6, [0.194, 1.362, 0.032], 0.261, 0.276, 0.023)
}

export function backrooms() {
  at([-2.276, 0, -5.343], 0, bunks)
  at([-2.72, 0, -3.927], half, wardrobe)
  at([-0.16, 0, -5.124], -half, growth)
  desk()
  at([2.29, 0, -5], -half, cooktop)
  at([-0.027, 0, -4.302], half, larder)
  at([-0.026, 0, -5.382], half, clothRail)
  at([0.285, 0, -5.42], 0, () => moving('pail', pail))
}
