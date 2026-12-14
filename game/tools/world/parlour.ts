// Flat 204. Local +Z points back to the corridor. This file builds only the
// furniture. Solids are axis-aligned and separate from the turning parts.
import { BufferGeometry, Float32BufferAttribute, LatheGeometry, Vector2 } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import {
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
  rand,
  ribbon,
  rod,
  sides,
  solid,
  wire,
  type Finish,
  type XYZ,
} from './geometry'
import { black, brass, grey, iron, pine, rim, sign } from './fixtures'
import { slippers } from './household'

const { sin, cos, abs, sqrt } = Math
const tau = pi * 2,
  half = pi / 2
const rosewood = mat('wood', 0xa56239, 0.71, 0.55)
const teak = mat('wood', 0xe5ad6c, 0.72, 0.51)
const stain = mat('wood', 0x63351e, 0.44, 0.31)
const vermilion = mat('wood', 0xf53316, 0.53, 0.53)
const enamel = plain(0xaa1709, 0.46)
const oldGold = plain(0xe4b049, 0.81)
const bone = plain(0xf5ebce, 0.77)
const ink = plain(0x1b3662, 0.66)
const pewter = mat('metal', 0xdeded1, 0.68, 0.75)
const coal = plain(0x121515, 0.22)
const cord = plain(0x292821, 0.27)
const lacquer = plain(0x692211, 0.77)
const lip = plain(0xdec298, 0.59)
const origin: XYZ = [0, 0, 0]
const top = 0.759

function soft(m: Finish, p: XYZ, w: number, h: number, d: number, r: number, n = 1) {
  mesh(m, new RoundedBoxGeometry(w, h, d, n, r), p, undefined, [w, h])
}
function turn(m: Finish, profile: [number, number][], count = 24, depth = 1) {
  const g = new LatheGeometry(
    profile.map(([r, y]) => new Vector2(r, y)),
    count,
  )
  if (depth !== 1) g.scale(1, 1, depth)
  mesh(m, g, origin, undefined, [tau * Math.max(...profile.map(p => p[0])), 0.21])
}
function hoop(m: Finish, y: number, r: number, dr: number, n = 24) {
  at([0, y, 0], [half, 0, 0], () => loop(m, origin, r, dr, n))
}
function patch(
  m: Finish,
  n: number,
  h: number,
  point: (i: number, j: number) => [number, number, number, number, number],
  both = false,
) {
  const pos: number[] = [],
    uv: number[] = [],
    idx: number[] = []
  for (let j = 0; j <= h; j++)
    for (let i = 0; i <= n; i++) {
      const [x, y, z, u, v] = point(i, j)
      pos.push(x, y, z)
      uv.push(u, v)
      const a = j * (n + 1) + i,
        b = a + n + 1
      if (i < n && j < h) idx.push(a, b, a + 1, b, b + 1, a + 1)
    }
  for (let side = 0; side < (both ? 2 : 1); side++) {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(pos, 3))
    g.setAttribute('uv', new Float32BufferAttribute(uv, 2))
    g.setIndex(side ? idx.slice().reverse() : idx)
    g.computeVertexNormals()
    // UVs are authored coordinates where needed, rather than the random
    // swatch offset used by the normal repeating wall scans.
    mesh({ ...m, uv: [0, 0, 1, 1] }, g, origin)
  }
}

// A sheet of oilcloth cut a little too wide. The rectangular corner lobes
// have more free length, so they gather more deeply towards the bottom.
function diningTable() {
  const frame = mat('metal', 0x827c69, 0.53, 0.72)
  for (const s of sides) {
    const x = s * 0.267
    for (const f of sides) {
      const z = f * 0.282
      rod(frame, [x, 0.017, z], [x - 0.026 * f, 0.703, -z * 0.76], 0.016, 0.016, 10)
      rod(black, [x, 0.013, z], [x - 0.002 * f, 0.057, z * 0.88], 0.021, 0.021, 10)
      box(iron, [x, 0.694, -z * 0.76], 0.054, 0.048, 0.116)
    }
    rod(rim, [x - 0.043, 0.414, 0.004], [x + 0.031, 0.414, 0.004], 0.017, 0.017, 8)
    rod(frame, [x, 0.146, -0.189], [x, 0.146, 0.189], 0.009)
    box(teak, [x, 0.72, 0], 0.051, 0.029, 0.715)
  }
  rod(rosewood, [0, 0.728, 0], [0, 0.756, 0], 0.544, 0.55, 64)
  const cloth = mat('oilcloth', 0xffffff, 1.25, 0.52)
  patch(
    cloth,
    96,
    8,
    (i, j) => {
      const a = (tau * i) / 96
      const t = Math.max(0, (j - 2) / 6)
      const wave = 0.51 + 0.49 * cos(4 * a + 0.39)
      const sag = 0.076 + 0.111 * wave + 0.02 * cos(7 * a + 0.45)
      const folds = 0.012 * sin(19 * a + 0.4) + 0.008 * cos(31 * a - 0.19) + 0.003 * sin(42 * a)
      const r = j === 0 ? 0 : j === 1 ? 0.49 : 0.553 + 0.017 * t + t * (0.6 + 0.5 * wave) * folds
      const uv = j < 3 ? r : 0.553 + sag * t
      return [
        r * sin(a),
        j < 3 ? 0.759 : 0.759 - sag * t + 0.004 * sin(11 * a) * t,
        r * cos(a),
        0.5 + (uv * sin(a)) / 1.25,
        0.5 + (uv * cos(a)) / 1.25,
      ]
    },
    true,
  )
}

