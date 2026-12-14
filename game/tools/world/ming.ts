// The loft at the other end of the passage. Coordinates follow the passage
// (+X towards the door). Local Y begins at the floor and Z at its centre.
import { BufferGeometry, Float32BufferAttribute, LatheGeometry, Vector2 } from 'three'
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
import { black, brass, grey, iron, pine, rim, steel, stool } from './fixtures'
import { slippers } from './household'

const { sin, cos, exp } = Math
const half = pi / 2,
  tau = 2 * pi
const o: XYZ = [0, 0, 0]
const red = plain(0xc6341c, 0.45),
  ink = plain(0x23201a, 0.15),
  ivory = plain(0xeee6c7, 0.48)
const chrome = mat('metal', 0xece7da, 0.33, 0.94),
  jade = mat('metal', 0x4b9182, 0.6, 0.67)
const brown = mat('wood', 0x805139, 1.065, 0.39),
  honey = mat('wood', 0xd99d62, 1.18, 0.47),
  walnut = mat('wood', 0x562e26, 1.133, 0.44)
const duck = mat('jade', 0xaec4b8, 1.742),
  lime = mat('stucco', 0xf3e0ca, 1.74, 0.075)
const cotton = mat('porcelain', 0xf6ead5, 0.45, 0.09)
const leaf = plain(0xe0ca9d, 0.08)
const inkBlue = plain(0x223855, 0.31)
const label = (x: number, y: number, w: number, h: number, glow = 0.05) =>
  print('ming', glow, [(x + 3) / 2048, (y + 3) / 2048, (w - 6) / 2048, (h - 6) / 2048])

