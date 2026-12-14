// Wing Hing. The operator's side of each machine is local +Z. Motion groups
// are authored in the rest pose, with world-space pivots in machine-plan.ts.
import { ExtrudeGeometry, Shape, PlaneGeometry, CircleGeometry } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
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
  wire,
  type Finish,
  type XYZ,
} from './geometry'
import {
  brass,
  grey,
  iron,
  black,
  steel,
  pine,
  rim,
  strip,
  bulb,
  carton,
  crate,
  bucket,
  fusebox,
  downpipe,
  shrine,
} from './fixtures'
import { machines, workProps, type Machine } from '../../src/machine-plan'
import { storey } from '../../src/plan'

const tau = pi * 2,
  half = pi / 2,
  zero: XYZ = [0, 0, 0]
const { sin, cos } = Math
const ink = plain(0x161711, 0.65),
  chrome = mat('metal', 0xd4d2bf, 0.311, 0.89),
  cord = plain(0x26241c, 0.29)
const lacquer = mat('wood', 0x9a5729, 0.62, 0.53),
  oak = mat('wood', 0xe4af6c, 0.74, 0.45)
const aged = mat('rust', 0x697468, 0.44, 0.46),
  jade = mat('metal', 0x458377, 0.39, 0.61)
const ivory = plain(0xe8dbb8, 0.59),
  gold = plain(0xe6ab4e, 0.75),
  red = plain(0x95221a, 0.47)
const dark = mat('metal', 0x32322d, 0.32, 0.62)
const thread = [0xab3541, 0xede0c3, 0x224268, 0x3c796c, 0x594657, 0xce8948, 0x896951, 0x9ba5a1]
const cloth = (color: number) => mat('stucco', color, 0.373, 0.085)
const jacquard = mat('quilt', 0xffffff, 0.71, 0.156)
const printCell = (x: number, y: number, w: number, h: number, glow = 0.068) => ({
  ...print('workshop', glow, [(x + 3) / 1024, (y + 3) / 1024, (w - 6) / 1024, (h - 6) / 1024]),
  flat: true,
})
const rates = printCell(0, 0, 384, 512),
  sheet = printCell(384, 0, 384, 512),
  calendar = printCell(768, 0, 256, 320)
const badge = printCell(768, 320, 256, 64),
  serial = printCell(768, 384, 256, 128),
  pattern = printCell(0, 512, 512, 512)
const company = printCell(512, 512, 512, 128, 0.119),
  dial = printCell(512, 640, 512, 64, 0.749)
const trim = printCell(512, 704, 512, 64),
  order = printCell(512, 768, 256, 256),
  clock = printCell(768, 768, 256, 256)
