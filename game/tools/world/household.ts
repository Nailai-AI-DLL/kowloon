// Domestic objects for the upper corridor. Floor at y=0, wall at z=0.
// Cloth, pressed metal and moulded rubber use shaped surfaces in the same
// vertex-lit batches as the street. No prop needs a separate texture or pass.
import { BufferGeometry, Float32BufferAttribute, LatheGeometry, Vector2 } from 'three'
import {
  at,
  box,
  loop,
  mat,
  mesh,
  moving,
  oval,
  pi,
  plain,
  ribbon,
  rod,
  sides,
  wire,
  type Finish,
  type XYZ,
} from './geometry'
import { black, brass, grey, iron, pine, rim, steel } from './fixtures'

const { cos, sin, abs, sqrt } = Math
const cream = plain(0xeadcb9, 0.43)
const red = plain(0xc82918, 0.48)
const chipped = mat('flake', 0xff492d, 0.29, 0.34)
const chrome = mat('metal', 0xebeae0, 0.46, 0.82)
const rubber = plain(0x23201e, 0.14)
const half = pi / 2
const origin: XYZ = [0, 0, 0]
const tau = 2 * pi

function lathe(m: Finish, points: [number, number][], count = 24, depth = 1) {
  const g = new LatheGeometry(
    points.map(([r, y]) => new Vector2(r, y)),
    count,
  )
  if (depth !== 1) g.scale(1, 1, depth)
  mesh(m, g, origin, undefined, [tau * Math.max(...points.map(([r]) => r)), 0.44])
}

// An offset second skin plus edge faces give a real hem even when seen
// edge-on, including the front and back views through the laundry.
type Patch = (u: number, t: number) => XYZ
export function skin(m: Finish, w: number, h: number, point: Patch, thickness = 0.0014) {
  const g = new BufferGeometry()
  const pos: number[] = [],
    uv: number[] = [],
    index: number[] = []
  const stride = w + 1
  for (let j = 0; j <= h; j++)
    for (let i = 0; i <= w; i++) {
      pos.push(...point(i / w, j / h))
      uv.push(i / w, 1 - j / h)
      if (i < w && j < h) {
        const a = j * stride + i,
          b = a + 1,
          c = a + stride
        index.push(a, c, b, b, c, c + 1)
      }
    }
  const finish = () => {
    g.setAttribute('position', new Float32BufferAttribute(pos, 3))
    g.setAttribute('uv', new Float32BufferAttribute(uv, 2))
    g.setIndex(index)
  }
  finish()
  g.computeVertexNormals()
  if (thickness > 0) {
    const n = Array.from(g.getAttribute('normal').array)
    const length = n.length / 3
    for (let k = 0; k < n.length; k++) pos.push(pos[k] - thickness * n[k])
    uv.push(...uv)
    const end = index.length
    for (let i = 0; i < end; i += 3)
      index.push(index[i] + length, index[i + 2] + length, index[i + 1] + length)
    const edge = (a: number, b: number) => index.push(b, a, a + length, b, a + length, b + length)
    for (let j = 0; j < h; j++) {
      edge(j * stride, (j + 1) * stride)
      edge((j + 1) * stride + w, j * stride + w)
    }
    for (let i = 0; i < w; i++) {
      edge(i + 1, i)
      edge(h * stride + i, h * stride + i + 1)
    }
    finish()
    g.setAttribute('normal', new Float32BufferAttribute([...n, ...n.map(v => -v)], 3))
  }
  mesh(m, g, origin, undefined, [0.47, 0.56])
}

function tyre(r: number) {
  const rubberR = 0.017
  loop(rubber, origin, r - rubberR, rubberR, 36)
  loop(cream, origin, r - 0.035, 0.006, 32)
  loop(chrome, origin, r - 0.041, 0.004, 30)
  for (const s of sides) {
    loop(plain(0x504539), [0, 0, s * 0.015], r - 0.02, 0.0019, 28)
    rod(red, [0, 0, 0], [0, 0, 0.024 * s], 0.029, 0.023, 14)
    rod(chrome, [0, 0, 0.023 * s], [0, 0, 0.032 * s], 0.016, 0.013, 12)
    rod(brass, [0, 0, 0.03 * s], [0, 0, 0.036 * s], 0.01, 0.009, 6)
  }
  for (let i = 0; i < 14; i++) {
    const a = (tau * i) / 14
    const s = i % 2 ? -1 : 1
    rod(
      rim,
      [0.02 * cos(a + s * 0.46), 0.02 * sin(a + s * 0.46), 0.018 * s],
      [(r - 0.04) * cos(a), (r - 0.04) * sin(a), 0],
      0.0019,
      0.0018,
      5,
      false,
    )
  }
}