function stool(m: Finish) {
  // Thin pressed rim, hollow grip and tapered legs with a return lip.
  for (const s of sides)
    for (const k of sides) {
      const a: XYZ = [0.155 * s, 0.012, 0.155 * k],
        b: XYZ = [0.116 * s, 0.37, 0.116 * k]
      ribbon(m, a, b, 0.044, 0.015)
      ribbon(m, [0.167 * s, 0.012, 0.141 * k], [0.128 * s, 0.37, 0.102 * k], 0.015, 0.042)
      box(m, [0.155 * s, 0.011, 0.155 * k], 0.049, 0.022, 0.05)
    }
  for (const s of sides) {
    box(m, [s * 0.144, 0.114, 0], 0.019, 0.044, 0.291)
    box(m, [0, 0.127, s * 0.144], 0.296, 0.04, 0.017)
    box(m, [0, 0.332, s * 0.133], 0.281, 0.062, 0.018)
    box(m, [s * 0.133, 0.332, 0], 0.018, 0.062, 0.281)
    soft(m, [0, 0.383, s * 0.083], 0.316, 0.043, 0.146, 0.013)
    soft(m, [s * 0.104, 0.383, 0], 0.107, 0.042, 0.024, 0.008)
  }
}

// Each setting has a slightly different serving size. A pale dome fills
// the body of the bowl; individual polished grains break the lit silhouette.
function bowl(filling: number) {
  turn(
    bone,
    [
      [0, 0],
      [0.035, 0],
      [0.036, 0.007],
      [0.038, 0.015],
      [0.051, 0.021],
      [0.068, 0.038],
      [0.078, 0.059],
      [0.082, 0.079],
      [0.081, 0.084],
      [0.077, 0.084],
      [0.075, 0.062],
      [0.064, 0.042],
      [0.048, 0.026],
      [0.001, 0.02],
    ],
    32,
  )
  turn(
    ink,
    [
      [0.0816, 0.075],
      [0.0827, 0.08],
    ],
    32,
  )
  turn(
    ink,
    [
      [0.054, 0.022],
      [0.057, 0.025],
    ],
    32,
  )
  turn(
    ink,
    [
      [0.0365, 0.004],
      [0.0365, 0.007],
    ],
    28,
  )
  for (let k = 0; k < 14; k++) {
    at(origin, (k * tau) / 14, () => {
      at([0, 0.054, 0.0759], [0.4, 0, pi * 0.25], () => {
        box(ink, origin, 0.012, 0.012, 0.002)
        box(bone, [0, 0, 0.0012], 0.005, 0.005, 0.001)
      })
    })
  }
  const rice = plain(0xffefc8, 0.4)
  const rh = 0.017 + 0.029 * filling
  oval(rice, [0, 0.069, 0], 0.148, rh * 2, 0.148, 19)
  for (let j = 0; j < 55; j++) {
    const a = j * 2.399,
      radius = 0.071 * sqrt((0.33 + j) / 55)
    const height = 0.069 + rh * sqrt(1 - (radius / 0.074) ** 2)
    at(
      [radius * cos(a), height, radius * sin(a)],
      [rand(-0.46, 0.46), rand(-pi, pi), rand(-0.26, 0.25)],
      () => {
        oval(j % 3 ? rice : bone, origin, 0.006, 0.004, 0.012, 6)
      },
    )
  }
}
function setting(p: XYZ, angle: number, rice: number) {
  at(p, angle, () => {
    bowl(rice)
    // The far ends of the chopsticks sit on a porcelain pillow.
    at([0.124, 0, 0.009], 0.081, () => {
      soft(bone, [0.002, 0.006, -0.055], 0.058, 0.012, 0.018, 0.005)
      for (const s of sides) {
        const x = s * 0.009
        rod(lacquer, [x, 0.022, -0.141], [x, 0.005, 0.096], 0.0024, 0.0044, 7)
        rod(oldGold, [x, 0.0077, 0.068], [x, 0.0074, 0.072], 0.0045, 0.0045, 7)
        rod(lip, [x, 0.0069, 0.076], [x, 0.0067, 0.079], 0.0045, 0.0045, 7)
      }
    })
    // Tea and enamel rim, with the saucer set back from the edge.
    at([-0.107, 0, -0.068], 0, () => {
      turn(
        bone,
        [
          [0, 0],
          [0.021, 0],
          [0.026, 0.007],
          [0.034, 0.049],
          [0.031, 0.05],
          [0.023, 0.009],
          [0, 0.006],
        ],
        17,
      )
      turn(
        ink,
        [
          [0.0334, 0.042],
          [0.0343, 0.047],
        ],
        17,
      )
      rod(plain(0x693914, 0.95), [0, 0.014, 0], [0, 0.035, 0], 0.024, 0.028, 15)
    })
  })
}
function platter() {
  turn(
    bone,
    [
      [0.001, 0],
      [0.081, 0],
      [0.089, 0.006],
      [0.145, 0.023],
      [0.146, 0.028],
      [0.14, 0.029],
      [0.109, 0.017],
      [0.086, 0.012],
      [0.001, 0.012],
    ],
    32,
    0.739,
  )
  turn(
    ink,
    [
      [0.138, 0.0285],
      [0.134, 0.0271],
    ],
    32,
    0.739,
  )
  turn(
    ink,
    [
      [0.124, 0.0239],
      [0.121, 0.0225],
    ],
    32,
    0.739,
  )
  turn(
    lacquer,
    [
      [0.107, 0.0173],
      [0, 0.0173],
    ],
    27,
    0.739,
  )
}