// Curved paper and cloth. UVs belong to the fabric and follow each fold.
type Surface = (u: number, v: number) => XYZ
function patch(m: Finish, nx: number, ny: number, shape: Surface) {
  const g = new BufferGeometry(),
    pos: number[] = [],
    uv: number[] = [],
    index: number[] = []
  for (let j = 0; j <= ny; j++)
    for (let i = 0; i <= nx; i++) {
      pos.push(...shape(i / nx, j / ny))
      uv.push(i / nx, j / ny)
      if (i < nx && j < ny) {
        const a = i + j * (nx + 1),
          b = a + nx + 1
        index.push(a, a + 1, b, b, a + 1, b + 1)
      }
    }
  g.setAttribute('position', new Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  g.setIndex(index)
  g.computeVertexNormals()
  mesh(m, g, o)
}
function turned(m: Finish, path: [number, number][], n = 32) {
  mesh(
    m,
    new LatheGeometry(
      path.map(([x, y]) => new Vector2(x, y)),
      n,
    ),
    o,
    undefined,
    [0.39, 0.42],
  )
}
function band(m: Finish, y: number, r: number, w: number) {
  at([0, y, 0], [half, 0, 0], () => loop(m, o, r, w, 28))
}

function shell() {
  const middle = 41.625
  box({ ...brown, density: 16 }, [middle, -0.083, 0], 4.593, 0.156, 4.433)
  for (let i = 0; i < 26; i++) {
    const m = mat(
      'wood',
      [0xc9956f, 0xb98a64, 0xc39970, 0xae7f5f][(i * 3 + Math.floor(i / 3)) % 4],
      1.32,
      0.57,
    )
    const z = (i - 12.5) * 0.164
    box({ ...m, density: 34 }, [middle, -0.015, z], 4.461, 0.03, 0.162)
    for (const x of [39.52, 40.93, 42.33, 43.74]) {
      for (const side of sides)
        rod(iron, [x, 0, z + side * 0.056], [x, 0.0013, z + side * 0.056], 0.0046, 0.004, 6)
    }
  }
  box({ ...lime, density: 20 }, [middle, 2.443, 0], 4.612, 0.146, 4.395)
  for (const x of [39.479, 40.799, 42.33, 43.782]) {
    box(brown, [x, 2.293, 0], 0.122, 0.154, 4.237)
    for (const s of sides) ribbon(walnut, [x, 2.235, 1.802 * s], [x, 1.974, 2.106 * s], 0.086, 0.086)
  }
  for (const s of sides) {
    const near = s === -1,
      w = near ? 0.625 : 0.59,
      h = near ? 1.4 : 2.16
    const x = middle + 2.298 * s
    for (const t of sides) {
      const z = (2.156 + w) * 0.5 * t
      box(lime, [x, 1.193, z], 0.146, 2.386, 2.156 - w, true)
      box(duck, [x - s * 0.08, 0.47, z], 0.019, 0.94, 2.156 - w)
      box(brown, [x - s * 0.087, 0.07, z], 0.039, 0.139, 2.156 - w)
      box(walnut, [x - s * 0.086, 0.939, z], 0.024, 0.029, 2.156 - w)
      if (near) box(brown, [39.427, h / 2, t * 0.667], 0.104, h, 0.084)
    }
    box(lime, [x, (2.375 + h) / 2, 0], 0.146, 2.375 - h, w * 2)
    if (near) box(brown, [39.43, h + 0.044, 0], 0.12, 0.088, 1.426)
    box(duck, [middle, 0.469, s * 2.165], 4.463, 0.938, 0.107)
    box(brown, [middle, 0.062, s * 2.093], 4.468, 0.121, 0.052)
    box(brown, [middle, 0.934, s * 2.103], 4.468, 0.048, 0.047)
    solid([middle, 0, s * 2.173], 4.548, 0.116)
  }
  box(lime, [middle, 1.65, 2.185], 4.463, 1.461, 0.13)
  for (const [x, w] of [
    [40.01, 1.222],
    [42.966, 1.772],
  ])
    box(lime, [x, 1.65, -2.185], w, 1.461, 0.13)
  box(lime, [41.35, 2.225, -2.185], 1.467, 0.302, 0.13)
  box(duck, [41.35, 0.948, -2.172], 1.467, 0.145, 0.104)
  for (let k = 0; k < 4; k++) {
    const z = 1.922 + k * 0.041
    wire(
      k % 2 ? iron : black,
      [
        [39.383, 2.117, z],
        [40.121, 2.082, z],
        [40.841, 2.153, z],
        [41.672, 2.023 - 0.016 * k, z - 0.121],
        [42.281, 2.14, z],
        [43.861, 2.146, z],
      ],
      0.008 + k * 0.001,
      26,
    )
  }
}

function wallClock() {
  at([43.76, 1.81, -1.046], -half, () => {
    rod(walnut, [0, 0, -0.11], [0, 0, -0.022], 0.191, 0.177, 48)
    loop(brown, [0, 0, -0.018], 0.17, 0.018, 50)
    loop(brass, [0, 0, -0.003], 0.156, 0.004, 48)
    // Circular face cropped by the stepped wooden bezel.
    const g = new BufferGeometry(),
      vertices = [0, 0, -0.007],
      uv = [0.5, 0.5],
      index: number[] = []
    for (let j = 0; j <= 64; j++) {
      const a = (j * tau) / 64
      vertices.push(0.16 * cos(a), 0.16 * sin(a), -0.007)
      uv.push(0.5 + 0.5 * cos(a), 0.5 + 0.5 * sin(a))
      if (j) index.push(0, j, j + 1)
    }
    g.setAttribute('position', new Float32BufferAttribute(vertices, 3))
    g.setAttribute('uv', new Float32BufferAttribute(uv, 2))
    g.setIndex(index)
    g.computeVertexNormals()
    mesh(label(1536, 0, 512, 512), g, o)
    for (const [i, t] of [7 / 12, 0, 26 / 60].entries())
      at([0, 0, 0.0008 + i * 0.002], [0, 0, -t * tau], () => {
        const l = [0.088, 0.134, 0.144][i]
        const m = i === 2 ? red : ink
        box(m, [0, l * 0.4, 0], i === 2 ? 0.0026 : 0.006, l * 1.2, 0.0016)
        if (i !== 2) oval(m, [0, l * 0.69, 0], i === 0 ? 0.017 : 0.012, 0.048, 0.003)
      })
    rod(brass, [0, 0, 0.006], [0, 0, 0.011], 0.009, 0.007)
  })
}

function calendar() {
  at([42.32, 1.54, -2.08], [0, 0, -0.021], () => {
    box(brown, [0, 0, -0.025], 0.37, 0.492, 0.043)
    box(leaf, [0, 0, -0.01], 0.345, 0.471, 0.021)
    const page: Surface = (u, v) => [
      (u - 0.5) * 0.336,
      (v - 0.5) * 0.462,
      0.003 + 0.034 * (1 - v) ** 8 * (1 - u) ** 6 + 0.004 * sin(13 * u) * (1 - v),
    ]
    patch(label(1024, 0, 512, 704), 33, 42, page)
    for (let i = 0; i < 25; i++) {
      const x = (i - 12) * 0.013
      at([x, 0.226, -0.006], half, () => loop(iron, o, 0.014, 0.0013, 12))
    }
    wire(
      black,
      [
        [-0.12, 0.24, -0.025],
        [0, 0.322, -0.03],
        [0.12, 0.24, -0.025],
      ],
      0.0027,
      5,
    )
    rod(iron, [0, 0.321, -0.045], [0, 0.321, -0.026], 0.006)
  })
}

function window() {
  at([41.35, 1.54, -2.12], 0, () => {
    panel(print('flats', 0.805, [0.271, 0.12, 0.47, 0.611]), [0, 0.03, -0.674], 2.962, 2.51)
    box(black, [0, 0.05, -0.715], 3, 2.61, 0.06)
    for (const s of sides) {
      box(brown, [s * 0.735, 0.015, -0.006], 0.073, 1.211, 0.292)
      box(brown, [0, 0.561 * s, -0.011], 1.567, 0.081, 0.282)
      box(iron, [0, 0.56 * s, 0.133], 1.58, 0.032, 0.022)
      for (const t of sides) {
        const x = s * 0.355,
          y = t * 0.257
        box(
          { ...mat('glass', s === t ? 0xa2daff : 0x7cb2be, 0.435, 0.76), glow: 0.659 },
          [x, y, -0.028],
          0.692,
          0.491,
          0.009,
        )
        box(steel, [x, 0.256 * t, 0.008], 0.021, 0.508, 0.058)
      }
    }
    box(iron, [0, 0, 0.018], 0.064, 1.082, 0.066)
    box(iron, [0, 0, 0.021], 1.444, 0.052, 0.063)
    box(pine, [0, -0.549, 0.086], 1.616, 0.055, 0.291)
    for (let i = -5; i <= 5; i++) {
      const x = i * 0.131
      rod(iron, [x, -0.526, 0.092], [x, 0.532, 0.092], 0.009)
    }
    for (const h of [-0.268, 0.278]) box(grey, [0, h, 0.085], 1.44, 0.021, 0.044)
    // Thin trails on the outside of the glass, mostly caught in cross light.
    const rain = { ...plain(0x9ab9bd, 0.9), glow: 0.19 }
    for (let i = 1; i < 117; i++) {
      const x = (((i * 0.618034) % 1) - 0.5) * 1.377
      const y = (((i * 0.762313) % 1) - 0.5) * 0.99
      oval(rain, [x, y, -0.022], 0.003 + (i % 3) * 0.001, 0.006 + (i % 5) * 0.003, 0.003, 6)
      if (i % 4 === 0)
        wire(
          rain,
          [
            [x, y, -0.022],
            [x + 0.002, y + 0.018, -0.022],
            [x - 0.001, y + 0.032, -0.022],
            [x, y + 0.067, -0.022],
          ],
          0.0009,
          6,
          4,
        )
    }
    light([0, 0.176, 0.167], 0x72cafe, 1.736, [1.38, 0.832, 0.076], 4.56)
    light([0.157, 0.09, 1.016], 0x8ecdee, 0.446, [1.11, 0.706, 0.31], 3.276)
    rod(brass, [-0.891, 0.643, 0.185], [0.89, 0.643, 0.185], 0.012)
    for (const s of sides) {
      const fold: Surface = (u, v) => {
        const puff = 1 - 0.68 * exp(-46 * (v - 0.351) ** 2)
        return [
          s * (0.808 - 0.38 * puff * (s === -1 ? u : 1 - u)),
          0.62 - (1 - v) * 1.141 + 0.007 * cos(19 * u),
          0.202 + 0.043 * sin(35 * u + 0.64 * cos(v * 6.41)) + 0.032 * sin(v * 5.34),
        ]
      }
      patch(cotton, 58, 46, fold)
      for (let i = 0; i < 8; i++) loop(iron, [s * (0.466 + 0.046 * i), 0.638, 0.19], 0.021, 0.003, 12)
      for (const v of [0.012, 0.032, 0.345, 0.358, 0.963])
        wire(
          v > 0.3 && v < 0.4 ? red : jade,
          Array.from({ length: 51 }, (_, i) => fold(i / 50, v)),
          0.003,
          54,
          5,
        )
      oval(brass, [s * 0.844, 0.643, 0.185], 0.055, 0.042, 0.042)
    }
  })
}

function shade() {
  at([41.67, 2.368, 0.17], 0, () => {
    rod(ink, [0, 0, 0], [0, -0.046, 0], 0.078, 0.043, 24)
    rod(black, [0, -0.045, 0], [0, -0.281, 0], 0.007)
    rod(ivory, [0, -0.233, 0], [0, -0.338, 0], 0.027, 0.037, 20)
    at([0, -0.289, 0], 0, () => {
      turned(
        jade,
        [
          [0.228, -0.101],
          [0.228, -0.091],
          [0.184, -0.077],
          [0.091, -0.028],
          [0.069, 0.006],
          [0.048, 0.017],
          [0.027, 0.042],
        ],
        44,
      )
      turned(
        ivory,
        [
          [0.031, 0.027],
          [0.066, -0.006],
          [0.086, -0.029],
          [0.181, -0.082],
          [0.224, -0.094],
        ],
        44,
      )
      band(chrome, -0.099, 0.226, 0.003)
      oval(lit(0xffcd86, 8), [0, -0.107, 0], 0.089, 0.136, 0.089, 24)
      light([0, -0.151, 0], 0xffb570, 1.63, [0.119, 0.101, 0.117], 4.881)
    })
  })
  light([41.55, 2.183, 0.236], 0xffba6e, 0.26, [0.91, 0.087, 0.75], 2.769)
  light([42.681, 1.345, 0.447], 0xffc182, 0.449, [0.753, 0.908, 0.879], 3.177)
  light([39.699, 0.723, 0], 0x84c1d1, 0.512, [0.11, 0.856, 0.768], 2.755)
}

// Reels share a front plane. Only the hubs, spokes and tape pack turn.
// The playback head, pressure roller and threaded tape stay fixed.
function reel(full: boolean) {
  rod(ink, [0, 0, -0.026], [0, 0, -0.009], 0.071, 0.071, 46)
  const tape = plain(0x693f24, 0.23)
  const radius = full ? 0.063 : 0.046
  rod(tape, [0, 0, -0.016], [0, 0, -0.005], radius, radius, 48)
  for (let i = 0; i < 6; i++) loop(i % 2 ? tape : walnut, [0, 0, -0.005], radius - i * 0.004, 0.00068, 44)
  rod(chrome, [0, 0, -0.005], [0, 0, 0.002], 0.021, 0.019, 32)
  for (let i = 0; i < 3; i++)
    at(o, [0, 0, (i * tau) / 3 + 0.472], () => {
      box(rim, [0, 0.041, 0.001], 0.016, 0.051, 0.004)
      oval(rim, [0, 0.056, 0.001], 0.033, 0.022, 0.005, 16)
      oval(ink, [0, 0.044, 0.003], 0.009, 0.024, 0.002, 12)
      rod(ivory, [0, 0.014, 0.001], [0, 0.014, 0.007], 0.0035, 0.003, 8)
    })
  loop(chrome, o, 0.068, 0.0034, 48)
  loop(rim, [0, 0, 0.001], 0.061, 0.0022, 44)
  loop(brass, [0, 0, 0.002], 0.019, 0.002, 28)
  rod(ink, [0, 0, 0.001], [0, 0, 0.011], 0.011, 0.01, 16)
  rod(chrome, [0, 0, 0.009], [0, 0, 0.014], 0.004, 0.003)
}
function recorder() {
  box(ink, [0, -0.031, -0.086], 0.402, 0.283, 0.124)
  box(chrome, [0, -0.031, -0.025], 0.392, 0.273, 0.007)
  box(black, [0, 0.016, -0.019], 0.386, 0.178, 0.008)
  for (const s of sides) {
    box(walnut, [s * 0.203, -0.028, -0.086], 0.02, 0.293, 0.141)
    box(black, [s * 0.157, -0.18, -0.083], 0.031, 0.016, 0.081)
    box(steel, [s * 0.157, -0.106, -0.014], 0.063, 0.058, 0.012)
    for (let j = 0; j < 8; j++) box(ink, [s * 0.157, -0.133 + 0.007 * j, -0.007], 0.055, 0.003, 0.003)
    rod(chrome, [s * 0.171, -0.148, -0.021], [s * 0.171, -0.148, -0.002], 0.012, 0.009)
    box(ink, [s * 0.171, -0.144, -0.001], 0.002, 0.008, 0.003)
    for (const y of [-0.144, 0.093]) rod(iron, [s * 0.189, y, -0.023], [s * 0.189, y, -0.013], 0.004)
    rod(chrome, [s * 0.033, -0.064, -0.021], [s * 0.033, -0.064, 0.002], 0.011, 0.011, 16)
    loop(ink, [s * 0.033, -0.064, 0], 0.009, 0.002, 20)
    at([s * 0.082, 0, 0], 0, () => moving(s === -1 ? 'reel0' : 'reel1', () => reel(s === -1)))
    box(iron, [s * 0.153, 0.129, -0.076], 0.024, 0.07, 0.021)
    rod(chrome, [s * 0.153, 0.142, -0.089], [s * 0.153, 0.142, -0.055], 0.006)
  }
  box(black, [0, 0.161, -0.076], 0.322, 0.022, 0.027)
  box(brass, [0, 0.16, -0.062], 0.265, 0.009, 0.003)
  box(steel, [0, -0.07, -0.004], 0.05, 0.03, 0.02)
  box(ink, [0, -0.074, 0.004], 0.043, 0.019, 0.011)
  wire(
    walnut,
    [
      [-0.095, -0.062, -0.004],
      [-0.042, -0.07, -0.005],
      [-0.034, -0.076, -0.005],
      [0.033, -0.076, -0.005],
      [0.046, -0.067, -0.005],
      [0.061, -0.042, -0.005],
    ],
    0.0024,
    16,
    5,
  )
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * 0.0354
    box(ink, [x, -0.148, -0.012], 0.035, 0.027, 0.019)
    at([x, -0.147, -0.001], [0.201, 0, 0], () => box(i === 0 ? red : ivory, o, 0.031, 0.021, 0.015))
  }
  panel(label(1536, 512, 512, 192), [0, -0.108, -0.017], 0.222, 0.051)
  oval(lit(0xff4722, 1.72), [-0.176, 0.078, -0.012], 0.01, 0.01, 0.006)
  wire(
    black,
    [
      [0.21, 0.021, -0.071],
      [0.262, 0.063, -0.136],
      [0.231, -0.173, -0.315],
      [0.088, -0.189, -0.533],
      [0.051, -0.488, -0.574],
    ],
    0.005,
  )
  light([-0.129, 0.026, 0.22], 0xffb580, 0.074, [0.224, 0.086, 0.047], 0.758)
}