export function tricycle() {
  // The heavy front wheel drives directly from the cranks. The tiny rear
  // wheels and pressed footboard are rigid on a separate axle.
  at([0, 0, 0.24], -0.105, () => {
    const back = -0.222
    rod(steel, [back, 0.094, -0.159], [back, 0.094, 0.159], 0.012)
    for (const s of sides) {
      at([back, 0.094, s * 0.161], 0, () => tyre(0.094))
      rod(chipped, [back, 0.094, s * 0.115], [-0.096, 0.231, s * 0.024], 0.0135)
      rod(red, [back, 0.093, s * 0.115], [back, 0.139, s * 0.105], 0.015)
      box(cream, [back - 0.056, 0.125, 0.087 * s], 0.009, 0.019, 0.042)
    }
    box(chipped, [back, 0.133, 0], 0.117, 0.022, 0.25)
    for (let i = -2; i <= 2; i++) box(rubber, [back + i * 0.019, 0.146, 0], 0.008, 0.005, 0.214)
    // Continuous low step-through frame and a dipped, two-tone saddle.
    wire(
      red,
      [
        [back, 0.119, 0],
        [-0.106, 0.186, 0],
        [0.037, 0.19, 0],
        [0.115, 0.26, 0],
        [0.179, 0.337, 0],
      ],
      0.023,
      18,
      10,
    )
    rod(chrome, [-0.113, 0.251, 0], [-0.116, 0.265, 0], 0.023, 0.023, 14)
    rod(chipped, [-0.102, 0.184, 0], [-0.119, 0.273, 0], 0.022)
    rod(chrome, [-0.112, 0.224, 0], [-0.131, 0.31, 0], 0.015)
    rod(iron, [-0.125, 0.255, -0.028], [-0.125, 0.255, 0.028], 0.009, 0.009, 6)
    const saddle: Patch = (u, t) => {
      const x = 1 - 2 * u,
        a = t * 2 - 1
      return [
        -0.123 + 0.091 * a * (1 - 0.27 * x * x),
        0.319 + 0.023 * x * x + 0.058 * Math.max(-a, 0) ** 3 + 0.009 * a * a,
        0.077 * x * (1 - 0.47 * t * t),
      ]
    }
    skin(cream, 12, 12, saddle, 0.018)
    for (const s of sides)
      wire(
        red,
        Array.from({ length: 9 }, (_, i) => saddle(s > 0 ? 1 : 0, i / 8)),
        0.004,
        12,
      )
    rod(red, [0.196, 0.285, 0], [0.153, 0.432, 0], 0.027, 0.026, 16)
    // Fork, guard and pedals turn as a unit about the head tube.
    at([0.176, 0, 0], -0.19, () => {
      at([0.061, 0.139, 0], 0, () => tyre(0.139))
      skin(
        chipped,
        6,
        19,
        (u, t) => {
          const a = 2.64 - t * 2.36,
            r = 0.151 + sin(u * pi) * 0.008
          return [0.061 + r * cos(a), 0.139 + r * sin(a), 0.062 * (u - 0.5)]
        },
        0.003,
      )
      for (const s of sides) {
        wire(
          red,
          [
            [0.061, 0.139, 0.04 * s],
            [0.03, 0.243, 0.04 * s],
            [0.016, 0.299, 0.036 * s],
            [0.01, 0.321, 0],
          ],
          0.012,
          12,
          9,
        )
        rod(rim, [0.061, 0.139, 0], [0.061, 0.139, 0.064 * s], 0.008)
        rod(chrome, [0.061, 0.139, 0.062 * s], [0.061 - 0.055 * s, 0.139 + 0.036 * s, 0.062 * s], 0.008)
        at([0.061 - 0.055 * s, 0.139 + 0.036 * s, 0.094 * s], [0, 0, -0.21 * s], () => {
          rod(chrome, [0, 0, -0.037], [0, 0, 0.037], 0.006)
          box(black, origin, 0.051, 0.021, 0.052)
          for (const j of sides) box(plain(0xf8a931), [j * 0.026, 0, 0], 0.004, 0.009, 0.035)
        })
      }
      rod(chrome, [-0.018, 0.397, 0], [-0.043, 0.501, 0], 0.014, 0.012)
      rod(iron, [-0.028, 0.422, 0], [-0.032, 0.438, 0], 0.031, 0.03, 10)
      wire(
        chrome,
        [
          [-0.098, 0.536, -0.178],
          [-0.067, 0.53, -0.082],
          [-0.043, 0.495, 0],
          [-0.067, 0.53, 0.082],
          [-0.098, 0.536, 0.178],
        ],
        0.012,
        22,
        10,
      )
      for (const s of sides) {
        rod(cream, [-0.07, 0.531, 0.095 * s], [-0.103, 0.537, 0.185 * s], 0.018, 0.019)
        for (let i = 0; i < 5; i++) {
          const a = i * 0.017
          rod(
            red,
            [-0.07 - a * 0.36, 0.531 + a * 0.07, (0.095 + a) * s],
            [-0.072 - a * 0.36, 0.531 + a * 0.07, (0.1 + a) * s],
            0.02,
          )
        }
      }
      rod(iron, [-0.057, 0.52, 0.071], [-0.057, 0.549, 0.071], 0.008)
      oval(brass, [-0.057, 0.554, 0.071], 0.053, 0.034, 0.053)
      oval(iron, [-0.057, 0.571, 0.071], 0.01)
    })
  })
}