function soft(m: Finish, p: XYZ, w: number, h: number, d: number, r = 0.007, n = 1) {
  mesh(m, new RoundedBoxGeometry(w, h, d, n, r), p, undefined, [w, h])
}
function disk(m: Finish, x: number, y: number, z: number, r: number, h: number, n = 16) {
  rod(m, [x, y, z], [x, y + h, z], r, r, n)
}
function screw(x: number, y: number, z: number, r = 0.006) {
  rod(chrome, [x, y, z], [x, y, z + 0.003], r, r * 0.91, 10)
  at([x, y, z + 0.003], [0, 0, rand(-pi, pi)], () => box(black, zero, 0.001, r * 1.57, 0.001))
}
function wheel(m: Finish, r: number, count: number) {
  // Each hoop and its spokes share the same axle.
  loop(m, zero, r, 0.009, 42)
  loop(chrome, [0, 0, -0.011], r - 0.003, 0.004, 36)
  rod(m, [0, 0, -0.025], [0, 0, 0.025], r * 0.194, r * 0.18, 19)
  for (let i = 0; i < count; i++) {
    at(zero, [0, 0, (i * tau) / count], () => {
      ribbon(m, [-r * 0.047, r * 0.12, 0], [0, r, 0], r * 0.116, 0.009)
      ribbon(m, [r * 0.027, r * 0.262, 0], [r * 0.121, r * 0.962, 0], r * 0.049, 0.006)
    })
  }
  rod(gold, [0, 0, 0.025], [0, 0, 0.035], 0.017, 0.022)
  screw(0, 0, 0.035, 0.0075)
}
function drive(machine: Machine, cast: Finish) {
  const { index } = machine
  const x = 0.322,
    z = -0.019
  // Leather belt over a larger, front-and-back flywheel.
  for (const s of sides) {
    rod(lacquer, [x - 0.02, 1.05, z + s * 0.097], [x - 0.02, 0.436, z + s * 0.198], 0.0048)
    box(ink, [x - 0.02, 0.827, z + s * 0.13], 0.026, 0.004, 0.051)
  }
  at([x, 1.047, z], half, () =>
    moving('wheel' + index, () => {
      wheel(cast, 0.103, 7)
      rod(chrome, [0, 0.079, 0.017], [0, 0.079, 0.039], 0.004)
      oval(lacquer, [0, 0.079, 0.053], 0.014, 0.014, 0.048, 12)
    }),
  )
  at([x, 0.436, z], half, () => wheel(dark, 0.192, 8))
  rod(iron, [0.13, 0.436, z], [0.513, 0.436, z], 0.012)
  rod(aged, [0.049, 0.447, z], [0.231, 0.447, z], 0.081, 0.081, 20)
  for (let i = 0; i < 10; i++) disk(iron, 0.075 + i * 0.013, 0.438, 0.059, 0.004, 0.017, 6)
  box(aged, [0.136, 0.574, z], 0.098, 0.182, 0.042)
  rod(chrome, [0.304, 0.318, -0.012], [0.086, 0.118, 0.149], 0.006)
  at([-0.079, 0.127, 0.055], 0, () =>
    moving('treadle' + index, () => {
      soft(dark, zero, 0.344, 0.023, 0.224)
      for (let i = -9; i <= 9; i++) box(iron, [i * 0.016, 0.013, 0], 0.004, 0.005, 0.196)
      for (const s of sides) box(steel, [s * 0.151, 0.014, 0], 0.008, 0.008, 0.22)
      rod(rail, [-0.188, 0, 0], [0.188, 0, 0], 0.012)
    }),
  )
  for (const s of sides)
    ribbon(aged, [-0.079 + s * 0.179, 0.125, 0.056], [-0.079 + s * 0.179, 0.043, -0.16], 0.023, 0.026)
}
const rail = mat('metal', 0x605f51, 0.38, 0.62)
function stand(machine: Machine) {
  const leg = machine.index === 2 ? aged : dark
  box(oak, [0, 0.789, 0], 1.37, 0.072, 0.664, true)
  soft(lacquer, [0, 0.784, 0], 1.378, 0.034, 0.67, 0.009)
  for (const s of sides) {
    const x = s * 0.534
    for (const f of sides) {
      ribbon(leg, [x, 0.014, f * 0.267], [x, 0.754, f * 0.197], 0.04, 0.049)
      box(leg, [x, 0.033, f * 0.261], 0.078, 0.041, 0.1)
      box(black, [x, 0.009, f * 0.261], 0.081, 0.017, 0.097)
      rod(leg, [x, 0.203, f * 0.247], [x, 0.422, 0], 0.015)
      rod(leg, [x, 0.724, f * 0.195], [x, 0.391, 0], 0.011)
      screw(x, 0.721, f * 0.21, 0.009)
    }
    for (const y of [0.205, 0.681, 0.739]) box(leg, [x, y, 0], 0.037, 0.036, 0.484)
    at([x, 0.448, 0], half, () => {
      loop(leg, zero, 0.116, 0.011, 22)
      for (const f of sides) {
        loop(leg, [0.136 * f, 0.072, 0], 0.052, 0.008)
        loop(leg, [0.125 * f, -0.122, 0], 0.058, 0.008)
      }
      box(leg, zero, 0.346, 0.051, 0.024)
      panel(badge, [0, 0, 0.013], 0.237, 0.047)
    })
  }
  rod(iron, [-0.534, 0.059, -0.168], [0.534, 0.059, -0.168], 0.019)
  box(leg, [0, 0.664, -0.194], 1.062, 0.058, 0.043)
  soft(lacquer, [-0.418, 0.698, 0.156], 0.31, 0.103, 0.326, 0.006)
  box(oak, [-0.417, 0.699, 0.321], 0.28, 0.074, 0.009)
  oval(brass, [-0.418, 0.705, 0.345], 0.038, 0.025, 0.037)
  soft(ink, [0.431, 0.726, 0.298], 0.128, 0.061, 0.071)
  for (const s of sides)
    soft(s < 0 ? red : jade, [0.431 + s * 0.024, 0.727, 0.339], 0.038, 0.029, 0.025, 0.004)
  wire(
    cord,
    [
      [0.431, 0.729, 0.298],
      [0.496, 0.639, 0.184],
      [0.147, 0.551, 0.046],
      [0.111, 0.469, 0.016],
    ],
    0.006,
    14,
  )
  const behind = Math.abs(machine.origin[2] + 40.92) - 3.05
  const outlet = machine.index === 4 ? -0.521 : 0.36
  soft(ivory, [outlet, 0.387, behind + 0.042], 0.114, 0.111, 0.039)
  box(steel, [outlet, 1.811, behind + 0.034], 0.019, 2.735, 0.022)
  if (machine.index === 4) {
    // This machine keeps turning with its plug in plain sight, brass pins
    // up on the bench. No power cable continues into the wall.
    for (const s of sides) box(black, [outlet + s * 0.021, 0.372, behind + 0.061], 0.014, 0.008, 0.004)
    box(black, [outlet, 0.403, behind + 0.061], 0.008, 0.016, 0.004)
    wire(
      cord,
      [
        [0.411, 0.727, 0.269],
        [0.212, 0.663, -0.106],
        [-0.209, 0.61, -0.174],
        [-0.488, 0.552, -0.073],
        [-0.726, 0.674, 0.015],
        [-0.702, 0.839, 0.067],
        [-0.581, 0.835, 0.111],
        [-0.523, 0.846, 0.178],
      ],
      0.0075,
      36,
      9,
    )
    at([-0.511, 0.846, 0.207], 0.405, () => {
      soft(ink, zero, 0.073, 0.043, 0.071, 0.011, 2)
      box(black, [0, 0, -0.042], 0.023, 0.027, 0.032)
      for (const s of sides) box(gold, [s * 0.021, 0.031, -0.014], 0.009, 0.024, 0.005)
      box(gold, [0, 0.035, 0.019], 0.006, 0.032, 0.01)
      for (let i = 0; i < 4; i++)
        rod(ink, [0, 0, -0.037 - i * 0.005], [0, 0, -0.04 - i * 0.005], 0.013, 0.013, 9)
    })
  } else {
    wire(
      cord,
      [
        [0.411, 0.727, 0.269],
        [0.515, 0.675, -0.124],
        [0.554, 0.191, -0.211],
        [0.608, 0.015, -0.311],
        [0.49, 0.013, -0.872],
        [0.349, 0.012, -1.28],
        [0.36, 0.376, -1.393],
      ],
      0.007,
      23,
    )
    box(ink, [0.36, 0.39, behind + 0.083], 0.069, 0.064, 0.049)
    wire(
      cord,
      [
        [0.36, 0.376, -1.393],
        [0.359, 0.407, -1.406],
        [0.36, 0.39, behind + 0.099],
      ],
      0.007,
      7,
    )
  }
  const seat = machine.index === 1 || machine.index === 4 ? red : jade
  at([-0.098, 0, 0.462], rand(-0.31, 0.26), () => {
    solid([0, 0, 0], 0.357, 0.356)
    disk(seat, 0, 0.401, 0, 0.184, 0.047, 26)
    disk(seat, 0, 0.446, 0, 0.173, 0.009, 26)
    for (const s of sides)
      for (const f of sides) {
        ribbon(seat, [s * 0.132, 0.014, f * 0.134], [s * 0.101, 0.409, f * 0.101], 0.042, 0.042)
        box(black, [s * 0.132, 0.017, f * 0.134], 0.044, 0.031, 0.044)
      }
    for (const s of sides) {
      box(seat, [s * 0.122, 0.159, 0], 0.029, 0.019, 0.236)
      box(seat, [0, 0.135, s * 0.122], 0.234, 0.022, 0.031)
    }
  })
}

