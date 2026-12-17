import { label } from './neighbourhood'
/**
 * Small evidence of recently occupied rooms at street level. Build last:
 * everything rests on an existing shelf, kerb or no-walk footprint.
 */
import { BufferAttribute, BufferGeometry, LatheGeometry, TorusGeometry, Vector2 } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import {
  at,
  box,
  loop,
  mat,
  mesh,
  oval,
  panel,
  pi,
  plain,
  print,
  rand,
  ribbon,
  rod,
  sides,
  wall,
  wire,
  type Finish,
  type XYZ,
} from './geometry'
import { black, brass, copper, grey, iron, paper, pine, rim, scarlet, steel, verdigris } from './fixtures'

const ivory = plain(0xe7dbb7, 0.41)
const dark = plain(0x151813, 0.61)
const rouge = plain(0xb2301e, 0.47)
const chrome = mat('metal', 0xe6ece1, 0.45, 0.97)
const tea = plain(0x553012, 0.9)

function revolved(m: Finish, p: XYZ, profile: number[][], n = 18) {
  mesh(
    m,
    new LatheGeometry(
      profile.map(([r, h]) => new Vector2(r, h)),
      n,
    ),
    p,
    undefined,
    [0.39, 0.26],
  )
}
function rounded(m: Finish, p: XYZ, w: number, h: number, d: number, r: number) {
  mesh(m, new RoundedBoxGeometry(w, h, d, 1, r), p, undefined, [w, h])
}
function cup(p: XYZ, yaw: number) {
  at(p, yaw, () => {
    revolved(
      ivory,
      [0, 0, 0],
      [
        [0.03, 0],
        [0.04, 0.004],
        [0.044, 0.092],
        [0.042, 0.097],
        [0.04, 0.092],
        [0.036, 0.004],
      ],
    )
    rod(plain(0x1c5175), [0, 0.092, 0], [0, 0.098, 0], 0.045, 0.045, 20, false)
    rod(tea, [0, 0.02, 0], [0, 0.067, 0], 0.04, 0.041)
    wire(
      ivory,
      [
        [0.04, 0.078, 0],
        [0.069, 0.073, 0],
        [0.069, 0.037, 0],
        [0.04, 0.02, 0],
      ],
      0.005,
      12,
    )
    rod(rim, [-0.024, 0.022, 0], [0.055, 0.15, -0.009], 0.0024)
  })
}