// Fluted, reddish slices with a caramelised rim and a warm pink centre.
function roast() {
  platter()
  const glaze = plain(0x9a2a0c, 0.86),
    inside = plain(0xe6a173, 0.57)
  for (let i = 0; i < 9; i++)
    at(
      [-0.079 + 0.019 * i, 0.034 + 0.006 * sin(0.6 * i), 0.005 * cos(i)],
      [rand(-0.14, 0.071), -0.086 * i, 0.39 + 0.066 * sin(i)],
      () => {
        const w = rand(0.031, 0.036)
        oval(glaze, origin, w, 0.036, 0.102, 11)
        oval(inside, [0, 0.011, 0], w * 0.77, 0.019, 0.086, 9)
        oval(plain(0xc77755, 0.51), [0.001, 0.014, -0.007], w * 0.66, 0.014, 0.063, 8)
      },
    )
  for (let k = 0; k < 14; k++)
    at([rand(-0.064, 0.066), rand(0.05, 0.054), rand(-0.016, 0.018)], rand(-pi, pi), () => {
      rod(plain(k % 2 ? 0x8aaa33 : 0x488035), [-0.005, 0, 0], [0.006, -0.001, 0], 0.0035, 0.004, 5)
    })
}
function greens() {
  platter()
  for (let k = 0; k < 9; k++) {
    const y = 0.024 + k * 0.003
    at([0, y, ((k % 3) - 1) * 0.018], rand(-0.45, 0.45), () => {
      rod(plain(k % 2 ? 0x9cc25c : 0xc9d9a2, 0.57), [-0.093, 0, 0], [0.047, 0.004, 0], 0.009, 0.005, 8)
      patch(
        plain(k % 2 ? 0x487022 : 0x598938, 0.73),
        6,
        5,
        (i, j) => {
          const u = i / 6,
            v = j / 5,
            w = 2 * v - 1
          return [
            0.084 * u + 0.009,
            0.004 + 0.011 * sin(u * pi) + w * w * 0.005 + 0.002 * sin(5 * i + k),
            (sin(u * pi) * 0.022 + 0.005) * w,
            u,
            v,
          ]
        },
        true,
      )
    })
  }
  for (let k = 0; k < 8; k++) oval(lip, [0.043 * cos(k), 0.052, 0.029 * sin(k * 2)], 0.014, 0.005, 0.008, 6)
}
function teapot() {
  const clay = plain(0x9b4124, 0.49)
  turn(
    clay,
    [
      [0, 0],
      [0.041, 0],
      [0.055, 0.008],
      [0.077, 0.029],
      [0.085, 0.052],
      [0.082, 0.077],
      [0.068, 0.091],
      [0.049, 0.099],
      [0.052, 0.109],
      [0.049, 0.113],
      [0, 0.113],
    ],
    30,
  )
  turn(
    lacquer,
    [
      [0.052, 0.111],
      [0.055, 0.116],
      [0.041, 0.127],
      [0.022, 0.133],
      [0.001, 0.135],
    ],
    30,
  )
  oval(clay, [0, 0.14, 0], 0.031, 0.024, 0.031, 12)
  wire(
    clay,
    [
      [-0.056, 0.033, 0],
      [-0.096, 0.046, 0],
      [-0.109, 0.073, 0],
      [-0.135, 0.108, 0],
    ],
    0.015,
    11,
    11,
  )
  rod(clay, [-0.069, 0.041, 0], [-0.099, 0.055, 0], 0.031, 0.014, 16)
  rod(coal, [-0.133, 0.105, 0], [-0.136, 0.109, 0], 0.01, 0.01)
  wire(
    clay,
    [
      [0.064, 0.089, 0],
      [0.117, 0.098, 0],
      [0.121, 0.043, 0],
      [0.078, 0.026, 0],
    ],
    0.009,
    14,
    9,
  )
  wire(
    enamel,
    [
      [0, 0.134, 0],
      [0.056, 0.109, -0.014],
      [0.095, 0.097, -0.012],
      [0.1, 0.094, 0.011],
      [0.09, 0.103, 0.009],
      [0.094, 0.101, -0.017],
    ],
    0.0018,
    16,
    4,
  )
  hoop(lacquer, 0.011, 0.057, 0.0027)
}
function supper() {
  diningTable()
  setting([-0.005, top, 0.399], 0, 1)
  setting([-0.379, top, -0.087], -1.841, 0.53)
  setting([0.381, top, -0.084], 1.808, 0.77)
  at([-0.137, top, 0.061], -0.244, roast)
  at([0.142, top, -0.012], 0.11, greens)
  at([0.016, top, -0.284], -0.31, teapot)
  at([-0.196, top, -0.247], -0.041, () => {
    const glass = plain(0x352510, 0.84)
    turn(
      glass,
      [
        [0.001, 0],
        [0.037, 0],
        [0.039, 0.016],
        [0.038, 0.096],
        [0.035, 0.102],
        [0.016, 0.132],
        [0.016, 0.158],
        [0, 0.16],
      ],
      18,
    )
    rod(enamel, [0, 0.15, 0], [0, 0.173, 0], 0.021, 0.022, 18)
    rod(
      print('signs', 0, [0.336, 0.808, 0.141, 0.188]),
      [0, 0.018, 0],
      [0, 0.091, 0],
      0.0395,
      0.0395,
      23,
      false,
    )
  })
}