// Cast in one continuous curved profile, finished with brass rules, a
// nickel face plate, a tension assembly and the lever over the presser.
function body(machine: Machine) {
  const cast = machine.index === 3 ? mat('metal', 0x28514b, 0.379, 0.71) : ink
  const path = new Shape()
  path.moveTo(0.08, 0.012)
  path.bezierCurveTo(0.155, 0.047, 0.139, 0.174, 0.072, 0.176)
  path.lineTo(-0.125, 0.174)
  path.bezierCurveTo(-0.179, 0.167, -0.156, 0.103, -0.202, 0.102)
  path.lineTo(-0.242, 0.102)
  path.lineTo(-0.242, 0.245)
  path.quadraticCurveTo(-0.243, 0.266, -0.195, 0.266)
  path.bezierCurveTo(-0.069, 0.237, 0.079, 0.232, 0.169, 0.263)
  path.quadraticCurveTo(0.242, 0.274, 0.24, 0.206)
  path.lineTo(0.24, 0.069)
  path.quadraticCurveTo(0.238, 0.029, 0.272, 0.014)
  path.closePath()
  const g = new ExtrudeGeometry(path, {
    depth: 0.061,
    steps: 1,
    bevelSize: 0.012,
    bevelThickness: 0.013,
    bevelSegments: 4,
    curveSegments: 12,
  })
  g.translate(0, 0, -0.0305)
  mesh(cast, g, [0, 0.825, -0.019])
  soft(cast, [-0.005, 0.838, -0.019], 0.618, 0.026, 0.236, 0.012, 2)
  for (const s of sides) {
    box(gold, [0, 0.852, -0.019 + s * 0.103], 0.565, 0.001, 0.002)
    box(gold, [s * 0.289, 0.852, -0.019], 0.002, 0.001, 0.191)
    disk(chrome, s * 0.272, 0.851, 0.064, 0.006, 0.003)
    disk(chrome, s * 0.272, 0.851, -0.104, 0.006, 0.003)
    at([0, 0, -0.019 + s * 0.044], s === 1 ? 0 : pi, () => {
      panel(badge, [-s * 0.026, 1.033, 0], 0.185, 0.042)
      panel(trim, [s * 0.182, 0.982, 0], 0.085, 0.012)
      panel(serial, [s * 0.184, 0.939, 0], 0.081, 0.038)
      for (const x of [-0.041, 0.041]) screw(0.184 * s + x, 0.94, 0, 0.0035)
      wire(
        gold,
        [
          [-0.185 * s, 1.07, 0],
          [-0.099 * s, 1.058, 0],
          [0.061 * s, 1.055, 0],
          [0.157 * s, 1.07, 0],
          [0.211 * s, 1.059, 0],
          [0.223 * s, 0.999, 0],
          [0.223 * s, 0.883, 0],
        ],
        0.0016,
        28,
        5,
      )
      wire(
        gold,
        [
          [-0.192 * s, 0.964, 0],
          [-0.173 * s, 1.002, 0],
          [-0.103 * s, 1.012, 0],
          [0.09 * s, 1.013, 0],
          [0.135 * s, 0.978, 0],
          [0.143 * s, 0.892, 0],
        ],
        0.0014,
        23,
        5,
      )
    })
  }
  soft(chrome, [-0.251, 1.011, -0.019], 0.017, 0.144, 0.082, 0.008, 2)
  for (let i = -3; i <= 3; i++) box(rail, [-0.261, 1.015, -0.019 + i * 0.009], 0.002, 0.075, 0.002)
  rod(cast, [0.192, 1.047, -0.019], [0.306, 1.047, -0.019], 0.033, 0.019)
  rod(chrome, [0.234, 1.047, -0.019], [0.303, 1.047, -0.019], 0.023)
  for (const [x, y] of [
    [-0.173, 1.009],
    [-0.101, 1.024],
    [0.186, 1.026],
  ]) {
    rod(chrome, [x, y, 0.024], [x, y, 0.042], 0.014, 0.019)
    rod(gold, [x, y, 0.043], [x, y, 0.057], 0.006)
    screw(x, y, 0.057)
    loop(ink, [x, y, 0.0425], 0.013, 0.0018, 12)
  }
  for (let i = 0; i < 5; i++) loop(chrome, [-0.173, 1.009, 0.046 + i * 0.002], 0.01, 0.0008, 12)
  box(rim, [-0.206, 0.853, -0.019], 0.091, 0.004, 0.129)
  box(black, [-0.213, 0.8555, -0.019], 0.011, 0.002, 0.039)
  disk(chrome, -0.185, 0.856, -0.017, 0.005, 0.11)
  box(chrome, [-0.201, 0.862, -0.015], 0.038, 0.006, 0.009)
  for (const x of [-0.222, -0.204]) box(chrome, [x, 0.858, -0.017], 0.006, 0.003, 0.028)
  moving('needle' + machine.index, () => {
    disk(chrome, -0.213, 0.891, -0.019, 0.0053, 0.146)
    disk(chrome, -0.213, 0.849, -0.019, 0.0011, 0.051)
    box(chrome, [-0.212, 0.892, -0.019], 0.018, 0.008, 0.012)
    screw(-0.212, 0.892, -0.013, 0.003)
    rod(chrome, [-0.214, 1.044, -0.013], [-0.209, 1.051, 0.054], 0.0045)
    loop(gold, [-0.209, 1.051, 0.054], 0.006, 0.0014, 10)
  })
  drive(machine, cast)
}