function telephone() {
  // A Bakelite dial phone. The earpiece, dial and cable are readable from
  // either approach to the shop, even under the low tube light.
  const jade = plain(0x37847a, 0.59)
  const rubber = plain(0x1e3934, 0.41)
  rounded(rubber, [0, 0.012, 0], 0.209, 0.023, 0.223, 0.01)
  rounded(jade, [0, 0.052, -0.006], 0.215, 0.077, 0.217, 0.023)
  rounded(jade, [0, 0.102, -0.053], 0.198, 0.072, 0.119, 0.02)
  at([0, 0.096, 0.044], [-1.045, 0, 0], () => {
    rod(rubber, [0, 0, -0.042], [0, 0, 0.009], 0.083, 0.078, 32)
    rod(ivory, [0, 0, 0.009], [0, 0, 0.012], 0.073, 0.073, 32)
    loop(chrome, [0, 0, 0.011], 0.073, 0.003, 32)
    loop(rim, [0, 0, 0.012], 0.032, 0.003, 24)
    rod(jade, [0, 0, 0.011], [0, 0, 0.015], 0.029, 0.029, 24)
    for (let i = 0; i < 10; i++) {
      const a = i * 0.49 - 0.18
      const x = 0.052 * Math.cos(a),
        y = 0.052 * Math.sin(a)
      rod(black, [x, y, 0.012], [x, y, 0.014], 0.0115, 0.01, 10)
    }
    box(chrome, [0.061, -0.034, 0.019], 0.027, 0.011, 0.01)
    box(ivory, [0, 0, 0.016], 0.042, 0.015, 0.001)
    for (let k = -2; k <= 2; k++) box(black, [k * 0.006, 0, 0.017], 0.004, 0.008, 0.001)
  })
  for (const s of sides) {
    rounded(jade, [0.069 * s, 0.149, -0.06], 0.023, 0.04, 0.073, 0.007)
    at([0.102 * s, 0.143, -0.062], [0, 0, 0.4 * s], () => {
      revolved(
        jade,
        [0, 0, 0],
        [
          [0.038, -0.023],
          [0.04, -0.017],
          [0.035, 0.011],
          [0.032, 0.033],
          [0.023, 0.046],
          [0.001, 0.053],
        ],
      )
      rod(rubber, [0, -0.023, 0], [0, -0.017, 0], 0.04, 0.04, 20)
    })
  }
  wire(
    jade,
    [
      [-0.106, 0.174, -0.062],
      [-0.072, 0.19, -0.062],
      [0, 0.195, -0.062],
      [0.072, 0.19, -0.062],
      [0.106, 0.174, -0.062],
    ],
    0.019,
    14,
    9,
  )
  wire(
    rubber,
    [
      [0.049, 0.021, -0.093],
      [0.15, 0.003, -0.201],
      [0.183, -0.012, -0.43],
      [0.176, -0.538, -0.452],
      [0.408, -0.74, -0.353],
    ],
    0.003,
  )
  const coil: XYZ[] = [
    [-0.116, 0.149, -0.062],
    [-0.149, 0.128, -0.059],
  ]
  for (let j = 0; j <= 120; j++) {
    const t = j / 120,
      a = 2 * pi * 20 * t
    coil.push([
      -0.155 + 0.0065 * Math.cos(a),
      0.011 + 0.0065 * Math.sin(a) + 0.109 * (1 - t) ** 7,
      -0.055 + t * 0.132,
    ])
  }
  coil.push([-0.144, 0.011, 0.108], [-0.112, 0.015, 0.12], [-0.095, 0.023, 0.076])
  wire(rubber, coil, 0.0023, 136, 4)
}
function stoppedClock() {
  rod(dark, [0, 0, -0.058], [0, 0, 0.005], 0.191, 0.187, 48)
  rod(ivory, [0, 0, 0.005], [0, 0, 0.008], 0.174, 0.174, 48)
  loop(brass, [0, 0, 0.004], 0.173, 0.006, 40)
  for (let i = 0; i < 60; i++)
    at([0, 0, 0], [0, 0, (i / 30) * pi], () => {
      const major = i % 5 === 0
      box(black, [0, major ? 0.144 : 0.155, 0.009], major ? 0.009 : 0.002, major ? 0.031 : 0.011, 0.001)
    })
  // The second hand points to 14, the day on the tear-off calendar.
  for (const [sec, len, thick, z] of [
    [35, 0.091, 0.014, 0.012],
    [0, 0.14, 0.008, 0.016],
    [14, 0.149, 0.003, 0.02],
  ]) {
    at([0, 0, 0], [0, 0, (-sec * pi) / 30], () =>
      box(sec === 14 ? rouge : black, [0, len * 0.411, z], thick, len * 1.17, 0.002),
    )
  }
  rod(brass, [0, 0, 0.011], [0, 0, 0.026], 0.011, 0.009)
  rod(iron, [0, 0.184, -0.026], [0, 0.415, -0.026], 0.007)
  rod(iron, [0, 0.407, -0.026], [0, 0.407, 0.21], 0.012)
}
function grocer() {
  wall(-1, 3.836, 1.225, () => {
    at([0.081, 0.951, -0.065], -0.136, telephone)
    at([0.122, 1.906, -0.106], 0, stoppedClock)
    // Change, account chits and a pencil sitting against the edge of the counter.
    for (let j = 0; j < 7; j++) {
      const x = j < 4 ? 0.293 : 0.237 + (j - 4) * 0.033,
        y = 0.951 + (j < 4 ? j : 0) * 0.0024
      rod(
        j % 3 ? brass : chrome,
        [x, y, 0.24 + (j % 2) * 0.004],
        [x, y + 0.0023, 0.24 + (j % 2) * 0.004],
        0.013,
        0.013,
        12,
      )
    }
    at([0.329, 0.951, -0.036], 0.13, () => {
      box(rouge, [0, 0.003, 0], 0.115, 0.005, 0.172)
      box(ivory, [0, 0.012, 0], 0.109, 0.017, 0.164)
      at([0, 0.021, 0], [-pi / 2, 0, 0], () => paper(2, [0, 0, 0], 0.107, 0.163))
      rod(rouge, [-0.044, 0.025, 0.051], [0.095, 0.025, 0.032], 0.004, 0.004, 6)
      rod(pine, [0.095, 0.025, 0.032], [0.107, 0.025, 0.03], 0.004, 0.001)
    })
    cup([-0.711, 0.951, 0.17], -0.25)
    // Printed cartons at different depths break up the flat rear shelf.
    for (let row = 0; row < 3; row++) {
      const h = [1.153, 1.55, 1.899][row]
      for (let k = 0; k < 5; k++) {
        const x = -1.424 + k * 0.18,
          z = -1.144 + rand(-0.031, 0.02)
        const a = 0.188 + rand(0.004, 0.044)
        at([x, h, z], rand(-0.079, 0.079), () => {
          box(k % 2 ? ivory : rouge, [0, a / 2, 0], 0.146, a, 0.14)
          panel(label(6 * row + k), [0, a / 2, 0.072], 0.146, a)
        })
      }
    }
    for (let i = 0; i < 2; i++) {
      const y = 1.26 - i * 0.081
      loop(rim, [1.452, y, 0.235], 0.03, 0.002)
      at([1.452, y, 0.241], [0, 0, i === 0 ? 0.94 : -0.3], () => {
        box(black, [0, 0, 0], 0.01, 0.051, 0.006)
        box(ivory, [0, 0.021, 0.004], 0.006, 0.011, 0.002)
      })
    }
    // Porcelain aerial insulators and aged signal cable.
    for (const side of sides) oval(chrome, [1.25 + side * 0.22, 1.655, -0.032], 0.011, 0.021, 0.011, 7)
    wire(
      black,
      [
        [1.368, 1.23, -0.19],
        [1.544, 1.167, -0.253],
        [1.587, 0.968, -0.22],
        [1.581, 0.956, 0.201],
        [1.585, 1.05, 0.278],
        [1.592, 1.388, 0.169],
      ],
      0.004,
      22,
      5,
    )
  })
}