function pencil(color: Finish, length: number) {
  rod(color, [-length * 0.5, 0, 0], [length * 0.5 - 0.025, 0, 0], 0.0048, 0.0048, 6)
  rod(pine, [length * 0.5 - 0.025, 0, 0], [length * 0.5 - 0.005, 0, 0], 0.0048, 0.0016, 6)
  rod(color, [length * 0.5 - 0.005, 0, 0], [length * 0.5, 0, 0], 0.00165, 0.0004, 6)
  for (const x of [0.015, 0.021])
    rod(brass, [-length * 0.5 + x, 0, 0], [-length * 0.5 + x + 0.002, 0, 0], 0.005)
}

function study() {
  // The bound exercise book lifts at the gutter and curls near the corners.
  at([41.49, 0.782, -1.431], -0.088, () => {
    box(inkBlue, [0, -0.006, 0], 0.395, 0.005, 0.273)
    box(leaf, o, 0.389, 0.009, 0.268)
    const shape: Surface = (u, v) => [
      (u - 0.5) * 0.382,
      0.004 + 0.013 * Math.abs(sin(u * tau)) + 0.011 * (1 - v) ** 6 * (1 - u) ** 5,
      (0.5 - v) * 0.265,
    ]
    patch(label(0, 1024, 1024, 768), 46, 28, shape)
    for (const s of sides) {
      for (let i = 0; i < 4; i++) {
        const u = 0.5 + s * 0.486
        wire(
          leaf,
          Array.from({ length: 9 }, (_, j) => {
            const [x, y, z] = shape(u, j / 8)
            return [x + i * 0.0004, y - i * 0.001, z]
          }),
          0.00062,
          12,
          4,
        )
      }
    }
    at([0.169, 0.016, 0.054], 0.962, () => {
      pencil(red, 0.184)
      for (let j = 0; j < 5; j++) {
        const x = 0.076 + 0.006 * j,
          z = -0.009 - j * 0.004
        wire(
          pine,
          [
            [x, -0.012, z],
            [x + 0.005, -0.008, z + 0.001],
            [x + 0.004, -0.005, z + 0.006],
            [x + 0.001, -0.011, z + 0.007],
          ],
          0.00095,
          9,
        )
      }
    })
  })
  at([41.39, 0.776, -1.84], 0.076, () => {
    box(inkBlue, [0, 0.006, 0], 0.219, 0.012, 0.076)
    box(grey, [0, 0.012, 0], 0.212, 0.005, 0.071)
    for (const s of sides) {
      box(inkBlue, [s * 0.106, 0.015, 0], 0.005, 0.023, 0.074)
      box(inkBlue, [0, 0.015, 0.035 * s], 0.217, 0.023, 0.004)
    }
    at([0, 0.027, -0.036], [-0.417, 0, 0], () => {
      box(inkBlue, [0, 0.036, 0], 0.218, 0.079, 0.006)
      box(leaf, [0, 0.036, 0.004], 0.204, 0.061, 0.002)
      for (const s of sides) {
        const y = 0.036 + s * 0.014
        box(iron, [0, y, 0.005], 0.175, 0.001, 0.001)
        panel(label(512 + 302, 1024 + 119, 84, 81), [s * 0.047, y + 0.01, 0.006], 0.018, 0.018)
      }
    })
    for (let i = 0; i < 4; i++)
      at([-0.009, 0.019, (i - 1.5) * 0.014], 0, () => pencil([ink, red, inkBlue, jade][i], 0.174 - i * 0.011))
    box(ivory, [0.086, 0.021, 0.021], 0.027, 0.012, 0.02)
  })
  at([40.66, 0.92, -1.633], [-0.135, 0.201, 0.024], () => {
    box(walnut, [0, 0, -0.011], 0.276, 0.219, 0.022)
    box(leaf, [0, 0, 0.001], 0.259, 0.197, 0.004)
    panel(print('family', 0.129), [0, 0, 0.004], 0.235, 0.176)
    for (const s of sides) {
      box(brass, [s * 0.132, 0, 0.007], 0.006, 0.209, 0.007)
      box(brass, [0, s * 0.1, 0.007], 0.267, 0.006, 0.007)
    }
    ribbon(walnut, [0, 0.04, -0.02], [0, -0.123, -0.152], 0.039, 0.009)
    for (const s of sides) box(walnut, [s * 0.109, -0.126, -0.013], 0.026, 0.042, 0.034)
  })
  at([41.04, 0.96, -1.487], 0, recorder)
}