function spool(p: XYZ, color: number, sz = 1, detail = true) {
  at(p, 0, () => {
    const m = plain(color, 0.248)
    disk(ivory, 0, 0, 0, 0.043 * sz, 0.007)
    rod(m, [0, 0.007, 0], [0, 0.145 * sz, 0], 0.042 * sz, 0.027 * sz, 14)
    disk(ivory, 0, 0.145 * sz, 0, 0.017 * sz, 0.014, 10)
    disk(black, 0, 0.145 * sz + 0.014, 0, 0.011 * sz, 0.001, 10)
    if (detail)
      for (let i = 0; i < 7; i++) {
        const t = i / 7
        at([0, (0.021 + t * 0.139) * sz, 0], [half + 0.053 * sin(i * 4), 0, 0], () =>
          loop(m, zero, (0.041 - t * 0.014) * sz, 0.00167 * sz, 15),
        )
        rod(
          m,
          [0, (0.017 + t * 0.129) * sz, 0],
          [0, (0.019 + t * 0.129) * sz, 0],
          (0.043 - t * 0.014) * sz,
          (0.044 - t * 0.014) * sz,
          12,
          false,
        )
      }
  })
}
function clothRoll(m: Finish, l: number, r: number) {
  rod(m, [0, 0, -l / 2], [0, 0, l / 2], r, r, 15)
  for (const f of [0.39, 0.62, 0.906]) loop(m, [0, 0, l / 2], r * f, 0.0027, 15)
  for (const s of sides) {
    rod(oak, [0, 0, (s * l) / 2], [0, 0, s * (l / 2 + 0.016)], r * 0.31, r * 0.32, 10)
    rod(black, [0, 0, s * (l / 2 + 0.011)], [0, 0, s * (l / 2 + 0.017)], r * 0.217, r * 0.217, 10)
  }
}
function drape(m: Finish, w: number, d: number, h: number) {
  const g = new PlaneGeometry(w, 1, 21, 25)
  const a = g.attributes.position
  for (let i = 0; i < a.count; i++) {
    const x = a.getX(i),
      t = 0.5 - a.getY(i),
      v = t * (d + h),
      f = Math.max(0, (v - d) / h)
    const ripple = 0.012 * sin(x * 87 + t * 4) + 0.006 * sin(x * 172 - t)
    const y = 0.004 + (0.012 + ripple) * (0.27 + 0.52 * cos(5 * t + x * 11)) - (v > d ? v - d : 0)
    a.setXYZ(i, x + 0.024 * f * sin(4 * t + x * 3), y, Math.min(d, v) + f * (ripple + 0.018 * sin(t * 6)))
  }
  g.computeVertexNormals()
  mesh(m, g, zero, undefined, [w, d + h])
}
function stationProps(machine: Machine) {
  const id = machine.index,
    color = thread[id - 1]
  // Gooseneck work light and the upper thread guide.
  disk(aged, -0.42, 0.827, -0.213, 0.054, 0.034)
  wire(
    aged,
    [
      [-0.42, 0.844, -0.213],
      [-0.435, 1.11, -0.219],
      [-0.43, 1.303, -0.171],
      [-0.368, 1.342, -0.07],
      [-0.31, 1.291, -0.018],
    ],
    0.011,
    22,
    9,
  )
  at([-0.311, 1.278, -0.018], [0.07, 0, 0.533], () => {
    rod(jade, [0, -0.077, 0], [0, 0.013, 0], 0.074, 0.021, 24, false)
    rod(ivory, [0, -0.075, 0], [0, 0.012, 0], 0.071, 0.021, 24, false)
    oval(id === 2 ? ivory : lit(0xffe1ac, 3.41), [0, -0.059, 0], 0.066, 0.077, 0.066)
    if (id !== 2) light([0, -0.131, 0], 0xffc487, 0.233, [0.047, 0.038, 0.047], 1.65)
  })
  disk(chrome, 0.445, 0.825, -0.22, 0.008, 0.554)
  rod(chrome, [0.273, 1.361, -0.22], [0.584, 1.361, -0.22], 0.004)
  rod(steel, [0.265, 0.929, -0.22], [0.59, 0.929, -0.22], 0.008)
  for (let i = 0; i < 3; i++) {
    const x = 0.3 + i * 0.128
    disk(dark, x, 0.936, -0.22, 0.059, 0.007)
    spool([x, 0.944, -0.22], i === 0 ? color : pick(thread))
    loop(chrome, [x, 1.371, -0.22], 0.008, 0.002, 10)
  }
  const stitch = plain(color, 0.15)
  wire(
    stitch,
    [
      [0.3, 1.09, -0.22],
      [0.3, 1.371, -0.22],
      [0.165, 1.132, -0.016],
      [0.101, 1.099, 0.022],
      [-0.173, 1.016, 0.045],
      [-0.207, 1.05, 0.055],
      [-0.22, 0.901, -0.012],
      [-0.213, 0.863, -0.019],
    ],
    0.0013,
    32,
    5,
  )
  disk(chrome, 0.165, 1.06, -0.019, 0.005, 0.08)
  disk(chrome, 0.101, 1.062, 0.021, 0.004, 0.042)
  for (let i = 0; i < 5; i++)
    spool([0.516 + (i % 2) * 0.092, 0.826, 0.002 + Math.floor(i / 2) * 0.094], pick(thread), rand(0.47, 0.74))
  at([-0.209, 0.853, -0.038], 0, () =>
    drape(id === 3 ? jacquard : cloth(color), 0.312, 0.379, rand(0.186, 0.371)),
  )
  // Brass yard rule, red-headed pins and thread snips.
  box(brass, [0.284, 0.827, 0.305], 0.731, 0.003, 0.025)
  for (let i = 0; i < 73; i++)
    box(black, [-0.073 + i * 0.01, 0.829, 0.3], 0.001, 0.001, i % 5 ? 0.008 : 0.017)
  oval(red, [0.103, 0.847, 0.173], 0.131, 0.076, 0.095)
  for (let i = 0; i < 10; i++) {
    const x = 0.105 + rand(-0.045, 0.045),
      z = 0.174 + rand(-0.021, 0.021)
    rod(chrome, [0.1, 0.836, 0.173], [x, 0.91, z], 0.001, 0.001, 5)
    oval(pick([red, gold, jade, ivory]), [x, 0.914, z], 0.009, 0.009, 0.009, 6)
  }
  at([0.286, 0.832, 0.17], [-half, 0, -0.247], () => {
    for (const s of sides) {
      loop(ink, [0.085, s * 0.022, 0], 0.019, 0.004, 15)
      ribbon(chrome, [0.07, s * 0.019, 0], [-0.117, -s * 0.018, 0.002], 0.011, 0.004)
    }
    screw(0.008, 0, 0.002)
  })
}
function fan() {
  disk(aged, 0, 0.428, 0, 0.084, 0.071)
  disk(aged, 0, 0.011, 0, 0.019, 0.433)
  rod(aged, [0, 0.09, 0], [0, 0.159, 0], 0.089, 0.037, 22)
  moving('workFan', () => {
    disk(jade, 0, -0.081, 0, 0.138, 0.151, 32)
    for (const y of [-0.076, -0.051, 0.039, 0.062]) disk(aged, 0, y, 0, 0.145, 0.009, 30)
    for (let i = 0; i < 3; i++)
      at(zero, (i * tau) / 3, () => {
        at([0.427, 0, 0], [0.179, 0.025, 0], () => {
          soft(mat('metal', 0x879f8f, 0.441), zero, 0.513, 0.018, 0.157, 0.009)
          box(aged, [-0.27, -0.014, 0], 0.188, 0.014, 0.062)
          for (const x of [-0.219, -0.197]) disk(brass, x, -0.019, 0, 0.01, 0.032)
        })
      })
  })
}
function radio() {
  soft(lacquer, zero, 0.333, 0.204, 0.109, 0.012, 2)
  soft(dark, [0, 0, 0.053], 0.317, 0.185, 0.017)
  panel(dial, [0, 0.053, 0.063], 0.289, 0.039)
  for (let i = 0; i < 17; i++) box(rail, [-0.044, -0.079 + i * 0.006, 0.064], 0.208, 0.002, 0.004)
  for (let j = 0; j < 31; j++) box(aged, [-0.145 + j * 0.0067, -0.032, 0.063], 0.002, 0.102, 0.003)
  for (const s of sides) {
    const y = -0.033 + s * 0.029
    rod(chrome, [0.11, y, 0.061], [0.11, y, 0.077], 0.024)
    rod(ink, [0.11, y, 0.077], [0.11, y, 0.083], 0.019)
    box(ivory, [0.109, y + 0.009, 0.084], 0.003, 0.012, 0.003)
    box(ink, [s * 0.125, 0.133, 0], 0.016, 0.076, 0.017)
  }
  box(black, [0, 0.174, 0], 0.268, 0.022, 0.02)
  rod(chrome, [-0.148, 0.104, 0], [-0.343, 0.523, -0.062], 0.004, 0.002)
  oval(chrome, [-0.343, 0.523, -0.062], 0.009)
  for (let i = 0; i < 5; i++)
    box(i === 0 ? red : ivory, [i * 0.025 - 0.066, 0.108, 0.023], 0.021, 0.016, 0.023)
  box(aged, [0, -0.108, 0], 0.278, 0.016, 0.089)
  light([0, 0.043, 0.086], 0xffb853, 0.033, [0.09, 0.014, 0.014], 0.473)
}
function book() {
  soft(jade, [0, -0.005, 0], 0.274, 0.015, 0.341)
  box(ivory, [0, 0.005, 0], 0.265, 0.012, 0.329)
  at([0, 0.012, 0], [-half, 0, 0], () => panel(sheet, zero, 0.26, 0.326))
  for (let i = -7; i <= 7; i++) at([-0.129, 0.004, i * 0.02], 0, () => loop(iron, zero, 0.012, 0.0015, 9))
  at([0.128, 0.019, 0], -0.116, () => {
    rod(ink, [0, 0, -0.081], [0, 0, 0.067], 0.006)
    rod(chrome, [0, 0, 0.067], [0, 0, 0.083], 0.006, 0.001)
    rod(gold, [0, 0, -0.08], [0, 0, -0.065], 0.007)
  })
}
function pressing() {
  at([32.944, 0, -1.496], 0, () => {
    soft(oak, [0, 0.794, 0], 1.062, 0.041, 0.816)
    box(mat('oilcloth', 0xb9a593, 0.81), [0, 0.842, 0], 1.053, 0.059, 0.8)
    solid([0, 0, 0], 1.06, 0.816)
    for (const s of sides)
      for (const f of sides)
        ribbon(grey, [s * 0.421, 0.011, f * 0.333], [-s * 0.417, 0.789, f * 0.337], 0.038, 0.04)
    at([0.271, 0.873, -0.336], 0, () => drape(cloth(0x7d8d91), 0.329, 0.766, 0.57))
    for (let i = 0; i < 7; i++)
      soft(cloth(pick(thread)), [-0.281 + i * 0.003, 0.894 + 0.044 * i, -0.193], 0.37, 0.044, 0.274, 0.02)
    wire(
      cord,
      [
        [0.091, 0.928, 0.22],
        [0.234, 1.191, 0.03],
        [0.415, 1.416, -0.213],
        [0.476, 0.919, -0.318],
        [0.509, 0.14, -0.495],
        [0.478, 0.043, -1.424],
      ],
      0.007,
      26,
    )
    disk(rail, 0.407, 0.839, -0.21, 0.007, 0.614)
  })
}
function flatIron() {
  const path = new Shape()
  path.moveTo(-0.148, 0)
  path.quadraticCurveTo(-0.061, -0.074, 0.125, -0.071)
  path.lineTo(0.125, 0.071)
  path.quadraticCurveTo(-0.068, 0.078, -0.148, 0)
  at([0, -0.093, 0], [-half, 0, 0], () => {
    for (const i of [0, 1])
      mesh(
        i ? chrome : dark,
        new ExtrudeGeometry(path, {
          depth: i ? 0.046 : 0.008,
          bevelThickness: 0.008,
          bevelSize: 0.006,
          bevelSegments: 2,
        }),
        [0, 0, i ? 0.023 : 0],
      )
  })
  wire(
    ink,
    [
      [-0.065, -0.01, 0],
      [-0.045, 0.059, 0],
      [0.063, 0.064, 0],
      [0.107, -0.012, 0],
    ],
    0.018,
    18,
    12,
  )
  disk(ink, 0.027, -0.016, 0, 0.029, 0.022)
  disk(ivory, 0.027, 0.006, 0, 0.026, 0.004)
  oval(red, [0.092, -0.02, 0.055], 0.013, 0.011, 0.008)
}