// Flexed sole, toe spring, rolled edge and double moulded strap.
export function slippers() {
  for (const s of sides)
    at([s * 0.066, 0, s > 0 ? 0.168 : 0.137], s > 0 ? -0.37 : 0.104, () => {
      const sole: Patch = (u, t) => {
        const x = 2 * u - 1,
          end = 2 * t - 1
        const width =
          (0.036 - 0.007 * end + 0.0045 * cos(tau * (t - 0.193) * 1.56)) *
          sqrt(0.003 + Math.max(0, 1 - end ** 6))
        const toe = Math.max(0, 1 - 4 * t)
        return [
          x * width - 0.0028 * s * sin(tau * t),
          0.021 + 0.01 * toe * toe + (0.001 * width * x * x) / 0.04,
          0.105 * end,
        ]
      }
      const base = plain(0xe58939, 0.28)
      skin(base, 8, 24, (u, t) => sole(u, 0.5 - 0.5 * cos(pi * t)), 0.019)
      const arch: Patch = (u, t) => {
        const a = pi * u
        const z = -0.057 + t * 0.069
        const left = sole(0, 0.5 + z / 0.21)[0],
          right = sole(1, 0.5 + z / 0.21)[0]
        const blend = 0.5 - 0.5 * cos(a)
        return [
          (left - 0.0015) * (1 - blend) + (right + 0.0015) * blend,
          0.012 + sin(a) * (0.036 + 0.014 * t),
          z + 0.006 * sin(a),
        ]
      }
      skin(plain(0x148880, 0.57), 14, 4, arch, 0.004)
      for (const t of [0, 0.174, 0.923])
        wire(
          cream,
          Array.from({ length: 11 }, (_, i) => arch(i / 10, t)),
          0.0021,
          14,
          5,
        )
      for (let j = 1; j <= 5; j++) {
        const t = 0.538 + j * 0.059
        wire(plain(0xb8551b), [sole(0.11, t), sole(0.5, t), sole(0.89, t)], 0.0014, 4, 4)
      }
    })
}

const mint = plain(0x9ab9a4, 0.58)
const jade = mat('metal', 0x67a297, 0.5, 0.6)
function rotor() {
  const green = { ...plain(0x31857e, 0.62), shadow: false }
  for (let i = 0; i < 3; i++)
    at(origin, [0, 0, (tau * i) / 3 + 0.7], () => {
      // Swept, dished blades with positive pitch at the root and a rolled tip.
      const blade: Patch = (u, t) => {
        const edge = u * 2 - 1
        const r = 0.021 + t * (0.14 - 0.021 * edge ** 4)
        const a = 0.58 * t * t + edge * (0.26 + 0.22 * sin(pi * t))
        const z = 0.021 * edge * (1 - 0.43 * t) - 0.006 * edge * edge + 0.005 * t * t
        return [r * cos(a), r * sin(a), z]
      }
      skin(green, 10, 10, blade, 0.003)
    })
  rod(mint, [0, 0, -0.021], [0, 0, 0.026], 0.037, 0.033, 24)
  oval(mint, [0, 0, 0.023], 0.067, 0.018, 0.067, 16)
  rod(grey, [0, 0, 0.031], [0, 0, 0.035], 0.012, 0.01, 6)
}
function guard() {
  // Split wire cage, four clips and knurled metal badge.
  const radius = 0.186
  loop(chrome, origin, radius, 0.0032, 44)
  for (const s of sides) {
    const count = s > 0 ? 36 : 18
    for (let i = 0; i < count; i++)
      at(origin, [0, 0, (tau * i) / count], () => {
        const x = s === 1 ? 0.038 : 0.062
        wire(
          grey,
          [
            [x, 0, s * 0.056],
            [0.102, -0.003, s * 0.048],
            [0.158, -0.002, s * 0.034],
            [0.181, 0, s * 0.018],
            [radius, 0, 0],
          ],
          0.00156,
          8,
          5,
        )
      })
    loop(rim, [0, 0, s * 0.045], 0.117, 0.002, 36)
    loop(rim, [0, 0, s * 0.014], radius - 0.003, 0.0023, 42)
  }
  for (let i = 0; i < 4; i++)
    at(origin, [0, 0, (pi * i) / 2 + 0.56], () => {
      box(mint, [radius + 0.001, 0, 0], 0.008, 0.027, 0.041)
      rod(iron, [radius, 0, 0], [radius + 0.007, 0, 0], 0.005, 0.004, 6)
    })
  rod(chrome, [0, 0, 0.051], [0, 0, 0.058], 0.046, 0.045, 28)
  rod(jade, [0, 0, 0.058], [0, 0, 0.061], 0.04, 0.039, 24)
  loop(brass, [0, 0, 0.062], 0.034, 0.0018, 26)
  for (let j = 0; j < 5; j++)
    at([0, 0, 0.062], [0, 0, (tau * j) / 5], () => {
      oval(cream, [0.016, 0, 0], 0.021, 0.013, 0.004, 7)
    })
  oval(brass, [0, 0, 0.062], 0.016, 0.016, 0.006, 8)
}