function mailSlot(p: XYZ, coat: Finish, newspaper: boolean) {
  at(p, 0, () => {
    // Hand-bent sheet metal: double skin, rolled rain lip, hinge and lock.
    box(iron, [0, 0, 0.034], 0.276, 0.321, 0.091)
    rounded(coat, [0, 0, 0.082], 0.27, 0.313, 0.028, 0.009)
    box(black, [0, 0.088, 0.097], 0.219, 0.035, 0.004)
    at([0, 0.129, 0.094], [0.34, 0, 0], () => box(coat, [0, 0, 0.015], 0.242, 0.006, 0.052))
    at([0.003, 0.176, 0.118], [0.336, 0, -0.078], () => {
      box(ivory, [0, 0, 0], 0.17, 0.205, 0.009)
      if (newspaper) paper(2, [0, 0, 0.005], 0.168, 0.204)
      else {
        box(rouge, [0.057, 0.076, 0.005], 0.026, 0.03, 0.001)
        for (let j = 0; j < 4; j++) box(iron, [-0.029, 0.033 - j * 0.011, 0.005], 0.076, 0.003, 0.001)
      }
    })
    for (let i = 0; i < 3; i++) box(iron, [0, -0.041 - 0.014 * i, 0.098], 0.124, 0.006, 0.008)
    for (let side of sides) {
      const y = side * 0.089
      rod(iron, [-0.126, y - 0.034, 0.096], [-0.126, y + 0.034, 0.096], 0.007)
      box(brass, [0.112, y, 0.097], 0.009, 0.01, 0.004)
    }
    rod(brass, [0.098, -0.011, 0.096], [0.098, -0.011, 0.11], 0.014, 0.014)
    box(black, [0.098, -0.011, 0.111], 0.003, 0.013, 0.002)
  })
}

function domesticGate(w: number) {
  for (let j = 0; j < 9; j++) {
    const x = w * ((j + 0.5) / 9 - 0.5)
    for (let y of [0.688, 1.598]) {
      rod(steel, [x, y, 0.15], [x, y, 0.164], 0.012, 0.012, 7)
      rod(rim, [x, y, 0.164], [x, y, 0.169], 0.007, 0.006, 6)
    }
  }
  for (let j = 0; j <= 9; j++) {
    const x = w * (j / 9 - 0.5)
    for (let y of [0.364, 1.31, 1.921]) rod(iron, [x, y, 0.176], [x, y, 0.182], 0.008, 0.007, 6)
  }
  const x = w * 0.307
  loop(chrome, [x, 1.029, 0.225], 0.027, 0.0025)
  rod(brass, [x, 1.029, 0.225], [x, 1.029, 0.228], 0.016, 0.016, 12)
  box(black, [x, 1.028, 0.229], 0.006, 0.024, 0.003)
}

function meter() {
  for (let i = 0; i < 3; i++) {
    const y = 0.738 + i * 0.28
    at([-1.428, y, 0.196], 0, () => {
      loop(brass, [0, 0, 0.001], 0.064, 0.005, 24)
      for (const s of sides) {
        for (const v of sides)
          rod(steel, [s * 0.052, v * 0.047, -0.011], [s * 0.052, v * 0.047, -0.004], 0.006, 0.007, 6)
        for (const dx of [0.117, 0.319]) {
          const x = s * dx
          rod(copper, [x - 0.013, 0, -0.097], [x + 0.013, 0, -0.097], 0.023, 0.023, 10)
        }
        const x = s * 0.387
        rod(steel, [x, -0.034, -0.097], [x, 0.034, -0.097], 0.036, 0.036, 10)
        rod(iron, [x, -0.023, -0.097], [x, 0.023, -0.097], 0.039, 0.039, 8)
      }
      // Wire seal, looped around the nipple beneath the brass collar.
      wire(
        copper,
        [
          [0.108, 0.002, -0.079],
          [0.094, -0.074, -0.049],
          [0.064, -0.099, -0.061],
          [0.059, -0.052, -0.045],
        ],
        0.0019,
        11,
        4,
      )
      oval(grey, [0.078, -0.096, -0.054], 0.016, 0.018, 0.008, 7)
    })
  }
}