function desk() {
  const x = 41.108
  solid([x, 0, -1.65], 1.758, 0.897)
  box({ ...honey, density: 78 }, [x, 0.746, -1.65], 1.757, 0.055, 0.895)
  box(brown, [x, 0.728, -1.194], 1.77, 0.032, 0.025)
  for (const s of sides) {
    for (const z of [-2.02, -1.277]) {
      box(brown, [x + s * 0.811, 0.361, z], 0.087, 0.722, 0.083)
      box(walnut, [x + s * 0.811, 0.045, z], 0.092, 0.09, 0.088)
    }
    box(walnut, [x + s * 0.808, 0.218, -1.65], 0.058, 0.069, 0.746)
  }
  box(brown, [x, 0.236, -2.025], 1.67, 0.095, 0.068)
  box(walnut, [x, 0.609, -1.65], 1.689, 0.226, 0.79)
  for (const [a, w] of [
    [-0.599, 0.39],
    [0, 0.758],
    [0.599, 0.39],
  ]) {
    box(honey, [x + a, 0.606, -1.235], w, 0.167, 0.055)
    box(brown, [x + a, 0.609, -1.205], w - 0.038, 0.124, 0.012)
    box(brass, [x + a, 0.64, -1.194], 0.099, 0.032, 0.018)
    wire(
      brass,
      [
        [x + a - 0.037, 0.641, -1.188],
        [x + a - 0.033, 0.602, -1.164],
        [x + a + 0.033, 0.602, -1.164],
        [x + a + 0.037, 0.641, -1.188],
      ],
      0.005,
    )
    rod(black, [x + a, 0.565, -1.2], [x + a, 0.565, -1.193], 0.008)
  }
  study()
  stool(41.403, -1.018, 0, jade)
  solid([41.403, 0, -1.018], 0.385, 0.385)
  light([41.134, 0.374, -1.23], 0xffa761, 0.095, [0.42, 0.162, 0.36], 1.533)
}

function lamp() {
  turned(jade, [
    [0.119, 0],
    [0.119, 0.009],
    [0.103, 0.026],
    [0.065, 0.036],
    [0.034, 0.045],
    [0.013, 0.046],
  ])
  band(chrome, 0.009, 0.117, 0.0034)
  box(red, [0.024, 0.043, 0.061], 0.021, 0.015, 0.027)
  const cable: XYZ[] = [
    [0, 0.041, 0],
    [0.019, 0.245, 0],
    [0, 0.409, 0.049],
    [-0.039, 0.461, 0.106],
    [-0.161, 0.472, 0.119],
    [-0.21, 0.413, 0.126],
  ]
  wire(iron, cable, 0.01, 43, 12)
  for (let i = 0; i < 24; i++)
    rod(
      rim,
      [(0.02 * i) / 24, 0.061 + 0.007 * i, 0],
      [(0.02 * (i + 1)) / 24, 0.064 + 0.007 * i, 0],
      0.012,
      0.012,
      10,
      false,
    )
  at([-0.204, 0.417, 0.127], [0, 0, -0.46], () => {
    turned(
      jade,
      [
        [0.123, -0.126],
        [0.121, -0.114],
        [0.077, -0.022],
        [0.048, 0.005],
        [0.042, 0.025],
        [0.032, 0.029],
        [0.009, 0.032],
      ],
      36,
    )
    turned(
      ivory,
      [
        [0.013, 0.023],
        [0.041, -0.007],
        [0.072, -0.026],
        [0.115, -0.115],
        [0.121, -0.126],
      ],
      36,
    )
    band(chrome, -0.125, 0.122, 0.0027)
    rod(black, [0, -0.023, 0], [0, -0.079, 0], 0.027)
    oval(lit(0xffd085, 7), [0, -0.105, 0], 0.066, 0.102, 0.066, 16)
    light([0, -0.171, 0.013], 0xffc675, 0.454, [0.074, 0.093, 0.087], 1.874)
  })
}

function toy() {
  at([42.14, 0.556, 1.182], 0.321, () => {
    // Painted tin. One wing is snapped at the rib. Its unattached tip
    // sits back-to-front beside the remaining main plane.
    const shell = plain(0xe3d5af, 0.63)
    oval(shell, o, 0.407, 0.051, 0.061, 28)
    rod(red, [-0.175, 0, 0], [-0.122, 0, 0], 0.016, 0.027, 22)
    oval(inkBlue, [-0.111, 0.016, 0], 0.073, 0.034, 0.041, 16)
    for (let i = 0; i < 8; i++) {
      oval(inkBlue, [-0.071 + 0.024 * i, 0.007, -0.027 + 0.008 * (i / 8) ** 2], 0.009, 0.01, 0.004, 8)
    }
    box(shell, [0.139, 0.004, 0], 0.042, 0.011, 0.147)
    at([0.148, 0.028, 0], [0, 0, -0.455], () => box(red, o, 0.036, 0.063, 0.008))
    at([0, 0, 0.118], 0.327, () => {
      box(shell, o, 0.071, 0.013, 0.237)
      box(red, [0, 0.001, 0.089], 0.072, 0.014, 0.023)
      oval(red, [0, 0.006, 0.037], 0.033, 0.004, 0.033)
    })
    box(shell, [-0.028, -0.002, -0.046], 0.066, 0.011, 0.062)
    for (let i = 0; i < 9; i++) {
      const z = -0.048 - i * 0.003
      wire(
        ink,
        [
          [-0.028, 0.005, z],
          [0.005, 0.005, z],
          [0.005, -0.008, z],
          [-0.061, -0.008, z],
          [-0.061, 0.005, z],
          [-0.028, 0.005, z - 0.003],
        ],
        0.0012,
        18,
        6,
      )
    }
    wire(
      ink,
      [
        [-0.027, 0.006, -0.073],
        [-0.041, -0.022, -0.071],
        [-0.066, -0.046, -0.086],
        [-0.084, -0.046, -0.064],
      ],
      0.0012,
      12,
    )
    for (const t of sides) box(iron, [-0.028 + t * 0.022, -0.002, -0.081], 0.006, 0.005, 0.024)
    at([-0.219, -0.041, 0.139], 1.84, () => {
      box(shell, o, 0.066, 0.012, 0.146)
      box(red, [0, 0.002, -0.048], 0.067, 0.013, 0.023)
    })
    for (const z of [0.066, 0.198]) {
      const x = -0.074 + z * 0.32
      rod(chrome, [x, 0, z], [x + 0.078, 0, z], 0.013, 0.016, 18)
      oval(black, [x - 0.007, 0, z], 0.026, 0.014, 0.008)
    }
    for (const s of sides) {
      rod(steel, [0.052, -0.016, s * 0.014], [0.052, -0.04, s * 0.024], 0.003)
      rod(ink, [0.052, -0.04, s * 0.022], [0.052, -0.04, s * 0.033], 0.012, 0.012, 16)
    }
  })
}