// Cane bent into a continuous loop, lashed to the rails with a pale wrap.
// Keep the complete chair in a single moving batch, including the seat.
function rocker() {
  const cane = plain(0xc48140, 0.43),
    honey = plain(0xdca55b, 0.41),
    shade = plain(0x7c411d, 0.34)
  for (const s of sides) {
    const x = 0.263 * s
    const runner: XYZ[] = []
    for (let k = -5; k <= 5; k++) {
      const z = k * 0.09
      runner.push([x, 0.023 + 0.481 * z * z, z])
    }
    wire(cane, runner, 0.022, 20, 8)
    for (const f of sides) {
      const z = 0.211 * f
      rod(shade, [x, 0.04, z], [x, 0.557, z * 0.92], 0.017, 0.018, 9)
      for (const y of [0.061, 0.072, 0.086, 0.321, 0.334, 0.347, 0.358, 0.488, 0.502, 0.516]) {
        const zz = z * (1 - (0.08 * (y - 0.04)) / 0.517)
        rod(honey, [x, y, zz], [x, y + 0.009, zz], 0.019, 0.02, 7, false)
      }
      rod(cane, [x, 0.149, z * 0.95], [x, 0.342, -z * 0.83], 0.009)
    }
    wire(
      cane,
      [
        [x, 0.19, 0.213],
        [x, 0.471, 0.255],
        [x, 0.546, 0.203],
        [x, 0.557, 0.1],
        [x, 0.593, -0.224],
        [x, 0.68, -0.282],
        [x, 0.791, -0.319],
      ],
      0.026,
      17,
      9,
    )
    wire(
      shade,
      [
        [x, 0.21, -0.207],
        [x, 0.35, -0.215],
        [x, 0.623, -0.259],
        [x, 0.976, -0.349],
        [s * 0.19, 1.031, -0.355],
        [0, 1.051, -0.354],
      ],
      0.02,
      19,
      8,
    )
    wire(
      shade,
      [
        [x, 0.354, 0.246],
        [x, 0.331, 0.131],
        [x, 0.333, -0.204],
        [x, 0.41, -0.235],
      ],
      0.022,
      13,
      8,
    )
    rod(cane, [-0.262, 0.348, 0.224 * s], [0.262, 0.348, 0.224 * s], 0.021)
    rod(cane, [-0.262, 0.158, 0.208 * s], [0.262, 0.158, 0.208 * s], 0.013)
  }
  for (let i = -9; i <= 9; i++) {
    const x = i * 0.025
    wire(
      i % 3 ? cane : honey,
      [
        [x, 0.349, 0.226],
        [x, 0.348, 0.11],
        [x, 0.333, -0.056],
        [x, 0.349, -0.193],
        [x, 0.471, -0.224],
        [x, 0.718, -0.294],
        [x, 0.904, -0.307],
        [x, 1.049 - 0.04 * (x / 0.226) ** 2, -0.349],
      ],
      0.0095,
      15,
      5,
    )
  }
  for (let j = 0; j < 15; j++) {
    const t = j / 14
    const y = 0.433 + 0.52 * t,
      z = -0.22 - 0.093 * t
    wire(
      j % 4 ? honey : shade,
      [
        [-0.264, y, z - 0.018],
        [0, y - 0.011, z + 0.007],
        [0.264, y, z - 0.018],
      ],
      0.0042,
      9,
      5,
    )
  }
  for (const y of [0.415, 0.844, 0.972]) {
    const z = -0.228 - (y - 0.411) * 0.236
    rod(cane, [-0.265, y, z], [0.265, y, z], 0.017, 0.017, 10)
  }
}

function settee() {
  for (const side of sides) {
    const x = 0.777 * side
    for (const f of sides) {
      const z = f * 0.254
      rod(stain, [x, 0.014, z], [x, 0.398, z], 0.036, 0.047, 10)
      rod(brass, [x, 0.012, z], [x, 0.08, z], 0.037, 0.038, 10)
    }
    box(rosewood, [0, 0.275, side * 0.263], 1.565, 0.147, 0.045)
    box(teak, [0, 0.308, side * 0.291], 1.526, 0.017, 0.011)
    box(teak, [x, 0.307, 0], 0.04, 0.089, 0.551)
    wire(
      rosewood,
      [
        [x, 0.241, 0.263],
        [x, 0.482, 0.263],
        [x, 0.572, 0.225],
        [x, 0.598, 0.073],
        [x, 0.607, -0.242],
        [x, 0.76, -0.287],
      ],
      0.042,
      16,
      11,
    )
    for (let j = -4; j <= 4; j++) {
      const z = j * 0.048
      rod(teak, [x, 0.325, z], [x, 0.589, z - 0.039], 0.011, 0.009, 7)
      rod(stain, [x, 0.441, z - 0.016], [x, 0.479, z - 0.021], 0.014, 0.014, 7)
    }
    rod(rosewood, [x, 0.21, -0.226], [x, 0.924, -0.31], 0.036)
    oval(teak, [x, 0.93, -0.306], 0.092, 0.067, 0.081, 11)
  }
  box(rosewood, [0, 0.363, 0], 1.53, 0.059, 0.58)
  box(stain, [0, 0.626, -0.266], 1.49, 0.566, 0.044)
  soft(rosewood, [0, 0.921, -0.278], 1.596, 0.084, 0.098, 0.033)
  const vinyl = mat('metal', 0x90603d, 0.437, 0.94)
  for (const s of sides) {
    const x = s * 0.36
    soft(vinyl, [x, 0.44, 0.029], 0.705, 0.122, 0.588, 0.057, 2)
    wire(
      stain,
      [
        [x - 0.344, 0.452, 0.105],
        [x - 0.336, 0.45, 0.291],
        [x - 0.282, 0.449, 0.326],
        [x + 0.294, 0.455, 0.325],
        [x + 0.344, 0.451, 0.269],
        [x + 0.347, 0.449, 0.12],
      ],
      0.004,
      16,
      5,
    )
    at([x, 0.69, -0.16], [-0.131, 0, 0], () => {
      soft(vinyl, origin, 0.706, 0.441, 0.171, 0.067, 2)
      for (const f of sides) {
        for (let j = -1; j <= 1; j++) oval(stain, [0.195 * j, f * 0.079, 0.085], 0.023, 0.024, 0.011, 8)
        box(rosewood, [0.333 * f, 0, 0.047], 0.011, 0.369, 0.021)
      }
    })
  }
  // Newspaper folded for the crossword, with reading glasses laid down open.
  at([-0.447, 0.506, 0.122], -0.288, () => {
    box(lip, origin, 0.322, 0.009, 0.261)
    at([0, 0.005, 0], [-half, 0, 0], () =>
      panel(print('paper', 0, [0.503, 0.004, 0.243, 0.327]), origin, 0.321, 0.26),
    )
    at([0.027, 0.013, 0.044], [half, 0.186, 0], () => {
      for (const s of sides) {
        loop(brass, [0.033 * s, 0, 0], 0.026, 0.002, 19)
        wire(
          iron,
          [
            [0.058 * s, 0, 0],
            [s * 0.051, -0.022, 0.006],
            [-0.017 * s, -0.008, 0.009],
            [-0.035 * s, 0.007, 0.011],
          ],
          0.0019,
          9,
          5,
        )
      }
      rod(brass, [-0.009, 0, 0], [0.009, 0, 0], 0.002)
    })
  })
  // Rush mat thrown across the less worn end of the seat.
  const straw = plain(0xc98b52, 0.39)
  at([0.385, 0.502, 0.032], 0.031, () => {
    box(teak, origin, 0.491, 0.007, 0.432)
    for (let j = -11; j <= 11; j++) box(j % 4 ? straw : pine, [0, 0.005, 0.018 * j], 0.48, 0.006, 0.013)
    for (let j of [-0.221, -0.204, 0.204, 0.221]) box(enamel, [j, 0.009, 0], 0.008, 0.003, 0.422)
  })
}