// Water-loving vine. The blades fold at a central rib, roll off at the edge,
// and droop farther towards the end; the reverse face is a duller green.
function leaves(p: XYZ, tint: number, length: number, spread: number, bend: number) {
  const xyz: number[] = [],
    uv: number[] = [],
    ind: number[] = []
  for (let i = 0; i <= 6; i++) {
    const v = i / 6
    const w = spread * (0.02 + Math.sin(pi * v ** 0.704))
    for (let j = -1; j <= 1; j++) {
      xyz.push(
        w * j + 0.013 * v ** 2,
        length * (v - v * v * bend) + Math.abs(j) * w * 0.32,
        length * (0.82 * v ** 1.4) + 0.008 * j * v,
      )
      uv.push((j + 1) / 2, v)
    }
    if (i < 6)
      for (let j = 0; j < 2; j++) {
        const b = i * 3 + j
        ind.push(b, b + 1, b + 3, b + 1, b + 4, b + 3)
      }
  }
  for (const s of sides) {
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(xyz), 3))
    g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2))
    g.setIndex(s === 1 ? ind : ind.slice().reverse())
    g.computeVertexNormals()
    mesh(plain(s === 1 ? tint : 0x475e2b, 0.34), g, p)
  }
}
function plant(p: XYZ, size: number) {
  at(p, 0, () => {
    const k = size
    const terracotta = mat('stucco', 0xf08953, 0.31, 0.21)
    revolved(
      terracotta,
      [0, 0, 0],
      [
        [0.052 * k, 0],
        [0.066 * k, 0.008 * k],
        [0.089 * k, 0.129 * k],
        [0.1 * k, 0.13 * k],
        [0.1 * k, 0.159 * k],
        [0.085 * k, 0.159 * k],
        [0.082 * k, 0.134 * k],
      ],
    )
    rod(black, [0, 0.079 * k, 0], [0, 0.136 * k, 0], 0.067 * k, 0.084 * k)
    for (let i = 0; i < 7; i++) {
      const a = i * 2.399
      const h = k * rand(0.218, 0.435),
        z = k * (i < 5 ? 0.049 : 0.028)
      at([0, 0, 0], a, () => {
        wire(
          plain(0x6b8732),
          [
            [0, 0.117 * k, 0],
            [0.008, 0.178 * k, z * 0.56],
            [0, h, z],
          ],
          0.0032,
          4,
          4,
        )
        for (const s of sides)
          at([0, h, z], s * 0.68, () =>
            leaves(
              [0, 0, 0],
              i % 2 ? 0x588332 : 0x819b3e,
              rand(0.102, 0.17) * k,
              0.034 * k,
              rand(0.39, 1.54),
            ),
          )
      })
    }
  })
}