function bed() {
  solid([41.582, 0, 1.512], 2.008, 1.111)
  const frame = mat('metal', 0x74827b, 0.761, 0.41)
  for (const s of sides) {
    const x = 41.582 + s * 0.97,
      h = s === 1 ? 0.721 : 0.909
    for (const z of [0.989, 2.037]) {
      rod(frame, [x, 0.01, z], [x, h, z], 0.024)
      rod(steel, [x, 0.01, z], [x, 0.066, z], 0.03)
      oval(brass, [x, h, z], 0.067, 0.081, 0.067, 16)
      rod(frame, [40.608, 0.328, z], [42.56, 0.328, z], 0.023)
    }
    for (const y of [0.317, 0.514, h - 0.034]) rod(frame, [x, y, 0.982], [x, y, 2.042], 0.017)
    for (let i = -4; i <= 4; i++) {
      const z = 1.512 + i * 0.107
      rod(frame, [x, 0.321, z], [x, h - 0.032, z], 0.008)
      oval(brass, [x, h - 0.107, z], 0.024, 0.043, 0.024)
    }
  }
  for (let i = 0; i < 17; i++) box(pine, [40.662 + 0.116 * i, 0.339, 1.51], 0.093, 0.038, 1.023)
  box(cotton, [41.582, 0.428, 1.51], 1.913, 0.142, 0.987)
  const cover: Surface = (u, v) => {
    const d = 1 - v,
      edge = Math.max(0, 0.193 - v) / 0.193
    const fold = cos(u * 72 + v * 3) + 0.53 * cos(u * 165 + 2.56 * v)
    return [
      40.629 + 1.902 * u,
      0.505 + 0.011 * sin(16 * u + 4 * v) * cos(23 * v) + 0.004 * fold - edge * 0.237,
      0.988 + 0.999 * Math.max(0, (v - 0.193) / 0.807) - edge * 0.029 + 0.019 * fold * d * d,
    ]
  }
  // +X crossed with -Z faces upwards. The blanket hangs into the aisle.
  const draped: Surface = (u, v) => cover(u, 1 - v)
  patch(label(0, 0, 1024, 1024, 0), 124, 78, draped)
  for (const v of [0.002, 0.019, 0.045]) {
    wire(
      v > 0.04 ? inkBlue : cotton,
      Array.from({ length: 121 }, (_, i) => cover(i / 120, v)),
      0.0038,
      121,
      6,
    )
  }
  const pillow: Surface = (u, v) => {
    const a = 2 * u - 1,
      b = 2 * v - 1
    const puff = Math.max(0, (1 - a * a) * (1 - b * b)) ** 0.335
    return [
      40.936 + 0.233 * a,
      0.531 + puff * (0.152 + 0.009 * cos(u * 51 + v * 4)) - 0.055 * exp(-7 * (a * a + b * b)),
      1.542 - 0.343 * b,
    ]
  }
  patch(cotton, 55, 48, pillow)
  patch(cotton, 44, 34, (u, v) => {
    const [x, y, z] = pillow(u, 1 - v)
    return [x, 0.531 - (y - 0.531) * 0.47, z]
  })
  for (const s of sides) {
    wire(
      inkBlue,
      Array.from({ length: 39 }, (_, i) => pillow(i / 38, s === 1 ? 0 : 1)),
      0.0033,
      43,
    )
    wire(
      inkBlue,
      Array.from({ length: 39 }, (_, i) => pillow(s === 1 ? 0 : 1, i / 38)),
      0.0033,
      43,
    )
  }
  toy()
  at([41.58, 0, 1.133], pi, slippers)
  light([41.541, 0.188, 0.849], 0x85bbc8, 0.086, [0.457, 0.071, 0.139], 0.977)
  light([41.411, 1.5, 1.311], 0xffb069, 0.27, [0.88, 0.311, 0.236], 2.544)
  light([42.106, 0.683, 0.974], 0x92b8cf, 0.115, [0.219, 0.227, 0.38], 1.444)
  at([41.821, 1.44, 2.105], [0, pi, 0.045], () => {
    panel(label(1024, 1024, 1024, 768), o, 0.659, 0.485)
    for (const s of sides) {
      at([s * 0.225, 0.237, 0.002], [0, 0, s * 0.173], () => box(leaf, o, 0.099, 0.024, 0.001))
      rod(iron, [s * 0.229, 0.234, 0.004], [s * 0.229, 0.234, 0.012], 0.006)
    }
  })
}

export function ming() {
  area(14, () =>
    at([0, 3.42, -40.92], 0, () => {
      shell()
      shade()
      calendar()
      wallClock()
      window()
      desk()
      at([41.834, 0.774, -1.726], 0, lamp)
      bed()
      additional()
      keepsakes()
    }),
  )
}

function book(i: number) {
  const h = 0.214 + 0.018 * sin(i * 15.7),
    w = 0.028 + 0.005 * cos(i * 42)
  const color = [inkBlue, brown, jade, steel, walnut, red, pine, ivory][i % 8]
  box(leaf, [0, h / 2, -0.084], w, h - 0.007, 0.151)
  box(color, [0, h / 2, -0.005], w + 0.004, h, 0.009)
  for (const s of sides) box({ ...color, flat: true }, [(s * w) / 2, h / 2, -0.08], 0.003, h, 0.168)
  for (const y of [0.019, h - 0.018, h - 0.032]) box(brass, [0, y, 0], w, 0.002, 0.002)
  panel(label((i % 8) * 256, 1792, 256, 256), [0, 0.071, 0.001], w, w)
}

function bookcase() {
  const ash = { ...brown, density: 19 },
    dark = { ...walnut, density: 18 }
  box(dark, [0, 0.458, -0.172], 0.951, 0.888, 0.031)
  solid([0, 0, 0], 0.987, 0.393)
  for (const y of [0.068, 0.339, 0.623, 0.898]) {
    box(ash, [0, y, 0], 0.974, 0.031, 0.379)
    box(dark, [0, y, 0.19], 0.966, 0.033, 0.012)
  }
  for (const s of sides) {
    box(ash, [s * 0.465, 0.46, 0], 0.033, 0.903, 0.379)
    box(ash, [s * 0.437, 0.053, 0.148], 0.055, 0.104, 0.064)
    box(ash, [s * 0.437, 0.053, -0.148], 0.055, 0.104, 0.064)
  }
  for (let i = 0; i < 13; i++)
    at([i * 0.039 - 0.423, 0.356, 0.158 + sin(i) * 0.012], [0, 0, i > 10 ? -0.106 : 0], () => book(i))
  for (let i = 0; i < 7; i++) at([i * 0.041 + 0.173, 0.641, 0.143 + sin(i) * 0.027], 0, () => book(i + 3))
  for (let i = 0; i < 5; i++) at([0.28, 0.372 + 0.035 * i, 0.158], [0, i * 0.026, half], () => book(i + 2))
  for (const s of sides) {
    box(honey, [s * 0.221, 0.206, 0.189], 0.431, 0.231, 0.037)
    box(ash, [s * 0.221, 0.206, 0.209], 0.395, 0.196, 0.019)
    box(brass, [s * 0.221, 0.212, 0.229], 0.109, 0.044, 0.022)
    loop(brass, [s * 0.221, 0.198, 0.243], 0.037, 0.004)
    rod(iron, [s * 0.221, 0.23, 0.237], [s * 0.221, 0.23, 0.25], 0.009)
  }
  // Two parcels tied with cotton twine, their paper ends fraying.
  for (const x of [-0.308, -0.019]) {
    for (let i = 0; i < 11; i++) {
      at([x, 0.651 + i * 0.016, 0.014], sin(x * i) * 0.063, () =>
        box(i % 3 ? leaf : cotton, o, 0.239, 0.016, 0.262),
      )
    }
    for (const dx of [-0.036, 0.061]) {
      const a = x + dx
      wire(
        ink,
        [
          [a, 0.641, -0.14],
          [a, 0.641, 0.149],
          [a, 0.825, 0.149],
          [a, 0.832, -0.119],
          [a, 0.64, -0.119],
        ],
        0.002,
        18,
      )
    }
  }
  for (let i = 0; i < 4; i++) {
    const a = i * 0.021
    at([-0.255, 0.927 + a, 0.035], -0.187 + i * 0.065, () => {
      box(leaf, o, 0.181, 0.018, 0.233)
      for (const y of [-0.009, 0.009]) box(inkBlue, [0, y, 0], 0.192, 0.002, 0.235)
      at([0, 0.011, 0], [-half, 0, 0], () => panel(label(1024 + i * 256, 704, 256, 320), o, 0.185, 0.232))
    })
  }
}

