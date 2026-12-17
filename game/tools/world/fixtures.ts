import { detail } from './geometry'
import { tile, cartonTrim, trimShrine, repair } from './neighbourhood'
import { raised } from './raised'
import {
  at,
  box,
  light,
  lit,
  loop,
  mat,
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
  wire,
  type XYZ,
} from './geometry'
import { names } from './labels'

export const concrete = mat('cement', 0xd6d5c7, 2.4),
  mould = mat('stucco', 0xb4b3a1, 2.1),
  paint = mat('jade', 0xbad6ca, 1.7)
export const redWall = mat('flake', 0xbdb49b, 1.8),
  enamel = mat('porcelain', 0xd7ddce, 1.6, 0.48)
export const iron = mat('metal', 0x716657, 0.8, 0.5),
  steel = mat('rust', 0x9c9f95, 1.1, 0.52),
  rim = mat('metal', 0xb6bcb6, 0.8, 0.57)
export const brass = mat('metal', 0xd3a259, 0.55, 0.75),
  copper = mat('rust', 0xaf6e49, 0.5, 0.62),
  black = plain(0x201f1b, 0.25)
export const grey = mat('metal', 0x99a7a6, 0.6, 0.4),
  drain = mat('metal', 0x95988c, 1.3, 0.29),
  pine = mat('wood', 0xeacda3, 0.94)
export const verdigris = mat('sheet', 0xd6fcfb, 0.6, 0.35),
  scarlet = mat('flake', 0xea4930, 0.9, 0.23)