function umbrella(p: XYZ, tilt: XYZ, cloth: Finish) {
  at(p, tilt, () => {
    wire(
      dark,
      [
        [0, 0.726, 0],
        [0, 0.835, 0],
        [0.044, 0.872, 0],
        [0.085, 0.851, 0],
        [0.089, 0.801, 0],
      ],
      0.012,
      18,
      8,
    )
    rod(chrome, [0, 0, 0], [0, 0.766, 0], 0.005)
    rod(dark, [0, 0.715, 0], [0, 0.762, 0], 0.015, 0.012)
    for (let i = 0; i < 9; i++)
      at([0, 0, 0], (2 * pi * i) / 9, () => {
        const offset = 0.013 * Math.sin(i * 2.8)
        rod(cloth, [0, 0.088, 0.003], [-0.011, 0.648 + offset, 0.024], 0.005, 0.023, 7)
        rod(cloth, [-0.011, 0.648 + offset, 0.024], [-0.018, 0.671 + offset, 0.034], 0.023, 0.014, 7)
        rod(steel, [-0.018, 0.672 + offset, 0.034], [-0.021, 0.694 + offset, 0.035], 0.003)
      })
    rod(dark, [0, 0.412, 0], [0, 0.444, 0], 0.036, 0.037, 16)
    rod(rim, [0, 0.429, 0.036], [0, 0.429, 0.039], 0.005)
  })
}
function doorsteps() {
  wall(-1, 1.042, 1.225, () => mailSlot([-0.453, 1.412, 0.007], scarlet, true))
  wall(1, 1.028, 1.225, () => domesticGate(1.052))
  wall(-1, 7.804, 1.225, () => {
    domesticGate(1.087)
    meter()
    umbrella([-0.777, 0.186, 0.419], [-0.14, -0.57, -0.151], plain(0x8c2119, 0.49))
    umbrella([-0.827, 0.165, 0.408], [-0.19, 0.21, 0.128], plain(0x202e41, 0.37))
  })
  wall(1, 7.716, 1.221, () => {
    for (const s of sides) {
      const x = s * 0.89
      for (const t of sides) {
        const dx = x + t * 0.106
        box(iron, [dx, 0.694, 0.085], 0.048, 0.091, 0.029)
        rod(chrome, [dx, 0.694, 0.089], [dx, 0.694, 0.136], 0.015)
      }
      wire(
        steel,
        [
          [x - 0.107, 0.694, 0.119],
          [x - 0.086, 0.654, 0.154],
          [x, 0.649, 0.156],
          [x + 0.082, 0.653, 0.154],
          [x + 0.107, 0.694, 0.119],
        ],
        0.012,
        12,
      )
    }
    // Long rush broom in the corner outside the dentist.
    rod(pine, [-2.008, 0.136, 0.222], [-1.916, 1.594, 0.174], 0.013)
    wire(
      black,
      [
        [-1.941, 1.59, 0.159],
        [-1.932, 1.648, 0.117],
        [-1.917, 1.584, 0.16],
      ],
      0.003,
    )
    for (let j = -8; j <= 8; j++) {
      const q = j / 8
      rod(
        pine,
        [-1.999 + 0.029 * q, 0.256, 0.221],
        [-1.993 + 0.116 * q, 0.047 + 0.013 * q * q, 0.232 + 0.024 * q],
        0.009,
        0.015,
        5,
      )
    }
    rod(copper, [-2.001, 0.212, 0.222], [-2.001, 0.254, 0.224], 0.052, 0.045)
  })
  wall(-1, 11.537, 0.925, () => domesticGate(0.91))
  wall(1, 11.541, 1.139, () => {
    plant([0.91, 0.806, 0.21], 0.79)
    plant([0.635, 0.806, 0.189], 0.62)
    mailSlot([-0.997, 1.387, 0.006], verdigris, false)
  })
  wall(-1, 16.933, 3.463, () => {
    at([-0.822, 0, 0], 0, () => domesticGate(1.044))
    plant([1.209, 1.171, 0.211], 0.918)
  })
}