export function fan() {
  // Slightly splayed legs and worn-through rails on a wooden stool.
  at([0, 0, 0.209], -0.059, () => {
    for (const s of sides) {
      for (const f of sides) {
        ribbon(pine, [s * 0.149, 0.014, f * 0.15], [s * 0.115, 0.43, f * 0.116], 0.036, 0.036)
        rod(iron, [s * 0.15, 0.02, f * 0.15], [s * 0.15, 0.001, f * 0.15], 0.024, 0.023, 8)
      }
      box(pine, [s * 0.139, 0.135, 0], 0.02, 0.024, 0.277)
      box(pine, [0, 0.171, s * 0.137], 0.266, 0.026, 0.022)
      box(pine, [0, 0.398, s * 0.114], 0.24, 0.044, 0.021)
      box(pine, [s * 0.114, 0.398, 0], 0.024, 0.044, 0.24)
      for (const x of sides) rod(iron, [x * 0.118, 0.394, s * 0.115], [x * 0.118, 0.394, s * 0.137], 0.005)
    }
    for (let i = -1; i <= 1; i++)
      box(mat('wood', i ? 0xcda077 : 0xd7b68f, 0.68), [i * 0.113, 0.434, 0], 0.111, 0.03, 0.334)
    for (const j of sides)
      for (const i of sides) rod(rim, [i * 0.121, 0.445, j * 0.118], [i * 0.121, 0.45, j * 0.118], 0.005)
    // Rounded Bakelite base with a bank of four push switches.
    at([0, 0.449, 0], 0, () => {
      lathe(
        black,
        [
          [0.132, 0.001],
          [0.14, 0.007],
          [0.14, 0.013],
          [0.138, 0.015],
        ],
        28,
        1.09,
      )
      lathe(
        mint,
        [
          [0.14, 0.012],
          [0.142, 0.021],
          [0.135, 0.033],
          [0.118, 0.045],
          [0.065, 0.052],
          [0.001, 0.053],
        ],
        28,
        1.09,
      )
      box(jade, [0, 0.046, 0.095], 0.133, 0.02, 0.045)
      for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * 0.029
        box(i ? cream : red, [x, i === 2 ? 0.056 : 0.062, 0.096], 0.024, 0.018, 0.029)
        if (i)
          for (let j = 0; j < i; j++)
            box(
              grey,
              [x + (j - (i - 1) * 0.5) * 0.005, i === 2 ? 0.0653 : 0.0713, 0.096],
              0.002,
              0.001,
              0.009,
            )
      }
      at([0, 0.042, -0.049], 0, () => {
        lathe(
          jade,
          [
            [0.063, 0],
            [0.063, 0.02],
            [0.044, 0.062],
            [0.031, 0.091],
            [0.021, 0.232],
            [0.023, 0.26],
            [0.037, 0.279],
            [0.037, 0.321],
            [0.014, 0.343],
            [0.001, 0.347],
          ],
          18,
        )
        rod(iron, [-0.042, 0.3, 0], [0.05, 0.3, 0], 0.013, 0.013, 10)
        rod(black, [0.042, 0.3, 0], [0.053, 0.3, 0], 0.022, 0.021, 10)
        rod(chrome, [0, 0.084, 0], [0, 0.098, 0], 0.035, 0.034)
      })
    })
  })
  // Power lead runs behind the stool, then disappears into the skirting.
  wire(
    rubber,
    [
      [0.037, 0.471, 0.086],
      [0.088, 0.475, 0.026],
      [0.173, 0.389, 0.025],
      [0.188, 0.098, 0.08],
      [0.169, 0.014, 0.14],
      [0.116, 0.009, 0.203],
      [0.026, 0.009, 0.157],
      [0.116, 0.009, 0.072],
      [0.197, 0.029, 0.035],
      [0.216, 0.118, 0.016],
    ],
    0.004,
    32,
  )
  box(plain(0x544c3d), [0.207, 0.131, 0.018], 0.045, 0.042, 0.015)
  box(cream, [0.207, 0.131, 0.033], 0.036, 0.031, 0.017)
  wire(
    rubber,
    [
      [0.216, 0.118, 0.016],
      [0.216, 0.109, 0.033],
      [0.207, 0.12, 0.039],
    ],
    0.004,
    6,
    6,
  )
  at([0, 0.86, 0.24], 0, () => {
    at(origin, [half, 0, 0], () => {
      lathe(
        mint,
        [
          [0.001, -0.205],
          [0.042, -0.201],
          [0.063, -0.189],
          [0.07, -0.164],
          [0.071, -0.085],
          [0.071, -0.062],
          [0.068, -0.047],
          [0.028, -0.036],
          [0.001, -0.036],
        ],
        24,
      )
    })
    for (let k = 0; k < 10; k++)
      at(origin, [0, 0, (k * tau) / 10], () => {
        box(jade, [0.069, 0, -0.123], 0.007, 0.01, 0.091)
      })
    rod(iron, [0, 0, -0.079], [0, 0, -0.006], 0.014)
    rod(mint, [0, 0.055, -0.145], [0, 0.083, -0.145], 0.008)
    oval(cream, [0, 0.086, -0.145], 0.024, 0.014, 0.024)
    guard()
    moving('homeFan', rotor)
  })
}

const linen = mat('porcelain', 0xebe8de, 0.287, 0.057)
const binding = plain(0xb13d2f, 0.08)
const blue = plain(0x285468, 0.15)

function hanger() {
  wire(
    rim,
    [
      [0.026, -0.031, 0],
      [0.031, 0.004, 0],
      [0.022, 0.021, 0],
      [0, 0.023, 0],
      [-0.022, 0.01, 0],
      [-0.018, -0.024, 0],
      [0.003, -0.046, 0],
      [0, -0.093, 0],
    ],
    0.0026,
    24,
    6,
  )
  wire(
    grey,
    [
      [0, -0.083, 0],
      [-0.12, -0.137, 0],
      [-0.18, -0.175, 0],
      [-0.184, -0.194, 0],
      [-0.159, -0.209, 0],
      [0, -0.201, 0],
      [0.164, -0.207, 0],
      [0.183, -0.192, 0],
      [0.181, -0.169, 0],
      [0.125, -0.139, 0],
      [0, -0.09, 0],
    ],
    0.0031,
    32,
    6,
  )
  for (let i = 0; i < 4; i++)
    rod(grey, [0, -0.069 - 0.006 * i, 0], [0, -0.073 - 0.006 * i, 0], 0.005, 0.005, 9)
}