function windowBay(w: number, warm: boolean) {
  samples(w, warm ? -1 : 1)
  const glow = warm ? 0xffbe75 : 0xa1d1d8
  const glass = { ...mat('glass', glow, 0.7, 0.57), glow: warm ? 0.339 : 0.285, flat: true }
  box(ink, [0, 0, 0.014], w, 1.518, 0.082)
  for (const s of sides) {
    box(aged, [0, s * 0.746, 0.117], w + 0.063, 0.062, 0.174)
    box(aged, [(s * w) / 2, 0, 0.079], 0.068, 1.569, 0.152)
  }
  box(pine, [0, -0.762, 0.124], w + 0.15, 0.065, 0.252)
  for (let i = 0; i < 4; i++) {
    const x = ((i - 1.5) * w) / 4
    for (let j = 0; j < 3; j++)
      panel({ ...glass, glow: glass.glow * rand(0.28, 1.16) }, [x, (j - 1) * 0.486, 0.062], w / 4, 0.485)
    box(aged, [x + w / 8, 0, 0.089], 0.041, 1.459, 0.065)
  }
  for (const s of sides) box(aged, [0, s * 0.246, 0.093], w, 0.036, 0.048)
  for (let x = -w / 2 + 0.08; x < w / 2; x += 0.103)
    rod(iron, [x, -0.737, 0.156], [x, 0.731, 0.156], 0.007, 0.007, 6)
  for (const y of [-0.5, 0.016, 0.089, 0.56]) box(rail, [0, y, 0.154], w, 0.017, 0.029)
  light([0, 0.144, 0.228], glow, 1.39, [w * 0.41, 0.49, 0.097], 3.967)
  for (let i = 0; i < 5; i++)
    spool([w * 0.111 + i * 0.083, -0.729, 0.164], pick(thread), rand(0.48, 0.93), false)
}
function shelving(w: number, mode: number) {
  const height = 2.312
  solid([0, 0, 0.264], w, 0.528)
  for (const s of sides)
    for (const z of [0.035, 0.486]) {
      box(aged, [(s * w) / 2, height / 2, z], 0.037, height, 0.055)
      box(iron, [(s * w) / 2, height / 2, z], 0.06, height, 0.019)
    }
  for (let j = 0; j < 6; j++) {
    const y = 0.146 + j * 0.421
    box(lacquer, [0, y, 0.257], w, 0.035, 0.504)
    box(aged, [0, y - 0.027, 0.494], w, 0.042, 0.035)
    if (j === 0 || j === 5) {
      for (let k = 0; k < 3; k++)
        carton([(k - 1) * w * 0.318, y + 0.018, 0.291], w * 0.295, rand(0.235, 0.361), 0.368)
    } else if ((j + mode) % 3 === 0) {
      for (let k = 0; k < 12; k++)
        spool([((k - 5.5) * w) / 12, y + 0.019, 0.347], pick(thread), rand(1.03, 1.32), false)
      for (let k = 0; k < 9; k++)
        spool([((k - 4) * w) / 9, y + 0.019, 0.114], pick(thread), rand(1.47, 1.89), false)
    } else if ((j + mode) % 3 === 1) {
      for (let k = 0; k < 6; k++)
        for (let level = 0; level < 2; level++)
          at([((k - 2.5) * w) / 6, y + 0.119 + 0.183 * level, 0.284], rand(-0.086, 0.086), () =>
            clothRoll((k + level) % 5 ? cloth(pick(thread)) : jacquard, rand(0.397, 0.57), 0.089),
          )
    } else {
      for (let k = 0; k < 3; k++)
        for (let i = 0; i < rand(3, 7); i++)
          at(
            [((k - 1) * w) / 3, y + 0.045 + 0.051 * i, 0.287 + rand(-0.043, 0.043)],
            rand(-0.097, 0.092),
            () => soft(cloth(pick(thread)), zero, w * 0.291, 0.052, 0.314, 0.023),
          )
    }
  }
}
function walls() {
  const wall = { ...mat('stucco', 0xeee0c7, 2.39), density: 26 },
    lower = { ...mat('jade', 0x98b5a6, 1.616), density: 26 }
  const floor = { ...mat('floor', 0xc9c2ad, 1.8, 0.47), density: 48 }
  at([30.85, 0, 0], [-half, 0, 0], () => panel(floor, zero, 7.9, 6.1))
  box(wall, [30.85, 3.31, 0], 8.111, 0.14, 6.26)
  for (const s of sides) {
    at([30.85, 0, s * 3.05], s === 1 ? pi : 0, () => {
      box(wall, [0, 1.62, -0.083], 8.064, 3.24, 0.166, true)
      box(lower, [0, 0.595, 0.012], 7.894, 1.19, 0.021)
      box(aged, [0, 1.18, 0.032], 7.894, 0.033, 0.036)
      box(iron, [0, 0.072, 0.02], 7.894, 0.145, 0.066)
      at([s * 1.146, 1.917, 0], 0, () => windowBay(1.123, s === 1))
      at([-s * 1.791, 1.935, 0], 0, () => windowBay(1.567, s < 0))
      at([-s * 0.213, 0, 0.037], 0, () => shelving(1.434, s))
      at([s * 2.377, 0, 0.045], 0, () => shelving(1.237, -s))
      downpipe(-3.553, 0.093, 0.046, aged, 3.24)
      fusebox(-3.207, 1.622)
      for (let i = 0; i < 5; i++)
        wire(
          pick([cord, grey, iron]),
          [
            [-3.948, 2.94 - i * 0.044, 0.083],
            [-2.31, 2.8 - i * 0.036, 0.193],
            [-0.04, 2.968 - i * 0.038, 0.127],
            [1.67, 2.614 - i * 0.024, 0.187],
            [3.94, 2.818 - i * 0.042, 0.073],
          ],
          0.008,
          31,
        )
    })
    const end = s === 1,
      opening = end ? 0.64 : 0.84,
      h = end ? 2.8 : 2.4
    at([end ? 34.8 : 26.9, 0, 0], -s * half, () => {
      for (const d of sides) {
        const x = (d * (3.05 + opening)) / 2
        box(wall, [x, 1.62, -0.067], 3.05 - opening, 3.24, 0.134, true)
        box(lower, [x, 0.595, 0.011], 3.05 - opening, 1.19, 0.022)
        box(lacquer, [d * (opening + 0.051), h / 2, 0.018], 0.102, h, 0.177)
        box(aged, [x, 0.054, 0.025], 3.05 - opening, 0.107, 0.068)
      }
      box(lacquer, [0, h + 0.05, 0.022], 2 * opening + 0.216, 0.1, 0.167)
      box(wall, [0, (3.24 + h) / 2, -0.071], 2 * opening, 3.24 - h, 0.142)
      if (!end) {
        box(lacquer, [0, 2.783, 0.036], 1.504, 0.401, 0.072)
        panel(company, [0, 2.783, 0.074], 1.453, 0.362)
        at([-2.237, 0.916, 0.08], 0, () => shrine(zero))
        panel(calendar, [1.931, 1.629, 0.013], 0.467, 0.586)
      } else {
        at([1.534, 1.838, 0.018], [0, 0, -0.031], () => panel(pattern, zero, 0.767, 0.758))
        at([-1.725, 2.003, 0.108], 0, () => {
          rod(ink, [0, 0, -0.112], [0, 0, 0], 0.257, 0.257, 48)
          mesh(clock, new CircleGeometry(0.235, 48), [0, 0, 0.004])
          ribbon(black, zero, [-0.045, -0.106, 0.006], 0.012, 0.006)
          ribbon(black, zero, [0, 0.183, 0.006], 0.007, 0.006)
          screw(0, 0, 0.006, 0.014)
        })
        panel(order, [-1.68, 1.412, 0.012], 0.433, 0.433)
      }
    })
  }
  for (const x of [27.454, 30.178, 33.492]) {
    box(wall, [x, 3.111, 0], 0.231, 0.254, 6.117)
    for (const s of sides) box(lower, [x, 1.522, 2.998 * s], 0.223, 3.045, 0.142)
  }
}
function clutter() {
  const w = 32.731
  box(aged, [w, 0.994, 1.317], 0.041, 1.988, 0.044)
  box(rail, [w, 0.018, 1.31], 0.465, 0.033, 0.351, true)
  box(lacquer, [w, 1.454, 1.294], 0.468, 0.626, 0.041)
  at([w, 1.454, 1.272], pi, () => panel(rates, zero, 0.42, 0.569))
  box(chrome, [w, 1.74, 1.268], 0.116, 0.049, 0.024)

  for (const s of sides) {
    if (s === -1) {
      crate([33.142, 0, s * 2.421], 0.61, 0.421)
      carton([33.145, 0.426, s * 2.436], 0.543, 0.379, 0.441)
    }
    carton([32.512, 0, s * 2.525], 0.421, 0.316, 0.368)
    bucket(28.023, s * 2.054, 0.175, 0, 0x978054)
    for (let i = 0; i < 8; i++)
      at(
        [28.201 + (i % 4) * 0.182, 0.594, s * (2.153 + Math.floor(i / 4) * 0.181)],
        [rand(-0.11, 0.087), rand(-0.053, 0.082), rand(-0.09, 0.09)],
        () => {
          at(zero, [half, 0, 0], () => clothRoll(cloth(pick(thread)), 1.164, 0.078))
        },
      )
    solid([28.451, 0, 2.444 * s], 1.033, 0.826)
    solid([33.025, 0, 2.465 * s], 1.302, 0.718)
  }
  for (let i = 0; i < 121; i++) {
    const x = rand(27.36, 34.401),
      z = pick([-1, 1]) * rand(0.326, 2.653)
    at([x, rand(0.002, 0.005), z], [-half, rand(-pi, pi), 0], () => {
      panel(cloth(pick(thread)), zero, rand(0.009, 0.058), rand(0.016, 0.184))
    })
  }
}
function fixtures() {
  for (const s of sides) {
    for (const x of [28.749, 31.571]) {
      for (const dx of [-0.51, 0.51]) rod(rail, [x + dx, 3.238, s * 1.408], [x + dx, 2.541, s * 1.408], 0.005)
      strip([x, 2.468, s * 1.408], 1.263, 1.527, s < 0 ? 0xbbdfd8 : 0xf7e4bc)
      light([x, 1.278, s * 1.165], s < 0 ? 0xa2bbc1 : 0xffdbb6, 0.199, [0.472, 0.229, 0.397], 1.98)
    }
    bulb([33.453, 3.015, s * 1.709], 0.531, 0.553)
    strip([27.315, 2.612, s * 1.468], 0.952, 0.914, 0xf6c585, half)
    light([31.029, 1.547, s * 2.263], 0xffcb95, 0.237, [0.501, 0.254, 0.263], 2.191)
  }
}
export function workshop() {
  area(12, () => {
    at([0, storey, -40.92], 0, () => {
      walls()
      pressing()
      clutter()
      fixtures()
      overhead()
      at([33.226, 0, 2.378], -pi + 0.463, dummy)
      at([34.659, 0.816, -1.745], -half, supper)
    })
    for (const machine of machines)
      at(machine.origin, machine.yaw, () => {
        stand(machine)
        joinery()
        body(machine)
        stationProps(machine)
      })
    at(workProps.radio, pi, radio)
    at(workProps.fan, 0, fan)
    at(workProps.ledger, -0.065, book)
    at(workProps.iron, 0.106, flatIron)
  })
}