// Delivery bicycle against the unoccupied stretch of the lightwell wall.
// Both wheels share one spoke pattern with the two flanges laced in opposition.
function bicycle() {
  const lacquer = plain(0x27413e, 0.77),
    leather = plain(0x402516, 0.46)
  const wheel = 0.333,
    half = 0.517
  for (const s of sides)
    at([s * half, wheel, 0], 0, () => {
      mesh(dark, new TorusGeometry(0.309, 0.024, 9, 44), [0, 0, 0])
      loop(chrome, [0, 0, 0], 0.284, 0.012, 40)
      rod(rim, [0, 0, -0.066], [0, 0, 0.066], 0.028)
      for (let k = 0; k < 28; k++) {
        const angle = (pi * k) / 14,
          f = k % 2 === 0 ? 1 : -1
        rod(
          steel,
          [0.021 * Math.cos(angle + f * 0.63), 0.021 * Math.sin(angle + f * 0.63), 0.052 * f],
          [0.283 * Math.cos(angle), 0.283 * Math.sin(angle), 0],
          0.0015,
          0.0015,
          4,
          false,
        )
      }
      // Arced steel mudguards with rolled edges and stays.
      const curve: XYZ[] = []
      for (let j = 0; j <= 22; j++) {
        const angle = (s === 1 ? -0.31 : -0.57) + (j * (s === 1 ? 3.758 : 3.838)) / 22
        curve.push([0.352 * Math.cos(angle), 0.352 * Math.sin(angle), 0])
      }
      for (let j = 1; j < curve.length; j++) ribbon(grey, curve[j - 1], curve[j], 0.009, 0.061)
      for (const f of sides) {
        rod(brass, [0, 0, f * 0.067], [0, 0, f * 0.081], 0.019, 0.018, 6)
        rod(rim, [0, 0, f * 0.066], [0.347 * s, -0.058, f * 0.024], 0.004)
        const x = s === 1 ? 0.423 : -0.158,
          y = s === 1 ? 0.751 : 0.787
        rod(lacquer, [0, 0, f * 0.06], [x - s * half, y - wheel, 0.029 * f], 0.014, 0.017)
        if (s < 0) rod(lacquer, [0, 0, f * 0.058], [0.445, -0.039, 0.021 * f], 0.013)
      }
    })
  const crank: XYZ = [-0.07, 0.291, 0],
    seat: XYZ = [-0.176, 0.812, 0]
  rod(lacquer, crank, seat, 0.021)
  rod(lacquer, crank, [0.439, 0.696, 0], 0.023)
  rod(lacquer, [-0.151, 0.747, 0], [0.401, 0.831, 0], 0.019)
  rod(lacquer, [0.441, 0.693, 0], [0.391, 0.879, 0], 0.026)
  for (const y of [0.708, 0.861])
    rod(chrome, [0.442 - (y - 0.693) * 0.27, y, 0], [0.437 - (y - 0.693) * 0.27, y + 0.017, 0], 0.029)
  rod(chrome, seat, [-0.203, 0.924, 0], 0.016)
  oval(leather, [-0.21, 0.953, 0], 0.204, 0.065, 0.164, 16)
  oval(leather, [-0.115, 0.947, 0], 0.17, 0.046, 0.076, 14)
  loop(rim, [-0.071, 0.291, 0.064], 0.098, 0.011, 26)
  for (let k = 0; k < 5; k++) {
    const a = k * 0.4 * pi
    rod(iron, [-0.07, 0.291, 0.064], [-0.07 + 0.098 * Math.sin(a), 0.291 + 0.098 * Math.cos(a), 0.064], 0.007)
  }
  rod(steel, [-0.07, 0.291, -0.106], [-0.07, 0.291, 0.106], 0.022)
  for (const s of sides) {
    const pedal: XYZ = [-0.07 + s * 0.083, 0.291 - s * 0.124, s * 0.099]
    rod(rim, [-0.07, 0.291, 0.099 * s], pedal, 0.011)
    box(dark, [pedal[0], pedal[1], 0.149 * s], 0.071, 0.023, 0.101)
    box(copper, [pedal[0] + 0.036, pedal[1], 0.149 * s], 0.003, 0.019, 0.066)
    rod(iron, [-half, 0.333 + s * 0.043, 0.064], [-0.07, 0.291 + s * 0.099, 0.064], 0.006)
    wire(
      steel,
      [
        [0.362, 1.061, 0],
        [0.321, 1.043, s * 0.146],
        [0.251, 1.077, s * 0.174],
        [0.153, 1.091, s * 0.186],
      ],
      0.011,
      10,
    )
    rod(black, [0.239, 1.079, s * 0.175], [0.14, 1.094, s * 0.19], 0.018)
    wire(
      black,
      [
        [0.236, 1.081, s * 0.161],
        [0.433, 0.988, s * 0.049],
        [0.466, 0.839, s * 0.054],
        [0.426, 0.693, s * 0.038],
      ],
      0.003,
      11,
      4,
    )
    // Bent chromed rear rack, with a tied bundle of yesterday's news.
    rod(steel, [-half, wheel, s * 0.062], [-0.68, 0.737, 0.079 * s], 0.009)
    rod(steel, [-0.741, 0.738, 0.077 * s], [-0.24, 0.738, 0.077 * s], 0.01)
    rod(steel, [-0.243, 0.738, 0.077 * s], [-0.171, 0.764, 0.014 * s], 0.008)
  }
  for (let i = 0; i < 7; i++)
    rod(steel, [-0.741 + i * 0.076, 0.738, -0.077], [-0.741 + i * 0.076, 0.738, 0.077], 0.005)
  for (let i = 0; i < 6; i++)
    at([-0.538, 0.755 + 0.015 * i, 0.002], rand(-0.069, 0.08), () => {
      box(i % 2 ? ivory : plain(0xbda67d), [0, 0, 0], 0.314, 0.015, 0.242)
      at([0, 0.008, 0], [-pi / 2, -pi / 2, 0], () => paper(2, [0, 0, 0], 0.241, 0.314))
    })
  for (const s of sides) {
    const x = -0.538 + s * 0.087
    for (let j = 0; j < 2; j++)
      wire(
        pine,
        [
          [x + j * 0.006, 0.717, 0.06],
          [x + j * 0.006, 0.741, 0.125],
          [x, 0.846, 0.124],
          [x + 0.008, 0.848, 0.029],
          [x, 0.844, -0.122],
          [x, 0.754, -0.125],
          [x, 0.714, -0.05],
        ],
        0.003,
        11,
        4,
      )
  }
  rod(rim, [0.39, 0.872, 0], [0.36, 1.06, 0], 0.014)
  rod(steel, [0.275, 1.055, 0.152], [0.272, 1.094, 0.152], 0.016)
  oval(brass, [0.272, 1.104, 0.152], 0.07, 0.043, 0.07, 14)
  rod(chrome, [0.425, 0.793, 0], [0.529, 0.799, 0], 0.029, 0.056)
  rod(ivory, [0.529, 0.799, 0], [0.531, 0.799, 0], 0.048, 0.048, 22)
  wire(
    iron,
    [
      [0.414, 0.905, 0],
      [0.606, 0.861, 0],
      [0.733, 0.845, 0],
      [0.808, 0.833, 0],
    ],
    0.007,
    10,
  )
  for (let j = 0; j < 6; j++) {
    const y = 0.843 + j * 0.039
    const d = 0.122 + 0.008 * j,
      w = 0.119 + 0.006 * j
    const frame: XYZ[] = [
      [0.68 - w, y, -d],
      [0.68 + w, y, -d],
      [0.68 + w, y, d],
      [0.68 - w, y, d],
    ]
    for (let k = 0; k < 4; k++)
      rod(j === 5 ? rim : steel, frame[k], frame[(k + 1) % 4], j === 5 ? 0.006 : 0.0035, 0.0035, 5, false)
    if (j === 5) break
    for (const s of sides) {
      const t = j * 0.4 - 0.8
      rod(
        steel,
        [0.68 + s * 0.119, 0.843, t * 0.122],
        [0.68 + s * 0.149, 1.038, t * 0.162],
        0.003,
        0.003,
        4,
        false,
      )
      rod(
        steel,
        [0.68 + t * 0.119, 0.843, s * 0.122],
        [0.68 + t * 0.149, 1.038, s * 0.162],
        0.003,
        0.003,
        4,
        false,
      )
      if (s === 1)
        rod(
          steel,
          [0.68 + t * 0.119, 0.843, -0.122],
          [0.68 + t * 0.119, 0.843, 0.122],
          0.003,
          0.003,
          4,
          false,
        )
    }
  }
}