// The old set has a separate semi-convex phosphor face. The mask gives the
// picture a rounded outline without a second screen over the lit surface.
function television() {
  const plastic = plain(0x3c3429, 0.44)
  soft(rosewood, origin, 0.71, 0.489, 0.435, 0.028, 2)
  soft(black, [0, 0, 0.213], 0.68, 0.456, 0.025, 0.011)
  soft(plain(0x55574c, 0.68), [-0.076, 0, 0.221], 0.514, 0.398, 0.047, 0.023, 2)
  soft(coal, [-0.076, 0, 0.245], 0.493, 0.381, 0.017, 0.008)
  const screen = { ...plain(0xffffff, 0.59), tex: 'crt', glow: 1.05, shadow: false }
  moving('flatTV', () => {
    patch(screen, 28, 22, (i, j) => {
      // Parameter u increases towards +X and v upwards. Reverse the V axis
      // while meshing so the front normals point out towards +Z.
      const u = i / 28,
        v = 1 - j / 22
      const a = 2 * u - 1,
        b = 2 * v - 1
      const x = 0.237 * a * (1 - 0.051 * b ** 10),
        y = 0.178 * b * (1 - 0.071 * a ** 10)
      return [x - 0.076, y, 0.256 + 0.016 * (1 - a * a) * (1 - b * b), u, v]
    })
  })
  for (const s of sides)
    for (const f of sides) rod(rim, [s * 0.328, f * 0.217, 0.218], [s * 0.328, f * 0.217, 0.23], 0.004)
  // Knurled selectors, white registration marks and a vertical speaker grille.
  for (let k = 0; k < 2; k++) {
    const y = 0.136 - k * 0.101
    rod(pewter, [0.249, y, 0.221], [0.249, y, 0.24], 0.042, 0.042, 23)
    rod(plastic, [0.249, y, 0.238], [0.249, y, 0.269], 0.034, 0.033, 21)
    for (let j = 0; j < 15; j++) {
      const a = (j * tau) / 15
      rod(
        iron,
        [0.249 + 0.033 * cos(a), y + 0.033 * sin(a), 0.242],
        [0.249 + 0.033 * cos(a), y + 0.033 * sin(a), 0.267],
        0.003,
        0.003,
        5,
        false,
      )
    }
    at([0.249, y, 0.271], [0, 0, 0.47 - k * 1.308], () => {
      soft(plastic, origin, 0.021, 0.065, 0.011, 0.004)
      box(bone, [0, 0.02, 0.006], 0.005, 0.016, 0.001)
    })
  }
  for (let i = 0; i < 15; i++) box(grey, [0.247, -0.058 - 0.0085 * i, 0.229], 0.123, 0.003, 0.009)
  for (let i = 0; i < 5; i++) box(iron, [0.198 + 0.024 * i, -0.033, 0.238], 0.018, 0.014, 0.021)
  rod(lit(0xff2d0f, 2), [0.19, -0.197, 0.225], [0.19, -0.197, 0.235], 0.006)
  for (const s of sides) {
    for (let j = 0; j < 11; j++) box(black, [s * 0.355, 0.129, j * 0.017 - 0.132], 0.004, 0.122, 0.009)
    for (const t of sides) box(black, [s * 0.251, -0.26, t * 0.134], 0.078, 0.043, 0.079)
    rod(iron, [s * 0.023, 0.266, -0.081], [s * 0.171, 0.56, -0.087], 0.0045, 0.0042)
    rod(rim, [s * 0.171, 0.56, -0.087], [s * 0.288, 0.794, -0.092], 0.0027, 0.0023)
    oval(ivoryKnob, [s * 0.288, 0.794, -0.092], 0.012, 0.026, 0.012, 8)
  }
  soft(plastic, [0, 0.257, -0.081], 0.155, 0.054, 0.089, 0.023)
}
const ivoryKnob = plain(0xc7bc96, 0.58)
function pulls(x: number, y: number, z: number, w = 0.101) {
  for (const s of sides) rod(brass, [x + (s * w) / 2, y, z - 0.013], [x + (s * w) / 2, y, z + 0.029], 0.008)
  rod(brass, [x - w * 0.52, y, z + 0.025], [x + w * 0.52, y, z + 0.025], 0.008)
}
function tapes(x: number, y: number, z: number, n: number) {
  for (let i = 0; i < n; i++) {
    const yy = y + i * 0.028
    at([x, yy + 0.014, z], 0.027 * sin(i * 2.861), () => {
      box(coal, origin, 0.185, 0.027, 0.105)
      box(i % 2 ? ivoryKnob : lip, [0, 0, 0.053], 0.139, 0.019, 0.002)
      for (let j = 0; j < 6; j++) box(iron, [-0.044 + j * 0.009, 0, 0.055], 0.006, 0.011, 0.002)
      box(i % 2 ? ink : enamel, [0.051, 0, 0.055], 0.017, 0.016, 0.002)
    })
  }
}
function tvStand() {
  for (const s of sides) {
    for (const t of sides)
      rod(stain, [0.724 * s, 0.014, t * 0.191], [0.717 * s, 0.214, t * 0.184], 0.032, 0.044)
    box(rosewood, [0.772 * s, 0.367, 0], 0.046, 0.511, 0.467)
    box(stain, [0.341 * s, 0.367, 0], 0.042, 0.521, 0.481)
    box(rosewood, [0.555 * s, 0.389, 0.231], 0.391, 0.436, 0.048)
    box(teak, [0.555 * s, 0.389, 0.256], 0.333, 0.395, 0.027)
    box(stain, [0.555 * s, 0.39, 0.272], 0.284, 0.352, 0.012)
    for (let j = -7; j <= 7; j++) box(rosewood, [s * 0.555 + j * 0.018, 0.389, 0.284], 0.013, 0.345, 0.022)
    pulls(0.416 * s, 0.455, 0.283, 0.053)
  }
  box(stain, [0, 0.357, -0.229], 1.521, 0.462, 0.029)
  for (const y of [0.142, 0.357, 0.591]) box(rosewood, [0, y, 0], 1.549, 0.037, 0.48)
  soft(teak, [0, 0.635, 0], 1.642, 0.067, 0.549, 0.014)
  box(rosewood, [0, 0.676, 0], 1.639, 0.016, 0.547)
  box(coal, [0, 0.443, 0.013], 0.554, 0.122, 0.404)
  box(iron, [0, 0.446, 0.22], 0.557, 0.116, 0.015)
  box(coal, [-0.114, 0.462, 0.232], 0.226, 0.037, 0.012)
  box(coal, [0.061, 0.456, 0.231], 0.096, 0.049, 0.013)
  for (let i = 0; i < 4; i++) {
    const x = 0.035 + 0.017 * i
    for (let j = 0; j < 3; j++) box(lit(0x52955f, 0.67), [x, 0.444 + 0.009 * j, 0.239], 0.009, 0.002, 0.001)
  }
  for (let i = 0; i < 8; i++) box(black, [-0.211 + 0.032 * i, 0.422, 0.228], 0.023, 0.012, 0.016)
  rod(pewter, [0.219, 0.447, 0.223], [0.219, 0.447, 0.262], 0.041, 0.039, 19)
  for (let j = -1; j <= 1; j++) tapes(j * 0.191, 0.161, 0.164, 4 + ((j + 1) % 3))
  tapes(0.504, 0.684, 0.142, 5)
  // Rear power outlet and a single loose aerial lead.
  box(lip, [0.517, 1.023, -0.271], 0.14, 0.101, 0.036)
  box(black, [0.529, 1.024, -0.239], 0.057, 0.056, 0.044)
  wire(
    black,
    [
      [0.529, 1.024, -0.227],
      [0.584, 0.837, -0.168],
      [0.553, 0.731, -0.134],
      [0.417, 0.732, -0.152],
      [0.299, 0.857, -0.189],
    ],
    0.006,
    18,
  )
  at([0, 0.962, 0], 0, television)
}

