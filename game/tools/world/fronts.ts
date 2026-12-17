import { label, repair, wrap, changeTray } from './neighbourhood'
import { threshold, provisions } from './remnants'
import { doorstep, sill } from './patina'
import { detail } from './geometry'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import {
  at,
  mesh,
  box,
  light,
  mat,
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
} from './geometry'
import {
  awning,
  blade,
  black,
  brass,
  bulb,
  cabinet,
  carton,
  concrete,
  crate,
  downpipe,
  enamel,
  grey,
  iron,
  paint,
  paper,
  pine,
  rim,
  scarlet,
  sign,
  steel,
  stool,
  strip,
  verdigris,
  type Label,
} from './fixtures'

function bottle(x: number, y: number, z: number, h: number) {
  const m = mat('sheet', pick([0x492e13, 0x362511, 0x1c3918, 0x231f10, 0x33472a]), 0.26, 0.99)
  const r = h * 0.134
  rod(m, [x, y, z], [x, y + h * 0.61, z], r, r, 10)
  rod(m, [x, y + h * 0.61, z], [x, y + h * 0.73, z], r, r * 0.44, 10)
  rod(m, [x, y + h * 0.73, z], [x, y + h * 0.95, z], r * 0.44, r * 0.39, 10)
  rod(scarlet, [x, y + h * 0.95, z], [x, y + h, z], r * 0.47)
  wrap(
    label(18 + (Math.abs(Math.round(x * 10)) % 6)),
    [x, y + h * 0.315, z],
    r * 1.023,
    h * 0.43,
    0.24 * Math.cos(x * 13),
  )
}
function stock(x: number, y: number, z: number, id: number) {
  at([x, y, z], x * 0.39, () => {
    const m = label(12 + (id % 6))
    wrap(m, [0, 0.0675, 0], 0.052, 0.129, Math.sin(32 * x) * 0.24)
    for (let yy of [0.006, 0.13]) rod(rim, [0, yy, 0], [0, yy + 0.006, 0], 0.053, 0.053, 12)
  })
}
export function store() {
  // Three-sided, recessed shop. The protruding forms parallax against the packed shelves.
  box(pine, [0, 0.04, -0.61], 3.6, 0.08, 1.55)
  for (let s of sides) {
    box(enamel, [s * 1.75, 1.52, -0.78], 0.15, 3.2, 1.62)
    box(grey, [s * 1.64, 1.4, 0.008], 0.099, 2.75, 0.16)
    for (let j = 0; j < 4; j++) box(steel, [s * (1.618 - j * 0.024), 1.15, 0.113], 0.013, 2.34, 0.107)
    sign(s > 0 ? 'lucky2' : 'lucky3', [s * 1.658, 1.42, 0.169], 0.124, 1.55)
  }
  box(paint, [0, 2.875, -0.692], 3.66, 0.958, 1.612)
  box(pine, [0, 2.412, -1.406], 3.575, 0.244, 0.31)
  cabinet('grocer', [0, 2.49, 0.123], 3.145, 0.504, 0.37)
  box(pine, [0, 1.16, -1.385], 3.42, 2.41, 0.13)
  panel(print('shelves', 0.32), [0, 1.202, -1.314], 3.29, 2.125)
  for (const y of [0.145, 0.483, 0.812, 1.135, 1.532, 1.881, 2.238])
    box(verdigris, [0, y, -1.261], 3.36, 0.035, 0.118)
  for (let x of [-1.575, -0.556, 0.716, 1.598]) box(pine, [x, 1.169, -1.239], 0.037, 2.31, 0.13)
  for (let s of sides)
    at([s * 1.641, 1.18, -0.822], (-s * pi) / 2, () =>
      panel(print('shelves', 0.21, [s < 0 ? 0 : 0.6, 0, 0.4, 1]), [0, 0, 0], 1.43, 2.05),
    )
  strip([0.4, 2.32, -0.534], 1.26, 1.64, 0xffd49c)
  bulb([-0.938, 2.013, 0.14], 0.449, 1.24)
  box(mat('wood', 0x96725a, 0.9), [0, 0.465, -0.034], 3.15, 0.852, 0.59, true)
  box(pine, [0, 0.91, -0.018], 3.28, 0.081, 0.67)
  for (let x = -1.45; x < 1.54; x += 0.47) box(pine, [x, 0.467, 0.272], 0.051, 0.83, 0.04)
  cabinet('ad', [-0.33, 0.491, 0.314], 1.18, 0.633, 0.035, 0.038)
  paper(0, [0.67, 0.498, 0.3], 0.642, 0.75, 0.032)
  for (let i = 0; i < 7; i++) bottle(-1.414 + i * 0.096, 0.952, 0.163, rand(0.209, 0.294))
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4 - i; j++) stock(-0.52 + j * 0.112 + i * 0.056, 0.952 + i * 0.136, 0.081, j + i)
  for (let i = 0; i < 3; i++) {
    const x = 0.44 + i * 0.199
    rod(mat('wood', 0xaa7254, 0.38, 0.78), [x, 0.965, 0.127], [x, 1.171, 0.127], 0.089)
    rod(mat('flake', 0xbe331a, 0.56), [x, 1.158, 0.127], [x, 1.21, 0.127], 0.092)
  }
  detail(997, provisions)
  changeTray()
  // 12-inch CRT, rabbit ears, radio dial.
  box(pine, [1.25, 1.144, -0.015], 0.519, 0.39, 0.414)
  box(black, [1.214, 1.156, 0.2], 0.38, 0.316, 0.025)
  mesh(
    { ...plain(0xedeefe, 0.66), tex: 'crt', glow: 1.05 },
    new RoundedBoxGeometry(0.352, 0.273, 0.099, 4, 0.047),
    [1.211, 1.154, 0.184],
  )
  for (let i = 0; i < 2; i++) {
    rod(grey, [1.452, 1.26 - i * 0.081, 0.204], [1.452, 1.26 - i * 0.081, 0.24], 0.03)
    rod(iron, [1.25, 1.355, -0.032], [1.25 + (i - 0.5) * 0.44, 1.655, -0.032], 0.003)
  }
  for (let i = 0; i < 9; i++) box(black, [1.454, 1.012 + i * 0.012, 0.196], 0.064, 0.007, 0.009)
  light([1.23, 1.115, 0.289], 0x7ec4ff, 0.165, [0.26, 0.256, 0.04], 1.05)
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 4; i++)
      at(
        [0.841 + j * 0.173, 2.187 - i * 0.162, 0.145 + rand(0.03, 0.075)],
        [0.06, rand(-0.35, 0.35), rand(-0.09, 0.09)],
        () => {
          box(scarlet, [0, 0, 0], 0.134, 0.17, 0.027)
          panel(print('shelves', 0.078, [0.03 + 0.09 * j, 0.556, 0.092, 0.134]), [0, 0, 0.017], 0.132, 0.164)
        },
      )
  }
  for (let k = 0; k < 2; k++) crate([1.223, 0.295 * k + 0.012, 0.54])
  for (let i = 0; i < 5; i++) bottle(1.066 + i * 0.077, 0.548, 0.53, rand(0.216, 0.273))
  carton([-0.986, 0.012, 0.51])
  carton([-1.08, 0.332, 0.5], 0.405, 0.271)
  stool(0.613, 0.531)
  solid([1.19, 0, 0.513], 0.52, 0.37)
  solid([0.619, 0, 0.516], 0.347, 0.36)
  solid([-1.05, 0, 0.49], 0.56, 0.36)
  blade('store', 1.578, 2.082, 0.371, 1.361, 1.44, 0xff581e, 0.502)
  awning(3.528, 2.935, 0.709)
}
export function dentist() {
  box(enamel, [0, 1.6, -0.099], 3.226, 3.32, 0.203)
  box(mat('shutter', 0x8a9792, 1.984, 0.52), [0, 1.115, 0.026], 2.49, 2.23, 0.058)
  for (let s of sides) {
    box(iron, [s * 1.265, 1.126, 0.074], 0.088, 2.246, 0.159)
    box(steel, [s * 1.253, 1.126, 0.17], 0.04, 2.246, 0.042)
    downpipe(s * 1.553, 0.063, 0.042, steel)
  }
  for (let i = 0; i < 23; i++) box(iron, [0, 0.073 + i * 0.095, 0.063], 2.472, 0.009, 0.015)
  box(steel, [0, 0.041, 0.102], 2.515, 0.077, 0.043)
  cabinet('dentist', [0, 2.365, 0.106], 2.798, 0.534, 0.125)
  cabinet('clinic', [1.432, 1.45, 0.03], 0.169, 1.49, 0, 0.034)
  loopLock()
  strip([0.22, 2.036, 0.298], 1.165, 1.67, 0xd0fff5)
  for (let x of [-0.34, 0.777]) ribbon(steel, [x, 2.105, 0.02], [x, 2.103, 0.34], 0.043, 0.036)
  at([-0.151, 1.345, 0.096], [0, 0, -0.079], () => {
    wire(
      black,
      [
        [-0.287, 0.096, 0],
        [0, 0.371, 0],
        [0.287, 0.096, 0],
      ],
      0.003,
      4,
    )
    cabinet('hours', [0, 0, 0.018], 0.756, 0.233, 0.028, 0.025)
  })
  paper(5, [1.037, 1.634, 0.091], 0.289, 0.411, 0.032)
  blade('tooth', 1.333, 2.029, 0.419, 1.559, 1.93, 0xffd8b1, 1.024)
  wire(
    black,
    [
      [-1.28, 2.04, 0.18],
      [-0.94, 1.828, 0.176],
      [-0.687, 2.07, 0.287],
    ],
    0.011,
  )
}
function loopLock() {
  box(iron, [0, 0.166, 0.118], 0.082, 0.201, 0.076)
  wire(
    brass,
    [
      [-0.042, 0.142, 0.202],
      [-0.036, 0.224, 0.161],
      [0.024, 0.226, 0.16],
      [0.035, 0.132, 0.202],
    ],
    0.009,
  )
  box(brass, [0, 0.119, 0.2], 0.114, 0.086, 0.04)
}
export function gate(index: number, w = 1.087, warm = false, home = index) {
  const m = pick([steel, verdigris, iron, grey])
  box(pine, [0, 1.086, -0.046], w, 2.172, 0.103)
  for (let s of sides) {
    box(iron, [s * (w / 2 + 0.038), 1.096, 0.017], 0.069, 2.192, 0.243)
    box(pine, [s * w * 0.237, 0.556, 0.016], w * 0.382, 0.915, 0.036)
    box(black, [s * w * 0.243, 1.456, 0.016], w * 0.448, 0.836, 0.055)
    box(
      warm ? { ...mat('glass', 0xffcb81, 0.7, 0.42), glow: 1.23 } : mat('glass', 0x293d3f, 0.7, 0.49),
      [s * w * 0.243, 1.456, 0.052],
      w * 0.382,
      0.794,
      0.024,
    )
  }
  box(m, [0, 2.174, 0.078], w + 0.147, 0.093, 0.145)
  box(m, [0, 0.074, 0.122], w, 0.078, 0.084)
  for (let i = 0; i <= 9; i++) {
    const x = w * (i / 9 - 0.5)
    box(m, [x, 1.085, 0.138], 0.022, 2.115, 0.035)
    if (i < 9)
      for (let y of [0.43, 1.34]) {
        for (const s of sides)
          ribbon(m, [x, y + 0.258 * (1 - s), 0.148], [x + w / 9, y + 0.258 * (1 + s), 0.147], 0.015, 0.018)
      }
  }
  for (let y of [0.364, 0.956, 1.015, 1.31, 1.921, 2.1]) box(m, [0, y, 0.155], w, 0.031, 0.046)
  box(m, [w * 0.294, 0.991, 0.17], 0.239, 0.201, 0.048)
  rod(brass, [w * 0.307, 1.029, 0.185], [w * 0.307, 1.029, 0.225], 0.034)
  wire(
    iron,
    [
      [w * 0.404, 0.867, 0.15],
      [w * 0.406, 0.885, 0.231],
      [w * 0.406, 1.132, 0.231],
      [w * 0.404, 1.15, 0.15],
    ],
    0.013,
  )
  detail(109 + home, () => threshold(home, w))
  repair((home % 2 ? -1 : 1) * (w / 2 + 0.175), 0.233 + home * 0.032, 0.236, 0.293, true)
  detail(418 + home, () => doorstep(home, w))
  cabinet(('number' + index) as Label, [-w * 0.5 - 0.218, 1.858, 0.047], 0.194, 0.143, 0.03, 0.037)
  if (warm) light([0.016, 1.41, 0.227], 0xff9f51, 0.618, [0.783, 0.783, 0.042], 2.933)
}
export function windowGrille(p: [number, number, number], w: number, h: number, idx: number) {
  at(p, 0, () => {
    const s = idx % 4,
      t = Math.floor(idx / 4) % 2
    panel(
      print('rooms', [0.48, 0.62, 0.41, 0.71, 0.56, 0.62, 0.52, 0.22][idx], [
        s * 0.25 + 0.008,
        t * 0.5 + 0.014,
        0.234,
        0.472,
      ]),
      [0, 0, 0.028],
      w,
      h,
    )
    for (let side of sides) {
      box(iron, [0, (h * side) / 2, 0.045], w + 0.077, 0.048, 0.103)
      box(iron, [(w * side) / 2, 0, 0.045], 0.044, h + 0.043, 0.103)
    }
    for (let i = 0; i < 12; i++)
      rod(steel, [w * (i / 11 - 0.5), -h * 0.5, 0.142], [w * (i / 11 - 0.5), h * 0.5, 0.142], 0.008)
    for (let y of [-0.48, -0.17, 0.17, 0.48]) box(grey, [0, h * y, 0.138], w + 0.024, 0.027, 0.038)
    detail(810 + idx, () => sill(w, h, idx))
    box(concrete, [0, -h / 2 - 0.048, 0.085], w + 0.195, 0.098, 0.279)
  })
}