// The two panels meet at the shoulders and side seams. Let the upper
// side seam open out into a tube so the cuff stays hollow from below.
function shirt() {
  const panel = (u: number, t: number, face: number): XYZ => {
    const q = 2 * u - 1
    const width = 0.203 - 0.012 * sin(pi * t) - 0.022 * t + 0.018 * t * t
    const x = q * width + 0.011 * sin(6 * t) + 0.008 * t
    const collar = Math.max(0, 1 - (q / 0.38) ** 2) ** 0.64
    const seam = 0.074 * abs(q) ** 1.48
    const gathered = sin(q * 8 + t * 3 + 0.7) + 0.38 * sin(16 * q - 1.74 * t)
    const gatheredY = Math.min(1, t * 8) * (0.55 + abs(q) * 0.45)
    const y =
      -0.078 -
      (seam + collar * (face > 0 ? 0.086 : 0.031)) * (1 - t) ** 3 -
      0.605 * t +
      0.008 * t * (sin(q * 12) + sin(q * 3 + 1.6 * t)) +
      0.009 * q
    // Wrinkles move from shallow bias folds at the neckline to longer,
    // heavier flutes at the hem of the damp cotton.
    const seamDepth = 0.001 + 0.036 * sin(pi * Math.min(1, t / 0.28)) ** 1.5
    const thickness = 0.021 + 0.017 * collar * (1 - t) ** 4 + 0.007 * sin(7 * x + 9 * t)
    const depth = thickness + (seamDepth - thickness) * abs(q) ** 6
    const fold =
      0.015 * gathered * gatheredY +
      0.007 * sin(18 * q - 5 * t) * t +
      0.005 * sin(26 * t + 7 * q) * Math.exp(-t * 4)
    const z = 0.014 * sin(t * 5) + fold + depth * face
    return [x, y, z]
  }
  const top = (a: number, b: number) =>
    skin(linen, 10, 3, (u, t) => {
      const q = a + (b - a) * u
      const [x, y, z] = panel(q, 0, 1),
        [, y2, z2] = panel(q, 0, -1)
      return [x, y * (1 - t) + y2 * t + 0.006 * sin(pi * t), z * (1 - t) + z2 * t]
    })
  top(0, 0.31)
  top(0.69, 1)
  for (const face of sides) {
    const side: Patch = (u, t) => panel(face > 0 ? u : 1 - u, t, face)
    skin(linen, 32, 17, side)
    // Worn red binding, a second stripe and rolled hem.
    for (const [a, b, color] of [
      [0, 0.019, binding],
      [0.022, 0.03, blue],
    ] as const)
      skin(color, 18, 2, (u, t) => {
        const [x, y, z] = side(0.31 + u * 0.38, a + (b - a) * t)
        return [x, y + 0.002, z + face * 0.0026]
      })
    wire(
      linen,
      Array.from({ length: 29 }, (_, i) => side(i / 28, 0.985)),
      0.0025,
      30,
      4,
    )
    for (const hand of sides) {
      const sleeve: Patch = (s, t) => {
        const u = hand === face ? s : 1 - s
        const [x, y, z] = panel(hand > 0 ? 1 : 0, 0.28 * t, face)
        const endX = hand * (0.338 - 0.076 * t)
        const endY = -0.245 - 0.115 * t + 0.01 * hand - 0.011 * t * t
        const endZ = 0.024 * hand + 0.036 * sin(pi * t) * face + 0.007 * sin(9 * t) * t
        return [
          x * (1 - u) + endX * u,
          y * (1 - u) + endY * u + 0.013 * sin(pi * u),
          z * (1 - u) + endZ * u + 0.012 * sin(pi * u) * sin(6 * t + u),
        ]
      }
      skin(linen, 9, 8, sleeve)
      for (const [u, color] of [
        [0.975, binding],
        [0.903, blue],
      ] as const)
        wire(
          color,
          Array.from({ length: 9 }, (_, i) => sleeve(hand === face ? u : 1 - u, i / 8)),
          0.003,
          10,
          5,
        )
    }
  }
  // Faded breast pocket follows the underlying fabric.
  const pocket: Patch = (u, t) => {
    const [x, y, z] = panel(0.609 + 0.222 * u, 0.244 + 0.16 * t - 0.019 * t * abs(u * 2 - 1), 1)
    return [x, y, z + 0.004 + 0.002 * sin(u * pi)]
  }
  skin(mat('porcelain', 0xcccfc5, 0.4, 0.055), 9, 6, pocket)
  wire(
    blue,
    Array.from({ length: 11 }, (_, i) => pocket(i / 10, 0.074)),
    0.0023,
    11,
    5,
  )
  const [x, y, z] = pocket(0.25, 0.11)
  box(binding, [x, y, z + 0.002], 0.014, 0.012, 0.002)
}