function wallPhone() {
  const plastic = plain(0xe9ce96, 0.65)
  const base = plain(0x6e4730, 0.31)
  soft(base, [0, 0, 0.012], 0.191, 0.251, 0.036, 0.012)
  soft(plastic, [0, 0, 0.046], 0.193, 0.251, 0.069, 0.019)
  soft(base, [0.044, -0.015, 0.08], 0.081, 0.103, 0.009, 0.004)
  for (let j = 0; j < 4; j++)
    for (let i = -1; i <= 1; i++) {
      const x = 0.044 + i * 0.024,
        y = 0.019 - j * 0.023
      soft(j === 3 && i === 1 ? enamel : bone, [x, y, 0.087], 0.02, 0.019, 0.012, 0.003)
      box(cord, [x, y, 0.093], 0.003, 0.007, 0.001)
    }
  box(base, [0.044, 0.067, 0.079], 0.079, 0.034, 0.005)
  box(bone, [0.044, 0.067, 0.082], 0.074, 0.028, 0.002)
  for (let j = 0; j < 7; j++) box(ink, [0.019 + j * 0.008, 0.066, 0.083], 0.004, 0.01, 0.001)
  for (let j = -2; j <= 2; j++)
    box(base, [0.044, -0.093 + j * 0.005, 0.081], 0.061 - abs(j) * 0.005, 0.002, 0.001)
  for (const s of sides) {
    soft(base, [-0.052, s * 0.074, 0.083], 0.079, 0.061, 0.019, 0.007)
    at([-0.052, s * 0.095, 0.114], [s * 0.26, 0, 0], () => {
      soft(plastic, origin, 0.07, 0.066, 0.068, 0.019, 2)
      soft(lip, [0, 0, -0.032], 0.069, 0.066, 0.014, 0.006)
    })
  }
  soft(plastic, [-0.052, 0, 0.132], 0.056, 0.191, 0.038, 0.014, 2)
  // The handset cord hangs in a deep loop. Wind its turns on the two
  // vertical runs and the rounded lower bend in a single continuous tube.
  const coil: XYZ[] = [[-0.052, -0.12, 0.108]]
  for (let i = 0; i <= 296; i++) {
    const t = i / 296,
      theta = 40 * t * tau
    const bend = pi * Math.max(0, Math.min(1, (t - 0.43) / 0.14))
    const r = 0.052 + 0.007 * cos(theta)
    const drop = 0.13 + 0.59 * Math.min(0.43, t, 1 - t)
    coil.push([-r * cos(bend), -drop - r * sin(bend), 0.101 - 0.067 * t + 0.007 * sin(theta)])
  }
  coil.push([0.052, -0.114, 0.034])
  wire(base, coil, 0.0024, 330, 5)
  wire(
    base,
    [
      [0.089, 0.047, 0.016],
      [0.129, 0.036, 0.01],
      [0.134, -0.019, 0.009],
      [0.135, -0.462, 0.009],
      [0.136, -0.777, 0.011],
    ],
    0.0035,
    11,
    5,
  )
}
function shoeRack() {
  for (const s of sides) {
    for (const t of sides) box(stain, [s * 0.423, 0.047, t * 0.109], 0.061, 0.094, 0.062)
    box(rosewood, [s * 0.455, 0.409, 0], 0.039, 0.702, 0.316)
    box(teak, [s * 0.218, 0.505, 0.131], 0.419, 0.468, 0.038)
    box(stain, [s * 0.218, 0.499, 0.151], 0.357, 0.414, 0.007)
    for (let j = 0; j < 14; j++)
      at([s * 0.218, 0.312 + 0.029 * j, 0.168], [0.47, 0, 0], () =>
        box(rosewood, origin, 0.353, 0.031, 0.011),
      )
    rod(brass, [0.059 * s, 0.531, 0.15], [0.059 * s, 0.531, 0.207], 0.008)
    oval(brass, [0.059 * s, 0.531, 0.208], 0.031, 0.031, 0.023, 9)
  }
  for (let y of [0.071, 0.247, 0.758]) box(rosewood, [0, y, 0], 0.939, 0.039, 0.324)
  box(stain, [0, 0.407, -0.146], 0.921, 0.658, 0.028)
  soft(teak, [0, 0.787, 0], 0.992, 0.026, 0.364, 0.009)
  // The lower shelf is left open. Cloth slippers, bound soles, loose tabs.
  for (let j = -2; j <= 2; j++)
    at([j * 0.139, 0.092, 0.021], j === 2 ? 0.201 : 0.011 * j, () => {
      const outer = j < 0 ? ink : cord
      soft(black, [0, 0.01, 0], 0.108, 0.022, 0.253, 0.011)
      oval(outer, [0, 0.031, -0.034], 0.109, 0.065, 0.198, 10)
      soft(outer, [0, 0.042, 0.063], 0.099, 0.068, 0.114, 0.024)
      oval(black, [0, 0.07, 0.026], 0.078, 0.025, 0.127, 9)
      box(lip, [0, 0.073, 0.113], 0.024, 0.036, 0.006)
    })
  // Ceramic key dish, two keys and a brown envelope below the telephone.
  at([0.293, 0.802, 0.034], 0, () => {
    turn(
      bone,
      [
        [0, 0],
        [0.049, 0],
        [0.074, 0.023],
        [0.071, 0.024],
        [0.046, 0.008],
        [0, 0.008],
      ],
      23,
    )
    at([-0.021, 0.014, 0.018], [half, -0.61, 0], () => {
      loop(brass, origin, 0.018, 0.0024)
      for (const s of sides) {
        ribbon(s > 0 ? rim : brass, [0, 0, 0.001 * s], [0.044, 0.008 * s, 0.001 * s], 0.009, 0.003)
        box(brass, [0.041, 0.006 * s, 0.001 * s], 0.009, 0.014, 0.003)
      }
    })
  })
  at([-0.074, 0.805, 0.032], 0.122, () => {
    box(lip, origin, 0.243, 0.009, 0.127)
    box(bone, [0.027, 0.006, 0], 0.131, 0.002, 0.062)
    box(rougeSeal, [0.095, 0.006, 0.036], 0.031, 0.001, 0.039)
    for (let i = 0; i < 4; i++) box(iron, [0.02, 0.008, 0.014 * i - 0.022], 0.089, 0.001, 0.003)
  })
  at([-0.162, 1.373, -0.204], 0, wallPhone)
}
const rougeSeal = plain(0x93301d, 0.33)