// A canvas-covered fitting dummy on a turned wooden stand. The taper and
// flattened sections describe the stiff dress form under the pinned skirt.
function dummy() {
  const canvas = mat('stucco', 0xe4c593, 0.371, 0.13)
  disk(lacquer, 0, 0.011, 0, 0.229, 0.04, 30)
  rod(oak, [0, 0.051, 0], [0, 0.164, 0], 0.091, 0.03, 23)
  disk(lacquer, 0, 0.16, 0, 0.026, 0.917, 22)
  for (const y of [0.164, 0.226, 0.591, 0.639]) disk(brass, 0, y, 0, 0.034, 0.021)
  const profile = [
    [0.717, 0.152, 0.108],
    [0.774, 0.183, 0.127],
    [0.876, 0.181, 0.129],
    [0.98, 0.134, 0.103],
    [1.037, 0.12, 0.089],
    [1.11, 0.137, 0.094],
    [1.204, 0.164, 0.12],
    [1.267, 0.177, 0.116],
    [1.32, 0.187, 0.091],
    [1.347, 0.195, 0.079],
    [1.377, 0.172, 0.069],
    [1.41, 0.089, 0.067],
    [1.42, 0.059, 0.052],
    [1.49, 0.057, 0.053],
  ]
  const form = new PlaneGeometry(1, 1, 48, profile.length - 1)
  const p = form.attributes.position
  for (let i = 0; i < p.count; i++) {
    const [y, w, d] = profile[Math.floor(i / 49)]
    const a = (tau * (i % 49)) / 48
    p.setXYZ(i, w * sin(a), y, d * cos(a))
  }
  form.setIndex(Array.from(form.index!.array).reverse())
  form.computeVertexNormals()
  mesh(canvas, form, zero, undefined, [0.962, 0.829])
  for (let j = 0; j < 6; j++) {
    const angle = (j * pi) / 3
    wire(
      oak,
      profile.map(([y, w, d]): XYZ => [(w + 0.001) * sin(angle), y, (d + 0.001) * cos(angle)]),
      0.0017,
      32,
      5,
    )
  }
  disk(lacquer, 0, 1.487, 0, 0.063, 0.026, 28)
  oval(oak, [0, 1.539, 0], 0.072, 0.087, 0.072, 19)
  const g = new PlaneGeometry(1, 1, 64, 16)
  const q = g.attributes.position
  for (let i = 0; i < q.count; i++) {
    const a = (Math.PI * 1.73 * (i % 65)) / 64 + 0.41,
      t = Math.floor(i / 65) / 16
    const fold = (0.011 * sin(11 * a) + 0.014 * cos(17 * a + t) + 0.019 * cos(4 * a + 2 * t)) * t
    q.setXYZ(
      i,
      (0.151 + 0.141 * t + fold) * sin(a),
      1.04 - t * (0.606 + 0.028 * sin(a * 9)),
      (0.105 + 0.137 * t + fold) * cos(a),
    )
  }
  g.computeVertexNormals()
  const inner = g.clone()
  inner.setIndex(Array.from(g.index!.array).reverse())
  inner.computeVertexNormals()
  for (const geo of [g, inner]) mesh(jacquard, geo, zero, undefined, [1.24, 0.669])
  const tape: XYZ[] = [
    [-0.134, 0.998, 0.146],
    [-0.082, 1.23, 0.126],
    [-0.076, 1.387, 0.09],
    [-0.061, 1.438, -0.066],
    [0.061, 1.438, -0.066],
    [0.079, 1.37, 0.089],
    [0.101, 1.211, 0.141],
    [0.08, 0.78, 0.201],
  ]
  for (let i = 1; i < tape.length; i++) ribbon(gold, tape[i - 1], tape[i], 0.021, 0.003)
  for (let i = 0; i < 24; i++)
    box(
      ink,
      [0.101 - (0.021 * i) / 24, 1.21 - (0.43 * i) / 24, 0.144 + (0.061 * i) / 24],
      i % 5 ? 0.008 : 0.016,
      0.002,
      0.003,
    )
}