function peg(x: number, y: number, color: Finish) {
  at([x, y, 0], [0.04, -0.23, 0.09], () => {
    for (const s of sides) {
      ribbon(color, [0, 0.038, s * 0.012], [0, 0.001, s * 0.005], 0.017, 0.009)
      ribbon(color, [0, 0.003, s * 0.005], [0, -0.03, s * 0.028], 0.017, 0.009)
      box(color, [0, -0.034, s * 0.024], 0.017, 0.017, 0.011)
    }
    rod(iron, [-0.012, 0, 0], [0.012, 0, 0], 0.007)
  })
}
function towel(warm = false) {
  const fill = warm ? plain(0x912b2c, 0.12) : blue,
    width = warm ? 0.386 : 0.443
  // Roll the cloth over the bamboo and drop the two tails to different lengths.
  const bar: Patch = (u, t) => [(u - 0.5) * width, 0.02 * sin(pi * t), 0.02 * cos(pi * t)]
  skin(fill, 22, 5, bar)
  for (const face of sides) {
    const shape: Patch = (u, t) => {
      const x = (u - 0.5) * face
      const fold = sin(26 * x + 1.89 * t) + 0.45 * cos(56 * x - 3 * t) + 0.173 * sin(56 * x + 10 * t)
      const edge = (0.013 * cos(9 * x) + 0.013 * cos(15 * x)) * t
      return [
        width * x * (1 - 0.096 * t) + 0.018 * t * sin(t * 6 + x),
        -t * (face > 0 ? 0.741 : 0.623) * (warm ? 0.713 : 1) + edge + 0.025 * x * t,
        face * (0.02 + 0.009 * sin(pi * t)) + 0.017 * Math.min(1, t * 5) * fold + 0.022 * t * t,
      ]
    }
    skin(fill, warm ? 20 : 26, warm ? 10 : 14, shape)
    for (const [start, end, color] of [
      [0.045, 0.052, linen],
      [0.068, 0.081, cream],
      [0.128, 0.134, linen],
      [0.852, 0.865, linen],
      [0.886, 0.922, cream],
      [0.936, 0.946, linen],
      [0.984, 1, binding],
    ] as const) {
      if (warm && (start < 0.088 || start > 0.88)) continue
      skin(
        color,
        warm ? 20 : 26,
        1,
        (u, t) => {
          const [x, y, z] = shape(u, start + (end - start) * t)
          return [x, y, z + 0.0038 * face]
        },
        0,
      )
    }
    if (warm) continue
    for (let j = 0; j < 31; j++) {
      const [x, y, z] = shape((j + 0.5) / 31, 1)
      rod(
        cream,
        [x, y, z],
        [x + 0.003 * cos(j), y - 0.022 - 0.007 * sin(j * 3), z + 0.003 * sin(j)],
        0.0024,
        0.0014,
        4,
        false,
      )
    }
  }
}
// Second line by the far rooms. Trousers are suspended from two pegs,
// with the weight of each damp leg hanging from its side of the waist.
function trousers() {
  const indigo = mat('porcelain', 0x394956, 0.28, 0.08)
  const thread = plain(0x6c705e, 0.12)
  for (const leg of sides) {
    const side = (u: number, t: number, s: number): XYZ => {
      const free = Math.max(0, (t - 0.268) / 0.732)
      const stride = free * 0.043 + sin(7 * t) * 0.014 * free
      const width = 0.175 + 0.014 * sin(t * pi * 2) - 0.027 * free
      const waist = 0.023 * sin(u * pi * 0.83 + 0.31) * Math.exp(-6 * t)
      const x = (stride + u * width + 0.011 * free * free) * leg
      const y = -0.916 * t - waist - 0.011 * leg * t + 0.012 * sin(10 * u + 4 * t) * t
      const crease =
        0.012 * sin(12 * u - 4 * t + 0.7 * leg * Math.min(1, u * 8)) +
        0.006 * sin(24 * u + 7 * t) +
        0.006 * sin(33 * t + 5 * u)
      const edge = Math.min(1, t * 18) * 0.012
      const hem = 0.006 + 0.025 * sin(pi * u) + edge * sin(2 * pi * u)
      const z = 0.024 * sin(6 * t + leg * free) + crease * Math.min(1, t * 12) + s * hem
      return [x, y, z]
    }
    for (const face of sides) {
      const patch: Patch = (u, t) => side(face === leg ? u : 1 - u, t, face)
      skin(indigo, 11, 15, patch, 0.0013)
      wire(
        thread,
        Array.from({ length: 12 }, (_, i) => patch(i / 11, 0.969)),
        0.0017,
        12,
        4,
      )
      wire(
        thread,
        Array.from({ length: 12 }, (_, i) => patch(i / 11, 0.043)),
        0.0016,
        12,
        4,
      )
    }
    const line: XYZ[] = []
    for (let i = 0; i <= 15; i++) line.push(side(1, i / 15, 0))
    wire(indigo, line, 0.006, 18, 5)
    for (const u of [0.29, 0.8]) {
      const [x, y, z] = side(u, 0.028, 1)
      box(indigo, [x, y, z + 0.001], 0.016, 0.051, 0.008)
    }
  }
  rod(brass, [0, -0.038, 0.018], [0, -0.038, 0.033], 0.008)
  wire(
    indigo,
    [
      [0, -0.019, 0.024],
      [-0.006, -0.048, 0.029],
      [-0.013, -0.101, 0.039],
      [-0.018, -0.149, 0.052],
      [0, -0.172, 0.047],
    ],
    0.008,
    11,
  )
}

export function laundry(alternate = false) {
  const railY = 2.39,
    railZ = 0.227
  for (const s of sides) {
    const x = 0.664 * s
    rod(steel, [x, railY, 0.024], [x, railY, railZ + 0.03], 0.012)
    box(iron, [x, railY - 0.071, 0.034], 0.054, 0.204, 0.025)
    ribbon(iron, [x, railY - 0.139, 0.046], [x, railY, railZ - 0.026], 0.016, 0.017)
    for (const y of [0.012, -0.151]) rod(brass, [x, railY + y, 0.035], [x, railY + y, 0.054], 0.006, 0.006, 6)
  }
  rod(pine, [-0.71, railY, railZ], [0.71, railY, railZ], 0.0175, 0.017, 16)
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.282 + 0.067
    rod(mat('wood', 0xa68154, 0.26), [x, railY, railZ], [x + 0.007, railY, railZ], 0.0187)
  }
  if (alternate) {
    at([-0.246, railY, railZ], 0, () => {
      moving('laundry', () => towel(true))
      peg(-0.141, 0.038, cream)
      peg(0.139, 0.038, cream)
    })
    at([0.289, railY, railZ], 0, () => {
      moving('laundry', trousers)
      peg(-0.152, 0.013, red)
      peg(0.154, 0.013, blue)
    })
    return
  }
  at([-0.27, railY, railZ], -0.205, () => {
    hanger()
    moving('laundry', shirt)
  })
  at([0.361, railY, railZ], 0, () => {
    moving('laundry', towel)
    peg(-0.163, 0.038, red)
    peg(0.142, 0.038, cream)
  })
}