function altar() {
  // Old red lacquer cabinet with recessed panels and a dark shadow rebate.
  const cinnabar = plain(0x961808, 0.41)
  for (const s of sides) {
    for (const t of sides) box(stain, [0.308 * s, 0.073, 0.136 + t * 0.089], 0.051, 0.146, 0.049)
    box(rosewood, [s * 0.329, 0.499, 0.119], 0.064, 0.736, 0.233)
    box(vermilion, [s * 0.157, 0.437, 0.243], 0.299, 0.49, 0.029)
    box(cinnabar, [s * 0.157, 0.434, 0.261], 0.261, 0.444, 0.016)
    box(rosewood, [s * 0.157, 0.434, 0.271], 0.224, 0.411, 0.008)
    rod(brass, [s * 0.047, 0.558, 0.272], [s * 0.047, 0.558, 0.294], 0.017, 0.014, 8)
    loop(brass, [s * 0.047, 0.539, 0.296], 0.022, 0.003)
    box(vermilion, [s * 0.157, 0.766, 0.246], 0.303, 0.141, 0.039)
    pulls(s * 0.157, 0.762, 0.263, 0.069)
  }
  box(stain, [0, 0.491, 0.111], 0.69, 0.726, 0.219)
  for (const y of [0.161, 0.693, 0.849]) box(vermilion, [0, y, 0.142], 0.721, 0.037, 0.274)
  box(vermilion, [0, 0.891, 0.139], 0.777, 0.059, 0.306)
  box(oldGold, [0, 0.891, 0.294], 0.765, 0.007, 0.006)
  box(vermilion, [0, 1.462, 0.039], 0.716, 1.111, 0.063)
  box(stain, [0, 1.541, 0.073], 0.507, 0.722, 0.016)
  box(cinnabar, [0, 1.541, 0.084], 0.452, 0.697, 0.016)
  at([0, 1.556, 0.102], [0, 0, pi / 4], () => {
    box(brass, origin, 0.29, 0.29, 0.015)
    sign('fortune', [0, 0, 0.009], 0.269, 0.269, 0.27)
  })
  for (const s of sides) {
    const x = s * 0.334
    rod(enamel, [x, 0.922, 0.149], [x, 1.958, 0.149], 0.027, 0.027, 15)
    for (const y of [0.942, 0.966, 1.873, 1.897, 1.93])
      rod(brass, [x, y, 0.149], [x, y + 0.012, 0.149], 0.033, 0.033, 13)
    sign(s === 1 ? 'lucky0' : 'lucky1', [s * 0.273, 1.466, 0.087], 0.087, 0.728, 0.17)
    // Two votive lamps, each with its own scalloped brass base.
    at([s * 0.265, 0.922, 0.133], 0, () => {
      turn(
        brass,
        [
          [0, 0],
          [0.052, 0],
          [0.058, 0.007],
          [0.048, 0.021],
          [0.03, 0.031],
          [0.022, 0.059],
          [0.023, 0.171],
          [0.056, 0.187],
          [0.057, 0.198],
          [0, 0.198],
        ],
        18,
      )
      oval(lit(0xff2409, 4.8), [0, 0.262, 0], 0.091, 0.133, 0.091, 15)
      oval(lit(0xffba50, 7.8), [0, 0.258, 0.044], 0.012, 0.046, 0.012, 8)
      hoop(cinnabar, 0.214, 0.045, 0.004)
      hoop(brass, 0.249, 0.05, 0.0032)
      hoop(brass, 0.302, 0.041, 0.0032)
      rod(brass, [0, 0.319, 0], [0, 0.338, 0], 0.036, 0.021, 15)
    })
    // Paired oranges and three offerings of tea below the incense burner.
    at([0.151 * s, 0.921, 0.139], 0, () => {
      turn(
        bone,
        [
          [0, 0],
          [0.037, 0],
          [0.06, 0.014],
          [0.062, 0.021],
          [0.053, 0.02],
          [0, 0.011],
        ],
        16,
      )
      oval(plain(s > 0 ? 0xdd6212 : 0xe9931b, 0.62), [0, 0.061, 0], 0.106, 0.098, 0.102, 14)
      rod(plain(0x35521a), [0, 0.109, 0], [s * 0.011, 0.118, 0], 0.004)
      at([0.028 * s, 0.112, 0], [0.29, 0.15, s * 0.28], () =>
        oval(plain(0x466524), origin, 0.068, 0.007, 0.027, 8),
      )
    })
  }
  for (let j = -1; j <= 1; j++)
    at([j * 0.069, 0.921, 0.253], 0, () => {
      turn(
        bone,
        [
          [0, 0],
          [0.017, 0],
          [0.026, 0.036],
          [0.025, 0.042],
          [0.022, 0.037],
          [0.014, 0.007],
          [0, 0.007],
        ],
        16,
      )
      rod(teaGold, [0, 0.023, 0], [0, 0.029, 0], 0.018, 0.02, 13)
      turn(
        enamel,
        [
          [0.0245, 0.028],
          [0.026, 0.032],
        ],
        16,
      )
    })
  at([0, 0.921, 0.149], 0, () => {
    turn(
      brass,
      [
        [0.036, 0],
        [0.048, 0.011],
        [0.046, 0.029],
        [0.067, 0.046],
        [0.08, 0.074],
        [0.075, 0.105],
        [0.081, 0.115],
        [0.079, 0.122],
        [0.07, 0.122],
        [0.069, 0.104],
      ],
      28,
    )
    rod(plain(0x8b7865), [0, 0.056, 0], [0, 0.107, 0], 0.067, 0.069, 24)
    for (const s of sides) loop(brass, [s * 0.082, 0.086, 0], 0.022, 0.0048)
    for (let i = 0; i < 7; i++) {
      const x = (i - 3) * 0.011,
        z = 0.023 * sin(i * 2.81)
      const y = i === 3 ? 0.474 : 0.345 + 0.102 * abs(sin(i * 5.54))
      rod(enamel, [x, 0.093, z], [x * 1.51, 0.187, z], 0.0023)
      rod(lip, [x * 1.51, 0.187, z], [x * 2.04, y, z * 1.34], 0.0022, 0.002, 6)
      oval(lit(0xff4d15, 5), [x * 2.04, y, z * 1.34], 0.005, 0.009, 0.005, 6)
    }
  })
  for (const [y, w, d] of [
    [1.937, 0.732, 0.212],
    [1.978, 0.777, 0.258],
    [2.036, 0.801, 0.281],
  ]) {
    box(vermilion, [0, y, d * 0.5], w, 0.044, d)
    box(brass, [0, y, d + 0.002], w, 0.006, 0.006)
  }
  for (let j = -9; j <= 9; j++) box(cinnabar, [0.038 * j, 1.936, 0.214], 0.017, 0.047, 0.011)
  sign('temple', [0, 1.978, 0.267], 0.341, 0.082, 0.18)
  light([0, 1.259, 0.272], 0xff3410, 0.477, [0.549, 0.189, 0.155], 2.008)
}
const teaGold = plain(0x9e5118, 0.83)