function flask() {
  const enamel = mat('metal', 0xad342c, 0.399, 0.65)
  turned(
    enamel,
    [
      [0.069, 0],
      [0.078, 0.011],
      [0.082, 0.026],
      [0.082, 0.232],
      [0.076, 0.245],
      [0.05, 0.266],
      [0.048, 0.309],
      [0.039, 0.319],
    ],
    36,
  )
  for (const y of [0.011, 0.28]) band(chrome, y, y > 0.1 ? 0.048 : 0.077, 0.005)
  for (const y of [0.069, 0.191]) band(brass, y, 0.082, 0.002)
  rod(ink, [0, 0.263, 0], [0, 0.276, 0], 0.055)
  rod(ivory, [0, 0.271, 0], [0, 0.341, 0], 0.053, 0.056, 28)
  wire(
    steel,
    [
      [-0.07, 0.207, 0],
      [-0.079, 0.318, 0],
      [-0.062, 0.377, 0],
      [0.05, 0.376, 0],
      [0.08, 0.33, 0],
      [0.075, 0.208, 0],
    ],
    0.005,
    19,
  )
  rod(black, [-0.047, 0.385, 0], [0.065, 0.383, 0], 0.009)
  wire(
    ivory,
    [
      [0, 0.256, -0.046],
      [0, 0.228, -0.116],
      [0, 0.094, -0.121],
      [0, 0.078, -0.067],
    ],
    0.013,
    17,
  )
  for (let n = 0; n < 9; n++)
    at([0, 0.129, 0.081], [0, 0, (n * tau) / 9], () => {
      oval(n % 2 ? ivory : brass, [0, 0.023, -0.003], 0.015, 0.026, 0.01, 9)
    })
}

function cup() {
  turned(
    ivory,
    [
      [0.032, 0],
      [0.038, 0.004],
      [0.038, 0.083],
      [0.041, 0.089],
      [0.035, 0.089],
      [0.035, 0.012],
      [0, 0.012],
    ],
    32,
  )
  band(inkBlue, 0.087, 0.04, 0.0027)
  wire(
    ivory,
    [
      [0.029, 0.073, 0],
      [0.065, 0.069, 0],
      [0.064, 0.029, 0],
      [0.034, 0.025, 0],
    ],
    0.006,
    14,
  )
  for (let j = 0; j < 5; j++) {
    const x = 0.014 * sin(j * 2.692)
    at([x, 0.091, -0.019 + j * 0.01], [0.118 * cos(j), 0, -j * 0.055], () => {
      const height = 0.184 + 0.041 * sin(j)
      rod([red, jade, ink, brass, inkBlue][j], [0, -0.064, 0], [0, height - 0.016, 0], 0.0045, 0.0045, 6)
      rod(pine, [0, height - 0.016, 0], [0, height, 0], 0.0045, 0.0009, 6)
    })
  }
}

function wardrobe() {
  const ash = { ...honey, density: 16 },
    dark = { ...brown, density: 16 }
  box(dark, [0, 0.998, 0], 0.642, 1.887, 0.676, true)
  for (const y of [0.069, 1.916]) {
    box(ash, [0, y, 0], 0.692, 0.103, 0.709)
    box(dark, [0, y + 0.024, 0], 0.715, 0.024, 0.731)
  }
  for (const s of sides) {
    const x = s * 0.153
    box(ash, [x, 1.02, 0.353], 0.296, 1.688, 0.041)
    box(dark, [x, 0.998, 0.371], 0.243, 1.611, 0.017)
    for (const h of [0.506, 1.292]) {
      box(ash, [x, h, 0.381], 0.208, h === 0.506 ? 0.506 : 0.922, 0.011)
      if (h > 0.9) {
        box(ink, [x, 1.49, 0.391], 0.169, 0.379, 0.007)
        for (let i = 0; i < 13; i++)
          at([x, 1.321 + i * 0.028, 0.399], [0.603, 0, 0], () => box(dark, o, 0.171, 0.012, 0.038))
      }
    }
    box(brass, [s * 0.076, 0.844, 0.397], 0.039, 0.116, 0.016)
    rod(iron, [s * 0.076, 0.879, 0.4], [s * 0.076, 0.879, 0.43], 0.009)
    loop(brass, [s * 0.076, 0.848, 0.433], 0.031, 0.004)
    for (const y of [0.236, 1.763]) box(steel, [s * 0.298, y, 0.381], 0.039, 0.093, 0.009)
  }
  // A travel case on top, secured with cracked leather straps.
  at([0.006, 1.968, 0.066], 0.137, () => {
    box(dark, [0, 0.094, 0], 0.532, 0.19, 0.384)
    box(ash, [0, 0.13, 0], 0.537, 0.015, 0.392)
    for (const s of sides) {
      box(walnut, [0.172 * s, 0.092, 0], 0.032, 0.198, 0.397)
      box(brass, [0.172 * s, 0.105, 0.204], 0.044, 0.062, 0.014)
    }
    wire(
      black,
      [
        [-0.076, 0.071, 0.2],
        [-0.073, 0.074, 0.257],
        [0.073, 0.074, 0.257],
        [0.076, 0.071, 0.2],
      ],
      0.009,
    )
  })
}

function pencilSharpener() {
  box(jade, [0, 0.051, 0], 0.072, 0.098, 0.088)
  box(ivory, [0, 0.024, 0.011], 0.071, 0.037, 0.096)
  rod(chrome, [0, 0.071, 0.045], [0, 0.071, 0.057], 0.024)
  rod(ink, [0, 0.071, 0.057], [0, 0.071, 0.061], 0.006)
  for (const x of [-0.023, 0.023]) rod(steel, [x, 0.071, 0.041], [x, 0.071, 0.068], 0.003)
  rod(black, [0, 0.067, -0.043], [0, 0.067, -0.075], 0.007)
  box(steel, [0.021, 0.076, -0.074], 0.049, 0.008, 0.006)
  rod(black, [0.042, 0.084, -0.074], [0.042, 0.084, -0.114], 0.009)
}

function clothes() {
  const towel: Surface = (u, v) => {
    const a = u - 0.5
    return [
      0.386 * a + 0.018 * sin(8 * v) * a,
      1.344 + 0.621 * (v - 1) + 0.017 * sin(11 * u + 4 * v),
      0.177 + 0.028 * sin(33 * u + 1.763 * v) + 0.016 * sin(v * 3.913),
    ]
  }
  patch(cotton, 52, 36, towel)
  patch(cotton, 38, 27, (u, v) => {
    const [x, y, z] = towel(1 - u, v)
    return [x, y + 0.009, z - 0.027]
  })
  for (const s of sides) {
    box(iron, [s * 0.298, 1.351, 0.065], 0.036, 0.047, 0.138)
    rod(chrome, [s * 0.298, 1.349, 0.123], [s * 0.298, 1.349, 0.178], 0.013)
  }
  rod(chrome, [-0.319, 1.348, 0.168], [0.319, 1.348, 0.168], 0.016)
  for (const v of [0.037, 0.055, 0.079, 0.85, 0.877, 0.903]) {
    wire(
      inkBlue,
      Array.from({ length: 51 }, (_, i) => towel(i / 50, v)),
      0.0038,
      48,
      6,
    )
  }
}

// Three curved blades behind two concentric cages, idle in the loft.
function fan() {
  turned(
    jade,
    [
      [0.155, 0],
      [0.157, 0.004],
      [0.152, 0.021],
      [0.122, 0.032],
      [0.085, 0.044],
      [0.058, 0.057],
      [0.036, 0.064],
    ],
    36,
  )
  band(rim, 0.013, 0.15, 0.004)
  for (let i = -2; i <= 2; i++) box(i === -2 ? red : ivory, [i * 0.024, 0.032, 0.115], 0.021, 0.018, 0.026)
  rod(jade, [0, 0.042, 0], [0, 0.247, -0.085], 0.051, 0.026, 16)
  oval(jade, [0, 0.338, -0.085], 0.158, 0.162, 0.19, 26)
  rod(rim, [0, 0.338, -0.147], [0, 0.338, 0.024], 0.046, 0.035, 25)
  at([0, 0.338, 0.021], [-0.118, 0, 0], () => {
    for (const s of sides) {
      loop(chrome, [0, 0, s * 0.007], 0.201, 0.0046, 42)
      loop(grey, [0, 0, s * 0.061], 0.178, 0.0022, 40)
      loop(grey, [0, 0, s * 0.081], 0.093, 0.002, 32)
      for (let j = 0; j < 29; j++) {
        at(o, [0, 0, (j * tau) / 29], () => {
          wire(
            rim,
            [
              [0, 0.035, s * 0.081],
              [0.019, 0.122, s * 0.079],
              [0.013, 0.181, s * 0.059],
              [0, 0.201, s * 0.007],
            ],
            0.00183,
            8,
            4,
          )
        })
      }
    }
    for (let i = 0; i < 3; i++)
      at(o, [0, 0, (i * tau) / 3], () => {
        const wing: Surface = (u, v) => {
          const a = u - 0.5,
            w = 0.168 * Math.max(0.001, sin(v * pi)) ** 0.36
          return [a * w - 0.048 * v * v, 0.017 + 0.164 * v - 0.036 * a * a, 0.054 * a + 0.023 * v - 0.011]
        }
        patch(plain(0x4c928a, 0.56), 18, 15, wing)
        patch(plain(0x477c71, 0.56), 18, 15, (u, v) => wing(1 - u, v))
      })
    rod(jade, [0, 0, 0.069], [0, 0, 0.086], 0.051, 0.047, 26)
    loop(brass, [0, 0, 0.087], 0.044, 0.003, 32)
    oval(red, [0, 0, 0.088], 0.034, 0.039, 0.006)
    rod(ink, [0, 0.044, -0.131], [0, 0.118, -0.131], 0.009)
  })
}