// The corner left for dinner, with a tiered enamel lunch carrier and a
// vacuum flask. Its table is suspended from brackets on the back wall.
function supper() {
  box(oak, zero, 1.056, 0.038, 0.254)
  for (const s of sides) {
    box(rail, [s * 0.36, -0.109, -0.1], 0.035, 0.194, 0.041)
    ribbon(aged, [s * 0.36, -0.196, -0.109], [s * 0.36, -0.022, 0.096], 0.024, 0.032)
  }
  at([-0.335, 0.021, 0], 0, () => {
    const ruby = plain(0xaa3022, 0.56)
    disk(ruby, 0, 0, 0, 0.082, 0.289, 24)
    for (const y of [0, 0.023, 0.263, 0.28]) disk(gold, 0, y, 0, 0.084, 0.006, 28)
    rod(chrome, [0, 0.29, 0], [0, 0.34, 0], 0.081, 0.036, 28)
    disk(red, 0, 0.336, 0, 0.044, 0.071)
    disk(ivory, 0, 0.405, 0, 0.043, 0.008)
    wire(
      ruby,
      [
        [0.073, 0.043, 0],
        [0.117, 0.068, 0],
        [0.13, 0.227, 0],
        [0.077, 0.261, 0],
      ],
      0.012,
      19,
    )
    for (let i = 0; i < 8; i++)
      at(zero, (i * pi) / 4, () => {
        oval(gold, [0, 0.156, 0.081], 0.017, 0.064, 0.006, 8)
        oval(ivory, [0, 0.113, 0.081], 0.017, 0.017, 0.007, 8)
      })
  })
  at([0.306, 0.022, 0], 0, () => {
    for (let i = 0; i < 3; i++) {
      disk(ivory, 0, i * 0.067, 0, 0.093, 0.069, 24)
      disk(jade, 0, i * 0.067 + 0.06, 0, 0.095, 0.007, 24)
    }
    disk(grey, 0, 0.204, 0, 0.096, 0.016)
    for (const s of sides) box(chrome, [s * 0.098, 0.118, 0], 0.009, 0.23, 0.014)
    wire(
      ink,
      [
        [-0.097, 0.221, 0],
        [-0.064, 0.264, 0],
        [0.064, 0.264, 0],
        [0.097, 0.221, 0],
      ],
      0.007,
      12,
    )
  })
  for (const x of [-0.111, 0.066]) {
    disk(ivory, x, 0.022, 0, 0.051, 0.101, 22)
    disk(red, x, 0.12, 0, 0.053, 0.007, 22)
    disk(lacquer, x, 0.127, 0, 0.046, 0.001, 22)
    loop(ivory, [x + 0.053, 0.074, 0], 0.029, 0.008)
  }
  light([0, 0.45, 0.179], 0xffcb80, 0.172, [0.269, 0.059, 0.044], 1.312)
}
function overhead() {
  for (const s of sides) {
    const z = 2.024 * s
    for (const x of [27.44, 30.186, 33.46, 34.716]) {
      box(aged, [x, 2.901, z], 0.062, 0.044, 0.493)
      for (const f of sides) disk(rail, x, 2.874, z + f * 0.211, 0.009, 0.35)
    }
    for (let i = 0; i < 5; i++) {
      const skin = pick([aged, rail, chrome, cord])
      const d = z + 0.071 * i - 0.14,
        r = rand(0.012, 0.033)
      rod(skin, [26.91, 2.953, d], [34.792, 2.953, d], r)
      for (const x of [27.41, 29.701, 31.616, 33.34])
        rod(skin, [x, 2.953, d], [x + 0.071, 2.953, d], r + 0.009)
    }
    for (let i = 0; i < 5; i++) {
      const d = z - 0.123 * i * s
      wire(
        pick([cord, dark, rail]),
        [
          [26.933, 2.909, d],
          [28.915, rand(2.624, 2.875), d + 0.033],
          [30.183, 2.906, d],
          [31.68, rand(2.651, 2.825), d - 0.073],
          [33.436, 2.911, d],
          [34.771, 2.87, d + 0.06],
        ],
        0.008,
        48,
        6,
      )
    }
    for (const x of [28.749, 31.571]) {
      wire(
        cord,
        [
          [x, 2.513, s * 1.406],
          [x - 0.066, 2.736, s * 1.404],
          [x + 0.08, 2.801, s * 1.641],
          [x, 2.933, z],
        ],
        0.007,
        14,
      )
      for (const dx of [-0.514, 0.512]) {
        disk(iron, x + dx, 2.515, s * 1.408, 0.027, 0.061)
        disk(aged, x + dx, 3.205, s * 1.408, 0.042, 0.038)
      }
    }
  }
}