export function parlour() {
  // Keep collision envelopes independent of the curved and rotating detail.
  // The narrowest link is the space from the cloth edge to the altar apron.
  at([-0.15, 0, -2.04], 0, supper)
  // Three strips approximate a circle without pinching off the path
  // around the rocker when the door swings in.
  for (const [w, d] of [
    [0.47, 1.11],
    [0.901, 0.901],
    [1.11, 0.47],
  ])
    solid([-0.15, 0, -2.04], w, d)
  for (const [x, z, a, m] of [
    [-0.144, -1.545, 0.14, enamel],
    [-0.757, -2.181, -0.098, plain(0x46756f, 0.63)],
    [0.448, -2.217, 0.236, enamel],
  ] as const) {
    at([x, 0, z], a, () => stool(m))
    solid([x, 0, z], 0.367, 0.367)
  }
  at([-2.368, 0, -2.281], half, settee)
  solid([-2.37, 0, -2.281], 0.693, 1.692)
  at([-1.575, 0, -0.686], 2.17, () => moving('rocker', rocker))
  solid([-1.575, 0, -0.686], 1.041, 1.003)
  at([2.01, 0, -1.912], -half, tvStand)
  solid([2.01, 0, -1.912], 0.578, 1.642)
  at([1.285, 0, -0.212], pi, shoeRack)
  solid([1.285, 0, -0.212], 1, 0.37)
  at([0.694, 0, -0.73], 0.255, slippers)
  at([0.02, 0, -3.444], 0, altar)
  solid([0.02, 0, -3.291], 0.776, 0.305)
}