function nightShift() {
  // A pressed aluminium flask and tea on the refrigerator beneath the radio.
  at([-0.26, 0.915, -17.85], 0.304, () => {
    revolved(
      chrome,
      [0, 0, 0],
      [
        [0.044, 0],
        [0.059, 0.004],
        [0.062, 0.015],
        [0.062, 0.193],
        [0.058, 0.216],
        [0.043, 0.241],
        [0.029, 0.252],
        [0.028, 0.276],
      ],
      26,
    )
    rod(rouge, [0, 0.267, 0], [0, 0.299, 0], 0.04, 0.04, 20)
    rod(rim, [0, 0.269, 0], [0, 0.277, 0], 0.041, 0.041, 20)
    for (const y of [0.044, 0.18]) rod(iron, [0, y, 0], [0, y + 0.006, 0], 0.063, 0.063, 22)
    wire(
      rouge,
      [
        [0.056, 0.193, 0],
        [0.091, 0.188, 0],
        [0.097, 0.163, 0],
        [0.093, 0.071, 0],
        [0.057, 0.053, 0],
      ],
      0.011,
      13,
      8,
    )
    panel(print('shelves', 0, [0.8, 0.863, 0.091, 0.131]), [0, 0.119, 0.062], 0.06, 0.087)
  })
  cup([-0.048, 0.915, -17.848], 0.538)
  cup([0.399, 1.233, -18.072], -0.21)
  // Stacks of rice bowls. White glaze with cobalt bands below the lip.
  at([-0.835, 0.824, -16.287], 0, () => {
    for (let k = 0; k < 4; k++)
      at([0, k * 0.032, 0], 0, () => {
        revolved(
          ivory,
          [0, 0, 0],
          [
            [0.032, 0],
            [0.036, 0.002],
            [0.036, 0.009],
            [0.065, 0.029],
            [0.081, 0.056],
            [0.085, 0.071],
            [0.081, 0.072],
            [0.075, 0.054],
            [0.059, 0.031],
            [0.031, 0.015],
            [0, 0.015],
          ],
          22,
        )
        rod(plain(0x244b80), [0, 0.059, 0], [0, 0.068, 0], 0.0824, 0.085, 22, false)
      })
  })
  // The tap is still running but somebody has already washed up.
  for (const x of [1.084, 1.523]) {
    box(rim, [x, 0.842, -15.821], 0.132, 0.01, 0.154)
    box(steel, [x, 0.869, -15.881], 0.132, 0.052, 0.012)
    for (const s of sides)
      rod(iron, [x + s * 0.044, 0.872, -15.877], [x + s * 0.044, 0.872, -15.873], 0.007, 0.007, 6)
  }
  const soap = plain(0xffca8b, 0.68)
  rounded(ivory, [1.523, 0.856, -15.785], 0.117, 0.02, 0.093, 0.009)
  rounded(soap, [1.521, 0.881, -15.788], 0.094, 0.032, 0.068, 0.014)
  const scrub = mat('rust', 0xede8c6, 0.059, 0.98)
  oval(scrub, [1.084, 0.876, -15.796], 0.097, 0.058, 0.074, 11)
  for (let j = 0; j < 7; j++)
    at([1.084, 0.877, -15.796], [rand(-0.64, 0.72), rand(-0.64, 0.72), 0], () => {
      loop(rim, [rand(-0.018, 0.018), 0, 0], rand(0.019, 0.03), 0.003, 9)
    })
  // Organise the old delivery receipts in a cord-bound bundle.
  at([0.054, 0.916, -18.115], 0.291, () => {
    for (let j = 0; j < 6; j++)
      at([0, 0.0022 * j, 0], rand(-0.09, 0.09), () => {
        box(j % 2 ? ivory : plain(0xc7a786), [0, 0, 0], 0.13, 0.002, 0.115)
      })
    at([0, 0.013, 0], [-pi / 2, 0, 0], () =>
      panel(print('paper', 0, [0.525, 0.15, 0.193, 0.221]), [0, 0, 0], 0.121, 0.104),
    )
    box(rouge, [0, 0.014, 0], 0.009, 0.002, 0.118)
  })
}