function additional() {
  at([39.85, 0, -1.655], 0, wardrobe)
  at([43.233, 0, -1.826], 0, bookcase)
  at([43.474, 0.915, -1.742], -0.365, flask)
  at([40.403, 0.776, -1.816], 0.074, cup)
  at([40.483, 0.775, -1.348], -0.15, pencilSharpener)
  at([40.009, 0, 2.11], pi, clothes)
  at([43.309, 0, 1.686], pi, () => {
    solid([0, 0, 0], 0.8, 0.611)
    box(walnut, [0, 0.303, 0], 0.784, 0.447, 0.582)
    for (const y of [0.127, 0.523]) box(brown, [0, y, 0], 0.811, 0.066, 0.606)
    for (const s of sides) {
      for (const t of sides) box(brown, [s * 0.332, 0.081, t * 0.248], 0.078, 0.162, 0.076)
      box(honey, [s * 0.14, 0.343, 0.302], 0.036, 0.373, 0.029)
      box(brass, [s * 0.14, 0.388, 0.325], 0.052, 0.091, 0.019)
    }
    wire(
      ink,
      [
        [-0.088, 0.341, 0.292],
        [-0.071, 0.31, 0.329],
        [0.072, 0.31, 0.329],
        [0.088, 0.341, 0.292],
      ],
      0.008,
    )
    at([0, 0.56, 0], 0.353, fan)
  })
  light([43.15, 1.138, -1.316], 0xffc175, 0.135, [0.328, 0.362, 0.257], 1.429)
  light([43.327, 1.047, 1.293], 0x96b8c1, 0.145, [0.246, 0.446, 0.213], 1.476)
}

function washstand() {
  const enamel = plain(0xfaecd6, 0.55)
  solid([0, 0, 0], 0.568, 0.548)
  for (let i = 0; i < 3; i++) {
    at(o, (i * tau) / 3, () => {
      wire(
        steel,
        [
          [0, 0.007, 0.274],
          [0, 0.105, 0.232],
          [0, 0.361, 0.122],
          [0, 0.592, 0.202],
          [0, 0.593, 0.241],
        ],
        0.011,
        18,
        10,
      )
      rod(black, [0, 0.002, 0.275], [0, 0.023, 0.267], 0.015)
    })
  }
  band(iron, 0.168, 0.204, 0.011)
  band(chrome, 0.591, 0.229, 0.012)
  at([0, 0.483, 0], 0, () => {
    turned(
      enamel,
      [
        [0, 0.003],
        [0.146, 0.003],
        [0.172, 0.019],
        [0.197, 0.067],
        [0.207, 0.122],
        [0.231, 0.134],
        [0.222, 0.14],
        [0.203, 0.133],
        [0.191, 0.087],
        [0.168, 0.026],
        [0.142, 0.008],
        [0, 0.008],
      ],
      49,
    )
    band(inkBlue, 0.134, 0.226, 0.0074)
    band(inkBlue, 0.025, 0.177, 0.0028)
    for (let i = 0; i < 8; i++)
      at(o, (i * pi) / 4, () => oval(red, [0.021, 0.01, 0.066], 0.039, 0.006, 0.064, 12))
    rod(plain(0x576960, 0.96), [0, 0.056, 0], [0, 0.058, 0], 0.182, 0.183, 40)
    for (const r of [0.036, 0.044, 0.059])
      at([0.071, 0.059, 0.021], [half, 0, 0], () => loop(grey, o, r, 0.00071, 22))
  })
  // A wicker basket full of handkerchiefs tucked into the iron legs.
  turned(
    brown,
    [
      [0.104, 0.002],
      [0.126, 0.119],
      [0.121, 0.119],
      [0.099, 0.018],
      [0, 0.018],
    ],
    24,
  )
  for (let i = 0; i < 11; i++) band(i % 2 ? honey : brown, 0.01 * i + 0.015, 0.106 + 0.002 * i, 0.005)
  for (let i = 0; i < 16; i++)
    at(o, (i * tau) / 16, () => rod(pine, [0.104, 0.006, 0], [0.127, 0.124, 0], 0.003))
  for (let i = 0; i < 5; i++)
    oval(
      i % 2 ? cotton : inkBlue,
      [0.068 * cos(i * 1.71), 0.098 + i * 0.01, 0.065 * sin(i * 1.71)],
      0.083,
      0.061,
      0.095,
    )
}

function bear() {
  // Threadbare velour, stitched snout, bead eyes, mismatched patches.
  const fur = mat('stucco', 0xce8f59, 0.132, 0.036)
  const patching = mat('porcelain', 0xf3d9a8, 0.227, 0.091)
  oval(fur, [0, 0.132, 0], 0.244, 0.276, 0.19, 32)
  oval(patching, [0, 0.106, 0.061], 0.159, 0.162, 0.078, 24)
  for (const s of sides) {
    at([s * 0.126, 0.152, 0.022], [0.348, 0, s * 0.376], () => oval(fur, o, 0.093, 0.194, 0.104, 22))
    at([s * 0.082, 0.056, 0.079], [0.096, s * 0.126, s * 0.258], () => {
      oval(fur, o, 0.117, 0.127, 0.198, 22)
      oval(patching, [0, 0, 0.076], 0.093, 0.099, 0.041, 22)
      for (let i = 0; i < 6; i++) {
        const a = i * 0.76 - 0.317
        rod(
          walnut,
          [0.035 * sin(a), 0.043 * cos(a), 0.087],
          [0.039 * sin(a + 0.24), 0.046 * cos(a + 0.24), 0.087],
          0.001,
        )
      }
    })
  }
  at([0, 0.307, 0], [0.127, 0.107, -0.16], () => {
    oval(fur, o, 0.234, 0.199, 0.189, 32)
    for (const s of sides) {
      oval(fur, [0.086 * s, 0.074, 0], 0.094, 0.097, 0.068, 24)
      oval(patching, [0.086 * s, 0.074, 0.021], 0.072, 0.074, 0.042, 16)
      oval(black, [0.046 * s, 0.012, 0.086], 0.019, 0.02, 0.016, 18)
      oval(ivory, [0.046 * s - 0.002, 0.016, 0.094], 0.004)
    }
    oval(patching, [0, -0.031, 0.079], 0.119, 0.087, 0.073, 24)
    oval(ink, [0, -0.013, 0.116], 0.027, 0.019, 0.014, 16)
    for (const s of sides)
      wire(
        walnut,
        [
          [0, -0.019, 0.117],
          [0, -0.037, 0.116],
          [s * 0.013, -0.042, 0.114],
          [s * 0.022, -0.038, 0.111],
        ],
        0.0014,
        9,
        4,
      )
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * 1.07
      rod(
        brown,
        [-0.004, 0.101 * sin(a), 0.095 * cos(a)],
        [0.004, 0.101 * sin(a + 0.048), 0.095 * cos(a + 0.048)],
        0.0014,
      )
    }
  })
  for (const s of sides) {
    at([0.031 * s, 0.225, 0.096], [0, 0, s * -0.436], () => oval(red, o, 0.094, 0.056, 0.027, 16))
    ribbon(red, [0, 0.224, 0.086], [0.038 * s, 0.166, 0.116], 0.018, 0.004)
  }
  oval(red, [0, 0.223, 0.113], 0.032, 0.033, 0.027)
}