// Thin rolled enamel lips and kettle bands are turned in the local XZ plane.
function band(m: Finish, y: number, r: number, thickness: number, n = 28) {
  at([0, y, 0], [half, 0, 0], () => loop(m, origin, r, thickness, n))
}
function kettle() {
  const alloy = mat('metal', 0xfff9ed, 0.46, 0.79)
  lathe(
    iron,
    [
      [0.001, 0.002],
      [0.092, 0.002],
      [0.119, 0.014],
      [0.122, 0.032],
    ],
    32,
  )
  lathe(
    alloy,
    [
      [0.122, 0.029],
      [0.124, 0.039],
      [0.124, 0.122],
      [0.12, 0.134],
      [0.102, 0.149],
      [0.079, 0.154],
      [0.07, 0.16],
      [0.069, 0.169],
    ],
    32,
  )
  for (const y of [0.044, 0.052, 0.118]) band(rim, y, 0.124, 0.0024)
  // Nested lid and phenolic knob.
  band(chrome, 0.166, 0.071, 0.004)
  lathe(
    grey,
    [
      [0.073, 0.163],
      [0.082, 0.168],
      [0.08, 0.174],
      [0.067, 0.177],
      [0.044, 0.186],
      [0.001, 0.19],
    ],
    28,
  )
  lathe(
    black,
    [
      [0.019, 0.186],
      [0.012, 0.2],
      [0.024, 0.209],
      [0.025, 0.216],
      [0.022, 0.22],
      [0.001, 0.22],
    ],
    16,
  )
  oval(steel, [0, 0.221, 0], 0.011, 0.003, 0.011, 7)
  // Swept spout. A rolled aperture and a dark throat replace a flat disk.
  const lip: Patch = (u, t) => {
    const a = tau * u,
      r = 0.039 - 0.026 * t + 0.005 * t ** 7
    const x = -0.102 - 0.117 * t
    const y = 0.07 + 0.063 * t + 0.071 * t * t
    const slope = Math.atan2(0.063 + 0.142 * t, 0.117)
    return [x - r * sin(slope) * sin(a), y - r * cos(slope) * sin(a), r * cos(a)]
  }
  skin(alloy, 18, 12, lip, 0.002)
  at([-0.219, 0.204, 0], [0, 0, 0.52], () => {
    band(chrome, 0, 0.018, 0.002, 18)
    rod(black, [0, -0.013, 0], [0, -0.008, 0], 0.016, 0.015, 14)
  })
  // Handle folds on a pair of riveted side brackets.
  for (const s of sides) {
    box(grey, [0, 0.137, 0.121 * s], 0.041, 0.09, 0.006)
    for (const x of sides) rod(iron, [0.011 * x, 0.11, 0.119 * s], [0.011 * x, 0.11, 0.128 * s], 0.0035)
    rod(iron, [0, 0.164, 0.115 * s], [0, 0.164, 0.14 * s], 0.008)
    wire(
      rim,
      [
        [0, 0.164, 0.13 * s],
        [0.008, 0.221, 0.124 * s],
        [0.016, 0.273, 0.097 * s],
        [0.018, 0.292, 0.049 * s],
      ],
      0.006,
      12,
      7,
    )
  }
  rod(black, [0.018, 0.292, -0.065], [0.018, 0.292, 0.065], 0.0145)
  for (const s of sides) {
    rod(brass, [0.018, 0.292, 0.061 * s], [0.018, 0.292, 0.071 * s], 0.016, 0.014)
    oval(rubber, [0.018, 0.292, 0.068 * s], 0.028, 0.027, 0.019, 8)
  }
  for (let k = -4; k <= 4; k++)
    rod(rubber, [0.018, 0.292, k * 0.012], [0.018, 0.292, k * 0.012 + 0.003], 0.015, 0.015, 10)
}

function peony(scale: number) {
  // A few individually pressed petals worn into the enamel.
  for (const s of sides)
    at([0.018 * scale * s, -0.011 * scale, 0], [0, 0, 0.46 * s], () => {
      oval(plain(0x467851), [0.012 * scale * s, 0, 0], 0.041 * scale, 0.015 * scale, 0.002, 7)
    })
  for (let i = 0; i < 7; i++)
    at(origin, [0, 0, (tau * i) / 7], () => {
      oval(
        i % 2 ? red : plain(0xf05362, 0.35),
        [0.012 * scale, 0, 0.002],
        0.024 * scale,
        0.015 * scale,
        0.004,
        7,
      )
    })
  oval(plain(0xffb543), [0, 0, 0.004], 0.015 * scale, 0.015 * scale, 0.006, 8)
}