export const rubber = [
  0x292728, 0x181915, 0x15191a, 0x141716, 0x282827, 0x3c3630, 0xa9a58d, 0x393a35, 0x431911,
].map(c => plain(c, 0.28))
export type Label = keyof typeof names
export function sign(name: Label, p: XYZ, w: number, h: number, glow = 0) {
  panel(print('signs', glow, [...names[name]]), p, w, h)
}
export function paper(id: number, p: XYZ, w: number, h: number, turn = 0, glow = 0) {
  at(p, [0, 0, turn], () =>
    panel(
      print('paper', glow, [(id % 4) / 4 + 0.003, Math.floor(id / 4) / 2 + 0.005, 0.244, 0.49]),
      [0, 0, 0],
      w,
      h,
    ),
  )
}
export function cabinet(name: Label, p: XYZ, w: number, h: number, glow: number, depth = 0.072) {
  at(p, 0, () => {
    box(iron, [0, 0, 0], w + 0.033, h + 0.033, depth)
    sign(name, [0, 0, depth / 2 + 0.002], w, h, glow)
    if (name === 'grocer' || name === 'dentist') raised(name, w, h, depth / 2 + 0.002)
    for (const s of sides)
      for (const f of sides)
        rod(
          steel,
          [s * (w / 2 - 0.012), f * (h / 2 - 0.012), depth / 2],
          [s * (w / 2 - 0.012), f * (h / 2 - 0.012), depth / 2 + 0.006],
          0.008,
          0.008,
          6,
        )
  })
}
export function blade(
  name: Label,
  x: number,
  y: number,
  w: number,
  h: number,
  glow: number,
  col: number,
  power: number,
) {
  const distance = w / 2 + 0.145
  for (const s of sides) {
    box(steel, [x, y + s * h * 0.39, distance / 2], 0.044, 0.047, distance)
    box(iron, [x, y + s * h * 0.39, 0.018], 0.095, 0.16, 0.035)
  }
  at([x, y, distance], pi / 2, () => {
    cabinet(name, [0, 0, 0], w, h, glow, 0.118)
    at([0, 0, -0.062], pi, () => sign(name, [0, 0, 0], w, h, glow * 0.95))
    for (const s of sides) {
      box(steel, [s * (w / 2 + 0.008), 0, 0], 0.018, h + 0.04, 0.144)
      light([0, 0, s * 0.087], col, power, [w * 0.98, h * 0.9, 0.032], 3.4)
    }
    wire(
      black,
      [
        [0, h / 2 + 0.005, 0],
        [0.03, h / 2 + 0.1, 0],
        [w / 2 + 0.16, h / 2 + 0.25, 0.05],
      ],
      0.009,
    )
  })
}
export function strip(p: XYZ, len = 1.18, power = 1.55, color = 0xc8fff1, rot: number | XYZ = 0) {
  at(p, rot, () => {
    box(grey, [0, 0.064, 0], len + 0.08, 0.045, 0.12)
    box(iron, [0, 0.084, 0], len * 0.86, 0.036, 0.13)
    for (const s of sides) {
      box(grey, [s * (len * 0.5 + 0.01), 0.026, 0], 0.032, 0.061, 0.071)
      for (const side of sides)
        rod(black, [s * (len * 0.5 - 0.015), 0, 0.03 * side], [s * len * 0.5, 0, 0.03 * side], 0.019)
    }
    for (const side of sides)
      rod(
        lit(color, power > 0 ? 7.5 : 0.07),
        [-len * 0.49, 0, 0.03 * side],
        [len * 0.49, 0, 0.03 * side],
        0.0145,
      )
    if (power) light([0, -0.034, 0], color, power, [len, 0.058, 0.1], 5.4)
  })
}
export function bulb(p: XYZ, drop = 0.4, power = 1, shade = true) {
  at(p, 0, () => {
    rod(black, [0, 0, 0], [0, drop, 0], 0.009)
    rod(iron, [0, 0, 0], [0, 0.084, 0], 0.03)
    if (shade) {
      rod(verdigris, [0, -0.025, 0], [0, 0.062, 0], 0.17, 0.049, 24, false)
      rod(grey, [0, -0.037, 0], [0, -0.023, 0], 0.166, 0.17, 24, false)
    }
    oval(lit(0xffba72, 6), [0, -0.076, 0], 0.087, 0.115, 0.087)
    light([0, -0.14, 0], 0xffad60, power, [0.09, 0.11, 0.09], 4.8)
  })
}
export function valve(p: XYZ, r = 0.077) {
  at(p, 0, () => {
    rod(brass, [0, 0, -0.05], [0, 0, 0.037], 0.025, 0.022, 8)
    rod(steel, [0, 0, 0], [0, 0, 0.09], 0.009)
    loop(scarlet, [0, 0, 0.077], r, 0.009, 16)
    for (let j = 0; j < 3; j++)
      rod(
        scarlet,
        [0, 0, 0.077],
        [r * Math.sin((j * 2 * pi) / 3), r * Math.cos((j * 2 * pi) / 3), 0.077],
        0.008,
      )
    rod(iron, [0, 0, 0.074], [0, 0, 0.102], 0.018, 0.012, 6)
  })
}
export function downpipe(x: number, z = 0.09, r = 0.061, m = drain, h = 3.56, y = 0) {
  rod(m, [x, y, z], [x, y + h, z], r)
  for (let q = y + 0.24; q < y + h - 0.2; q += rand(1.14, 1.93)) {
    if (q < 1.95) repair(x, q, r * 4.5, r * 2.87)
    rod(m, [x, q - 0.044, z], [x, q + 0.044, z], r * 1.19)
    rod(iron, [x, q - 0.01, z], [x, q + 0.017, z], r * 1.26)
    box(steel, [x, q, z * 0.45], r * 2.97, 0.045, z * 0.94)
    for (let s of sides) box(rim, [x + s * r * 1.43, q, z], 0.012, 0.022, 0.024)
  }
}
export function waterSet(x: number, y: number) {
  at([x, y, 0.03], 0, () => {
    for (let i = 0; i < 3; i++) {
      const yy = 0.18 + i * 0.28
      const m = i === 0 ? copper : brass
      rod(steel, [-0.392, yy, 0.069], [0.4, yy, 0.069], 0.018)
      for (const s of sides) rod(m, [s * 0.064, yy, 0.069], [s * 0.102, yy, 0.069], 0.032, 0.032, 6)
      rod(m, [0, yy, 0.018], [0, yy, 0.155], 0.078)
      rod(black, [0, yy, 0.154], [0, yy, 0.165], 0.067)
      sign('meter', [0, yy, 0.166], 0.11, 0.11)
      valve([-0.248, yy, 0.076], 0.058)
    }
    for (const side of sides) downpipe(side * 0.385, 0.068, 0.027, steel, 3, -y)
  })
}
export function fusebox(x: number, y: number, w = 0.35, h = 0.45, z = 0.09) {
  repair(x, y, w + 0.12, h + 0.116)
  box(iron, [x, y, z], w, h, z * 2)
  box(verdigris, [x, y, z * 2], w * 0.94, h * 0.96, 0.015)
  box(black, [x, y + 0.038, z * 2 + 0.015], w * 0.63, h * 0.48, 0.022)
  panel(
    print('sundries', 0.07, [0.003 + 0.25 * (Math.abs(Math.round(x * 10)) % 4), 0.503, 0.244, 0.244]),
    [x, y + 0.038, z * 2 + 0.027],
    w * 0.568,
    h * 0.433,
  )
  box(steel, [x, y - h * 0.34, z * 2 + 0.02], 0.072, 0.03, 0.031)
  for (let s of sides)
    wire(
      pick(rubber),
      [
        [x + s * 0.062, y + h * 0.5, z],
        [x + s * 0.062, y + h * 0.5 + 0.22, z],
        [x + s * 0.039, y + h * 0.5 + 0.41, 0.036],
        [x + s * 0.039, 2.9, 0.036],
      ],
      0.012,
      9,
    )
}
export function awning(w: number, y: number, depth: number) {
  at([0, y, depth * 0.5], [0.21, 0, 0], () => {
    box(scarlet, [0, 0, 0], w, 0.024, depth)
    for (let i = 0; i <= 12; i++) box(iron, [w * (i / 12 - 0.5), -0.035, 0], 0.011, 0.04, depth)
    for (let s of sides)
      ribbon(iron, [w * 0.46 * s, 0, depth * 0.5], [w * 0.46 * s, -0.36, -depth * 0.5], 0.03, 0.03)
    box(scarlet, [0, -0.09, depth * 0.48], w, 0.185, 0.024)
    box(brass, [0, -0.163, depth * 0.5], w, 0.008, 0.008)
  })
}
export function acUnit(p: XYZ, w = 0.74) {
  at(p, 0, () => {
    const h = w * 0.625
    box(mat('metal', 0xcebda3, 0.6), [0, 0, 0], w, h, 0.42)
    box(black, [0, 0.012, 0.215], w * 0.91, h * 0.83, 0.015)
    for (let i = -7; i <= 7; i++) box(iron, [0, i * 0.023, 0.235], w * 0.91, 0.008, 0.02)
    for (let i = -5; i <= 5; i++) box(grey, [w * i * 0.08, 0, 0.249], 0.009, h * 0.83, 0.017)
    for (let s of sides) {
      box(steel, [s * w * 0.37, -h * 0.5, 0], 0.033, 0.026, 0.55)
      ribbon(iron, [s * w * 0.37, -h * 0.5, 0.18], [s * w * 0.37, -h * 0.5 - 0.29, -0.225], 0.023, 0.022)
    }
    box(scarlet, [-w * 0.36, h * 0.442, 0.235], 0.107, 0.025, 0.016)
    wire(
      black,
      [
        [w * 0.49, 0, 0],
        [w * 0.6, -0.08, 0.02],
        [w * 0.63, -0.4, 0],
        [w * 0.45, -0.75, -0.13],
        [w * 0.35, -0.83, -0.25],
      ],
      0.01,
    )
  })
}
export function stool(x: number, z: number, y = 0, m = plain(0xb62a22, 0.55)) {
  at([x, y, z], rand(-0.47, 0.47), () => {
    box(m, [0, 0.362, 0], 0.308, 0.044, 0.308)
    for (let s of sides)
      for (let f of sides)
        ribbon(m, [s * 0.164, 0.013, f * 0.164], [s * 0.125, 0.354, f * 0.125], 0.038, 0.038)
    for (let s of sides) {
      box(m, [s * 0.15, 0.125, 0], 0.021, 0.04, 0.286)
      box(m, [0, 0.125, s * 0.15], 0.29, 0.04, 0.021)
    }
  })
}
export function bucket(x: number, z: number, r = 0.145, y = 0, col = 0xa23727) {
  const m = plain(col, 0.4)
  at([x, y, z], rand(-1.6, 1.6), () => {
    rod(m, [0, 0.002, 0], [0, r * 1.94, 0], r * 0.74, r, 20, false)
    rod(plain(0x231d17), [0, 0.01, 0], [0, r * 1.94, 0], r * 0.71, r * 0.96, 20, false)
    rod(black, [0, 0.003, 0], [0, r * 1.32, 0], r * 0.71, r * 0.922)
    rod(m, [0, r * 1.76, 0], [0, r * 1.94, 0], r * 1.052, r * 1.057, 20, false)
    wire(
      iron,
      [
        [-r, r * 1.7, 0],
        [-r * 1.087, r * 1.1, r * 0.48],
        [0, r * 0.77, r],
        [r * 1.087, r * 1.1, r * 0.48],
        [r, r * 1.7, 0],
      ],
      0.005,
    )
  })
}
export function crate(p: XYZ, w = 0.44, h = 0.28, m = plain(0xae281d, 0.31)) {
  at(p, rand(-0.09, 0.09), () => {
    box(m, [0, h * 0.07, 0], w, 0.035, w * 0.71)
    for (let s of sides) {
      for (let j = 0; j < 4; j++) {
        box(m, [0, h * (0.1 + j * 0.294), s * w * 0.35], w, 0.025, 0.022)
        box(m, [s * w * 0.5, h * (0.1 + j * 0.294), 0], 0.018, 0.025, w * 0.71)
      }
      for (let i = 0; i <= 8; i++) box(m, [w * (i / 8 - 0.5), h * 0.5, s * w * 0.35], 0.017, h, 0.015)
      for (let i = 1; i <= 4; i++) box(m, [s * w * 0.5, h * 0.5, w * (i / 5 - 0.5) * 0.7], 0.017, h, 0.019)
    }
  })
}
export function carton(p: XYZ, w = 0.47, h = 0.32, d = 0.34) {
  at(p, rand(-0.13, 0.13), () => {
    cartonTrim(w, h, d)
    box(mat('wood', 0xc49a66, 0.42), [0, h * 0.5, 0], w, h, d)
    sign('carton', [0, h * 0.54, d / 2 + 0.002], w * 0.83, h * 0.71)
    box(plain(0x8f623b, 0.43), [0, h + 0.002, 0], 0.057, 0.004, d)
  })
}
export function shrine(p: XYZ) {
  at(p, 0, () => {
    box(pine, [0, 0.45, 0], 0.492, 0.892, 0.122)
    box(scarlet, [0, 0.42, 0.049], 0.441, 0.763, 0.024)
    panel(tile(768, 0, 256, 512, 0.36), [0, 0.469, 0.066], 0.369, 0.682)
    trimShrine(p[0] * 1453)
    for (let s of sides) {
      box(scarlet, [s * 0.235, 0.43, 0.142], 0.029, 0.87, 0.241)
      rod(brass, [s * 0.167, 0.038, 0.18], [s * 0.167, 0.19, 0.18], 0.034, 0.019)
      oval(lit(0xf52b08, 3.6), [s * 0.167, 0.234, 0.18], 0.068, 0.094, 0.068)
    }
    box(plain(0x872418, 0.44), [0, 0.899, 0.12], 0.565, 0.05, 0.34)
    box(pine, [0, 0.043, 0.135], 0.515, 0.08, 0.346)
    rod(plain(0x543420), [0, 0.096, 0.218], [0, 0.128, 0.218], 0.042, 0.058)
    for (let i = 0; i < 8; i++) {
      const x = rand(-0.039, 0.039),
        z = rand(0.204, 0.255),
        b = rand(0.23, 0.44)
      rod(plain(0x613010), [x, 0.149, z], [x * 1.27, b, z], 0.0021)
      detail(i, () => rod(plain(0xaaa090), [x * 1.27, b - 0.028, z], [x * 1.27, b, z], 0.0023))
      oval(lit(0xff490f, 3), [x * 1.27, b, z], 0.005, 0.011, 0.005, 5)
    }
    light([0, 0.3, 0.258], 0xff330a, 0.44, [0.32, 0.12, 0.08], 1.7)
  })
}