function spareQuilt() {
  // A folded cotton comforter. The inner layers are compressed by its own weight.
  const pattern = mat('quilt', 0xf0d2b3, 1.052, 0.07)
  for (let i = 0; i < 3; i++)
    at([i * 0.006, 0.046 + i * 0.064, 0], 0.015 * i, () => {
      const cross: Surface = (u, v) => {
        const a = u * 2 - 1,
          t = v * 2 - 1
        const puff = Math.max(0, (1 - a ** 6) * (1 - t ** 8)) ** 0.276
        return [
          0.386 * a,
          0.036 * puff + 0.004 * sin(25 * u + 2 * v) + 0.005 * cos(51 * v + 3 * u),
          -0.191 * t + 0.018 * sin(6 * u - 0.21),
        ]
      }
      patch(pattern, 44, 27, cross)
      patch(pattern, 44, 27, (u, v) => {
        const [x, y, z] = cross(u, 1 - v)
        return [x, -y, z]
      })
      for (const s of sides)
        wire(
          i === 1 ? red : cotton,
          Array.from({ length: 45 }, (_, j) => cross(j / 44, s === -1 ? 0 : 1)),
          0.0042,
          48,
          6,
        )
    })
}

function canopy() {
  // Tied-up mosquito net over the headboard, scalloped and sewn along the hem.
  const fabric = mat('porcelain', 0xe2dac5, 0.59, 0.05)
  rod(brown, [40.456, 2.102, 1.069], [42.613, 2.102, 1.069], 0.018)
  for (const x of [40.604, 42.445]) {
    wire(
      black,
      [
        [x, 2.366, 1.064],
        [x, 2.109, 1.063],
        [x, 2.083, 1.054],
        [x + 0.027, 2.084, 1.079],
        [x + 0.029, 2.367, 1.064],
      ],
      0.0032,
      11,
    )
    rod(brass, [x, 2.076, 1.052], [x, 2.139, 1.052], 0.009)
  }
  const curtain: Surface = (u, v) => {
    const t = 1 - v
    const b = 1 - 0.857 * exp(-49 * (0.239 - u) ** 2)
    const h = 0.138 + 0.159 * sin(t * 2 * pi) ** 2
    return [40.524 + 2.05 * t, 2.091 - h * u, 0.992 + 0.044 * sin(t * 64 + u) + 0.023 * cos(t * 142) * b]
  }
  patch(fabric, 140, 27, curtain)
  for (const u of [1, 0.917])
    wire(
      inkBlue,
      Array.from({ length: 115 }, (_, i) => curtain(u, i / 114)),
      0.0022,
      118,
      5,
    )
  const end: Surface = (u, v) => {
    const taper = 1 - 0.817 * exp(-38 * (v - 0.401) ** 2)
    return [
      40.557 + 0.347 * taper * u - 0.038 * cos(5 * v),
      0.683 + v * 1.389 + 0.021 * sin(u * 9),
      0.968 + 0.035 * cos(u * 49 + 4 * v) + 0.066 * (1 - v),
    ]
  }
  patch(fabric, 54, 64, (u, v) => end(1 - u, v))
  patch(fabric, 45, 45, (u, v) => end(u, v))
  for (const v of [0.047, 0.067, 0.379, 0.402, 0.419]) {
    wire(
      v > 0.1 ? red : inkBlue,
      Array.from({ length: 61 }, (_, i) => end(i / 60, v)),
      0.0041,
      60,
    )
  }
  for (let i = 0; i < 16; i++)
    at([40.545 + i * 0.131, 2.102, 1.065], half, () => loop(brass, o, 0.022, 0.003, 14))
}

// Old leather schoolbag and a row of clipped notes at the side of the desk.
function satchel() {
  const hide = mat('flake', 0x8e4f36, 0.67, 0.31)
  box(hide, [0, 0.136, 0], 0.366, 0.265, 0.124)
  box(brown, [0, 0.117, 0.069], 0.318, 0.17, 0.051)
  for (const s of sides) {
    const x = 0.176 * s
    wire(
      walnut,
      [
        [x, 0.011, 0.049],
        [x, 0.239, 0.049],
        [x, 0.259, 0],
        [x, 0.232, -0.051],
        [x, 0.009, -0.051],
      ],
      0.007,
      21,
    )
    const strap = 0.114 * s
    wire(
      brown,
      [
        [strap, 0.261, -0.044],
        [strap, 0.184, -0.117],
        [strap, 0.074, -0.131],
        [strap, 0.007, -0.046],
      ],
      0.012,
      15,
    )
    ribbon(honey, [strap, 0.237, 0.073], [strap, 0.046, 0.111], 0.025, 0.005)
    box(brass, [strap, 0.124, 0.099], 0.042, 0.042, 0.011)
    box(walnut, [strap, 0.124, 0.107], 0.031, 0.032, 0.003)
    rod(brass, [strap, 0.123, 0.109], [strap, 0.132, 0.109], 0.003)
  }
  wire(
    brown,
    [
      [-0.071, 0.266, 0],
      [-0.057, 0.317, 0],
      [0.061, 0.317, 0],
      [0.071, 0.266, 0],
    ],
    0.012,
    18,
  )
  box(iron, [0, 0.196, 0.08], 0.132, 0.068, 0.007)
  box(leaf, [0, 0.196, 0.086], 0.123, 0.058, 0.004)
  panel(label(512 + 304, 1024 + 118, 86, 82), [0, 0.196, 0.09], 0.046, 0.045)
}

function keepsakes() {
  at([39.977, 0, 1.545], 0, washstand)
  at([41.706, 0.509, 1.74], -0.072, spareQuilt)
  at([41.246, 0.526, 1.745], pi - 0.29, bear)
  canopy()
  at([42.376, 0, -1.593], 0, () => {
    solid(o, 0.446, 0.417)
    at(o, 0.232, satchel)
  })
  at([39.425, 0, 1.28], half, () => {
    rod(walnut, [0, 1.562, -0.027], [0, 1.562, 0.05], 0.258, 0.251, 44)
    rod(plain(0x485851, 0.879), [0, 1.562, 0.049], [0, 1.562, 0.057], 0.229, 0.228, 44)
    loop(brass, [0, 1.562, 0.057], 0.228, 0.005, 40)
    box(honey, [0, 1.153, 0.125], 0.636, 0.038, 0.252)
    for (const s of sides) ribbon(iron, [0.211 * s, 0.934, 0.017], [0.211 * s, 1.131, 0.202], 0.018, 0.021)
    at([0.17, 1.175, 0.127], 0, cup)
    at([-0.154, 1.174, 0.138], 0, () => {
      rod(ivory, [0, 0, 0], [0, 0.142, 0], 0.041, 0.042, 24)
      rod(jade, [0, 0.119, 0], [0, 0.157, 0], 0.042, 0.043, 24)
      rod(inkBlue, [0, 0.157, 0], [0, 0.171, 0], 0.017)
    })
    box(ivory, [0, 1.189, 0.177], 0.129, 0.031, 0.076)
  })
  at([39.413, 1.81, -0.952], half, () => {
    box(brown, o, 0.316, 0.391, 0.033)
    for (const s of sides) {
      box(brass, [0.151 * s, 0, 0.015], 0.009, 0.37, 0.009)
      box(brass, [0, 0.184 * s, 0.015], 0.307, 0.008, 0.011)
    }
    box(leaf, [0, 0, 0.018], 0.264, 0.336, 0.011)
    panel(label(1024, 1024, 1024, 768), [0, 0.024, 0.027], 0.242, 0.187)
  })
}