function oranges(x: number, y: number, z: number) {
  const fruit = [plain(0xf1951b, 0.46), plain(0xd47018, 0.61), plain(0xd89427, 0.39)]
  at([x, y, z], 0, () => {
    // Two overlapping courses under the exposed fruit.
    for (let h = 0; h < 2; h++)
      for (let row = 0; row < 3; row++)
        for (let i = 0; i < 4; i++) {
          oval(
            fruit[(h + row + i) % 3],
            [(i - 1.5) * 0.095 + 0.009 * h, -0.171 + h * 0.085, (row - 1) * 0.089 - 0.012 * h],
            0.095,
            0.095,
            0.089,
            8,
          )
        }
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 4; k++) {
        const xx = (k - 1.5) * 0.093 + rand(-0.006, 0.006),
          zz = (j - 1) * 0.089 + rand(-0.007, 0.007),
          yy = rand(-0.003, 0.006)
        oval(fruit[(j + k) % 3], [xx, yy, zz], 0.093, 0.089, 0.092, 10)
        rod(plain(0x56522a), [xx, yy + 0.042, zz], [xx + 0.002, yy + 0.049, zz], 0.005, 0.003, 5)
        if ((j + k) % 3 === 1)
          at([xx, yy + 0.048, zz], k, () => leaves([0, 0, 0], 0x738634, 0.046, 0.015, 1.2))
      }
    for (let j = 0; j < 2; j++) {
      const xx = -0.097 + j * 0.097
      oval(fruit[j], [xx, 0.063, 0.042], 0.096, 0.093, 0.092, 11)
      rod(plain(0x54552a), [xx, 0.106, 0.042], [xx, 0.115, 0.042], 0.005, 0.003, 5)
      if (j === 1) at([xx, 0.114, 0.042], 0.736, () => leaves([0, 0, 0], 0x63902f, 0.064, 0.02, 1.12))
    }
  })
}

export function offerings(p: XYZ) {
  at(p, 0, () => {
    // A folded red paper liner, a pair of tangerines and three wine cups.
    box(rouge, [0, 0.931, 0.114], 0.429, 0.012, 0.221)
    for (const s of sides) {
      rod(ivory, [0.147 * s, 0.938, 0.117], [0.147 * s, 0.952, 0.117], 0.055, 0.061, 21)
      rod(plain(0x285089), [0.147 * s, 0.95, 0.117], [0.147 * s, 0.953, 0.117], 0.061, 0.061, 21, false)
      oval(plain(0xed8618, 0.49), [0.147 * s, 0.989, 0.117], 0.089, 0.078, 0.086, 19)
      rod(plain(0x5b6940), [0.147 * s, 1.025, 0.117], [0.151 * s, 1.034, 0.119], 0.004, 0.003, 6)
      at([0.151 * s, 1.03, 0.119], s * 0.662, () => leaves([0, 0, 0], 0x80923d, 0.062, 0.019, 1.19))
    }
    for (let x of [-0.053, 0, 0.053]) {
      revolved(
        ivory,
        [x, 0.938, 0.164],
        [
          [0.011, 0],
          [0.011, 0.005],
          [0.018, 0.011],
          [0.022, 0.033],
          [0.02, 0.033],
          [0.015, 0.011],
          [0, 0.007],
        ],
        13,
      )
      rod(tea, [x, 0.952, 0.164], [x, 0.963, 0.164], 0.017, 0.019, 13)
      rod(rouge, [x, 0.968, 0.164], [x, 0.97, 0.164], 0.022, 0.022, 18, false)
      rod(plain(0x295189), [x, 0.958, 0.164], [x, 0.96, 0.164], 0.0207, 0.0209, 17, false)
    }
  })
}
export function streetLife() {
  grocer()
  doorsteps()
  wall(-1, 27.114, 2.155, bicycle)
  wall(-1, 14.169, 3.463, () => oranges(-0.487, 0.278, 0.301))
  nightShift()
  wall(-1, 1.042, 1.225, () => offerings([-0.453, 0.042, 0.088]))
  wall(1, 11.541, 1.139, () => offerings([-0.997, 0.081, 0.11]))
  offerings([1.702, 0.049, -30.211])
}