// Finished shirts on bent wire hangers. The unpressed sleeves crumple as
// the cloth comes off the shoulders, casting irregular spots on the glass.
function samples(w: number, side: number) {
  const y = 0.637
  rod(steel, [-w * 0.48, y, 0.319], [w * 0.48, y, 0.319], 0.012)
  for (const s of sides) rod(iron, [s * w * 0.46, y, 0.141], [s * w * 0.46, y, 0.334], 0.009)
  for (let i = 0; i < 3; i++) {
    const x = side * (w / 2 - 0.144 - i * 0.157)
    at([x, y, 0.319], side * (0.696 + i * 0.221), () => {
      wire(
        rail,
        [
          [0.026, -0.016, 0],
          [0.017, 0.022, 0],
          [-0.014, 0.024, 0],
          [0, -0.046, 0],
          [-0.195, -0.149, 0],
          [0.192, -0.149, 0],
          [0, -0.046, 0],
        ],
        0.0023,
        25,
        6,
      )
      const m = i === 2 ? jacquard : cloth(pick(thread)),
        length = rand(0.489, 0.789)
      const g = new PlaneGeometry(1, 1, 18, 21)
      const p = g.attributes.position
      for (let j = 0; j < p.count; j++) {
        const u = p.getX(j),
          t = 0.5 - p.getY(j)
        const sleeves = t < 0.231 || (t < 0.297 && Math.abs(u) > 0.378)
        const cut = t < 0.038 ? 0.376 : sleeves ? 0.516 : 0.337
        const shift = Math.abs(u) * (sleeves ? 0.21 : 0.042)
        p.setXYZ(
          j,
          u * cut + 0.014 * sin(7 * t + i),
          -0.066 - t * length - shift,
          0.011 * sin(28 * u + 4 * t) + 0.025 * sin(7 * u + 2 * t),
        )
      }
      g.computeVertexNormals()
      const back = g.clone()
      back.setIndex(Array.from(g.index!.array).reverse())
      back.computeVertexNormals()
      for (const line of [g, back]) mesh(m, line, zero, undefined, [0.447, length])
      for (const s of sides) ribbon(ivory, [0, -0.121, 0.009], [s * 0.044, -0.087, 0.004], 0.019, 0.006)
      for (let j = 0; j < 4; j++) oval(ivory, [0.004, -0.158 - j * 0.078, 0.032], 0.009, 0.009, 0.006, 6)
    })
  }
}

function joinery() {
  // Rakers, span braces and clamps for the cast-iron base.
  for (const s of sides)
    at([s * 0.534, 0, 0], half, () => {
      for (const f of sides) {
        wire(
          dark,
          [
            [f * 0.189, 0.687, 0],
            [f * 0.069, 0.657, 0],
            [f * 0.039, 0.568, 0],
            [f * 0.111, 0.534, 0],
            [f * 0.135, 0.594, 0],
            [f * 0.095, 0.603, 0],
          ],
          0.009,
          23,
        )
        wire(
          dark,
          [
            [f * 0.208, 0.212, 0],
            [f * 0.184, 0.139, 0],
            [f * 0.142, 0.089, 0],
            [f * 0.081, 0.131, 0],
            [f * 0.121, 0.162, 0],
          ],
          0.009,
          21,
        )
        for (const y of [0.211, 0.489, 0.699]) {
          rod(iron, [f * 0.189, y, -0.034], [f * 0.189, y, 0.034], 0.009, 0.009, 7)
          screw(f * 0.189, y, 0.035, 0.011)
        }
        at([f * 0.068, 0.444, 0.023], 0, () => loop(brass, zero, 0.009, 0.002, 9))
      }
    })
  for (const x of [-0.644, 0.651]) {
    for (const z of [-0.276, 0.266]) {
      at([x, 0.826, z], [-half, 0, 0], () => screw(0, 0, 0, 0.006))
    }
  }
  // Stitched edge guides in the cast bed.
  for (const s of sides) {
    at([0.022, 0.852, s * 0.084 - 0.019], [-half, 0, 0], () => panel(trim, zero, 0.462, 0.021))
    for (const f of sides) {
      const x = f * 0.261,
        z = s * 0.078 - 0.019
      for (const r of [0.007, 0.012]) at([x, 0.852, z], [-half, 0, 0], () => loop(gold, zero, r, 0.00091, 13))
    }
  }
  for (let i = 0; i < 6; i++) {
    rod(gold, [-0.238, 0.945 + i * 0.012, 0.026], [-0.198, 0.945 + i * 0.012, 0.026], 0.0012, 0.0012, 6)
  }
}