function dishes() {
  lathe(
    linen,
    [
      [0.001, 0.002],
      [0.122, 0.002],
      [0.137, 0.009],
      [0.146, 0.025],
      [0.186, 0.118],
      [0.19, 0.124],
      [0.187, 0.128],
      [0.18, 0.12],
      [0.14, 0.029],
      [0.13, 0.013],
      [0.001, 0.013],
    ],
    32,
  )
  band(red, 0.128, 0.19, 0.0068, 32)
  band(blue, 0.113, 0.184, 0.0022, 32)
  band(red, 0.018, 0.143, 0.003, 32)
  for (const i of [-1, 0, 1])
    at(origin, i * 0.84, () => {
      at([0, 0.067, 0.1654], [-0.406, 0, 0], () => peony(1.05))
    })
  at([-0.022, 0.014, 0], [0, 0, 0.083], () => {
    // A stack of mismatched rice bowls with blue transferware edging.
    for (let i = 0; i < 3; i++)
      at([-0.002 * i, 0.022 * i, 0.005 * i], 0, () => {
        lathe(
          cream,
          [
            [0.032, 0.001],
            [0.038, 0.002],
            [0.038, 0.012],
            [0.059, 0.023],
            [0.079, 0.058],
            [0.081, 0.076],
            [0.077, 0.076],
            [0.074, 0.058],
            [0.055, 0.028],
            [0.038, 0.019],
            [0.001, 0.019],
          ],
          22,
        )
        band(i === 1 ? binding : blue, 0.076, 0.079, 0.0027, 24)
      })
    // White porcelain spoon resting in the top bowl.
    at([0.033, 0.078, 0.003], [-0.23, -0.31, 0.578], () => {
      oval(cream, origin, 0.082, 0.018, 0.047, 12)
      oval(plain(0xb2af99), [0, 0.009, 0], 0.064, 0.006, 0.033, 10)
      wire(
        cream,
        [
          [0.02, 0, 0],
          [0.039, 0.004, 0],
          [0.082, 0.017, 0],
          [0.126, 0.016, 0],
        ],
        0.009,
        12,
        8,
      )
      oval(cream, [0.127, 0.016, 0], 0.026, 0.017, 0.018, 8)
    })
  })
}

function flask() {
  const lacquer = plain(0xb9211e, 0.65)
  lathe(
    lacquer,
    [
      [0.06, 0.012],
      [0.073, 0.019],
      [0.076, 0.032],
      [0.076, 0.308],
      [0.074, 0.325],
      [0.064, 0.345],
      [0.054, 0.351],
    ],
    28,
  )
  lathe(
    iron,
    [
      [0.071, 0.002],
      [0.076, 0.003],
      [0.076, 0.019],
      [0.069, 0.025],
    ],
    24,
  )
  for (const y of [0.042, 0.281, 0.289, 0.319]) band(cream, y, 0.076, 0.0019, 24)
  lathe(
    chrome,
    [
      [0.054, 0.349],
      [0.055, 0.357],
      [0.05, 0.366],
      [0.047, 0.381],
      [0.001, 0.381],
    ],
    24,
  )
  lathe(
    cream,
    [
      [0.053, 0.363],
      [0.054, 0.424],
      [0.052, 0.433],
      [0.046, 0.437],
      [0.001, 0.437],
    ],
    24,
  )
  band(brass, 0.367, 0.053, 0.002)
  for (const s of sides) rod(iron, [0.07 * s, 0.28, 0], [0.087 * s, 0.28, 0], 0.01, 0.008)
  wire(
    rim,
    [
      [-0.086, 0.28, 0],
      [-0.087, 0.228, 0.052],
      [-0.064, 0.202, 0.101],
      [0, 0.196, 0.112],
      [0.064, 0.202, 0.101],
      [0.087, 0.228, 0.052],
      [0.086, 0.28, 0],
    ],
    0.003,
    23,
    6,
  )
  rod(cream, [-0.048, 0.196, 0.112], [0.048, 0.196, 0.112], 0.01, 0.01, 12)
  at([0, 0.121, 0.076], 0, () => peony(0.78))
  at([0.019, 0.152, 0.073], 0.27, () => peony(0.47))
  wire(
    plain(0x3a642c),
    [
      [0, 0.097, 0.076],
      [-0.012, 0.084, 0.075],
      [-0.019, 0.067, 0.073],
    ],
    0.0022,
    5,
    4,
  )
}
function chopsticks() {
  lathe(
    cream,
    [
      [0.001, 0.002],
      [0.046, 0.002],
      [0.048, 0.011],
      [0.051, 0.129],
      [0.047, 0.129],
      [0.043, 0.019],
      [0.001, 0.019],
    ],
    20,
  )
  band(blue, 0.13, 0.05, 0.0032, 20)
  band(blue, 0.016, 0.048, 0.002, 20)
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4
    const height = 0.222 + 0.02 * cos(i * 5)
    const x = 0.059 * sin(a),
      z = 0.063 * cos(a)
    rod(
      i % 3 === 1 ? pine : plain(0xaa6435),
      [0.013 * sin(a), 0.02, 0.016 * cos(a)],
      [x, height, z],
      0.0024,
      0.0044,
      6,
    )
    rod(
      i < 4 ? red : rubber,
      [0.949 * x, height - 0.012, 0.949 * z],
      [x, height + 0.002, z],
      0.0046,
      0.0046,
      6,
    )
  }
}

export function kitchen() {
  at([-0.08, 0, 0.205], 0.512, kettle)
  at([0.261, 0, 0.219], 0.143, dishes)
  at([-0.361, 0, 0.106], 0.214, flask)
  at([-0.39, 0, 0.324], -0.139, chopsticks)
}
