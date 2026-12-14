// Inter-building services. Keep the sightline over the passing bay clear for
// a few seconds of sky between the rooftop aerials.
import {
  area,
  at,
  box,
  light,
  lit,
  mat,
  moving,
  pick,
  rand,
  ribbon,
  rod,
  sides,
  wire,
  type XYZ,
} from './geometry'
import { black, iron, steel, grey } from './fixtures'
const lead = { ...mat('metal', 0x423831, 0.51, 0.65), flat: true }
const ochre = { ...mat('rust', 0xb68765, 1.5, 0.7), flat: true }
const roof = { ...mat('metal', 0x53938e, 1.7, 0.58), flat: true }
const dark = { ...mat('cement', 0x576261, 2), flat: true }
function bundle(y: number, z: number, u: number, run: number, n: number) {
  const forward = run === 1
  for (let j = 0; j < n; j++) {
    const drop = rand(0.28, 1.85),
      d = rand(-0.14, 0.14),
      r = rand(0.008, 0.023)
    const line: XYZ[] = []
    for (let i = 0; i <= 8; i++) {
      const t = i / 8,
        a = z + (u - z) * t + d + Math.sin(6 * t) * 0.068
      const h = y + d + Math.sin(t * Math.PI) * -drop + t * (u - z) * 0.16
      line.push(forward ? [7.95 + 12 * t, h, a] : [a, h, 20 * t - 10])
    }
    wire(j === 0 ? ochre : j % 4 === 0 ? grey : black, line, r, 17, 5)
  }
}
function catwalk(y: number, z: number) {
  at([13.95, y, z], 0, () => {
    box(lead, [0, 0, 0], 12.06, 0.13, 1.12)
    for (const s of sides) {
      for (const height of [-0.19, 0.52, 1.02])
        box(ochre, [0, height, s * 0.521], 12.13, height < 0 ? 0.21 : 0.045, 0.058)
      for (let j = -6; j <= 6; j++) {
        box(lead, [j, 0.28, 0.533 * s], 0.044, 1.53, 0.047)
        if (j !== 6) ribbon(ochre, [j, -0.418, s * 0.538], [j + 1, -0.101, s * 0.538], 0.041, 0.031)
      }
      rod(roof, [7 * s, -0.31, 0.27 * s], [-7 * s, -0.31, 0.27 * s], 0.082)
    }
    for (let j = 0; j < 3; j++)
      wire(
        black,
        [
          [-6, -0.33, 0.51],
          [-3, rand(-1.1, -0.6), 0.71],
          [1, -0.24, 0.55],
          [3.37, rand(-0.92, -0.43), 0.551],
          [6, -0.27, 0.51],
        ],
        0.018,
        18,
      )
    box(lit(0xffe6ab, 3), [-2, -0.17, -0.041], 1.16, 0.051, 0.064)
    light([-2, -0.25, 0], 0xffcf9a, 1.43, [1.2, 0.17, 0.09], 4.65)
  })
}
export function shaft() {
  area(9, () =>
    at([0, 0, -40.92], 0, () => {
      for (const [y, z] of [
        [-3.49, -4.74],
        [7.61, 6.98],
        [15.88, -6.67],
        [23.97, 3.68],
      ])
        catwalk(y, z)
      // Narrow channels between patched corrugated roofs, visible looking down.
      box(dark, [13.95, -7.085, 0], 12.55, 0.14, 20.8)
      for (const s of sides)
        for (let j = 0; j < 7; j++) {
          const x = 13.95 + s * 3.58,
            z = -8.6 + j * 2.85,
            y = rand(-6.8, -5.37)
          const tin = pick([lead, roof, ochre, { ...roof, color: 0xbd6253 }])
          at([x, y, z], [0, 0, s * rand(0.09, 0.26)], () => {
            box(tin, [0, 0, 0], 5.19, 0.035, 2.91)
            for (let i = 0; i < 23; i++) box(tin, [0, 0.025, 1.383 - i * 0.127], 5.195, 0.057, 0.065)
            for (const offset of [-1.7, 0.18, 2.15]) box(iron, [offset, 0.07, 0], 0.058, 0.069, 2.87)
          })
          if (j % 2 === 0) {
            const c = s > 0 ? 0xff6524 : 0x80d7df
            box(lit(c, 3.5), [x - s * 2.53, y - 0.8, z], 0.061, 0.091, 0.97)
            light([x - s * 2.71, y - 0.69, z], c, 2.8, [0.12, 0.16, 0.85], 4.14)
          }
        }
      for (const [x, y, r] of [
        [10.74, -2.9, 0.105],
        [10.54, -3.04, 0.068],
        [17.4, -0.73, 0.087],
        [17.55, -0.8, 0.037],
        [18.5, 8.45, 0.109],
        [9.19, 14.08, 0.086],
      ]) {
        rod(ochre, [x, y, -10], [x, y, 10], r, r, 11, false)
        for (let i = -9; i < 10; i += 3) {
          rod(lead, [x, y, i], [x, y, i + 0.12], r * 1.25, r * 1.25, 10)
          rod(steel, [x, y, i + 0.042], [x, y, i + 0.066], r * 1.32, r * 1.32, 10)
        }
      }
      moving('sag', () => {
        for (const [y, z, u, count] of [
          [0.78, -2.78, -3.066, 6],
          [-0.66, 6.35, 4.14, 5],
          [6.39, 3.54, 1.81, 5],
          [6.47, -5.05, -3.12, 3],
          [9.07, -0.32, -3.1, 4],
          [14.4, -7.17, 3.17, 2],
          [12.08, 7.61, 5.62, 5],
          [17.55, 2.94, 7.58, 3],
          [21.26, -1.5, -6.8, 4],
          [24.02, -9.12, -6.2, 2],
          [29.98, 6.12, -5.18, 3],
        ])
          bundle(y, z, u, 1, count)
        for (const [y, x, u] of [
          [-0.53, 10.63, 13.25],
          [-1.1, 17, 15.48],
          [7.03, 9.53, 12.16],
          [9.41, 17.16, 18.28],
          [17.35, 15.97, 18.83],
          [20.52, 9.16, 11.63],
          [28.8, 18.16, 15.32],
        ])
          bundle(y, x, u, 0, 4)
      })
      // A clothesline brushes the shoulder of the unseen neighbour.
      const cotton = mat('cement', 0xc6be94, 0.3)
      for (const x of [14.16, 17.13]) {
        rod(ochre, [x, 1.41, -0.68], [x, 4.34, -0.68], 0.021)
        ribbon(steel, [x, 2.91, -0.57], [x, 3.36, -0.68], 0.022, 0.017)
      }
      wire(
        cotton,
        [
          [14.16, 4.27, -0.68],
          [15.53, 4.132, -0.64],
          [17.13, 4.27, -0.68],
        ],
        0.007,
      )
      for (const x of [14.76, 14.95, 15.91, 16.28]) {
        const y = 4.132 + 0.064 * (x - 15.53) ** 2
        for (const s of sides)
          at([x, y, -0.65 + 0.01 * s], [s * 0.16, 0, 0.08], () =>
            box(ochre, [0, 0.017, 0], 0.021, 0.096, 0.012),
          )
        rod(steel, [x - 0.017, y + 0.011, -0.65], [x + 0.017, y + 0.011, -0.65], 0.007)
      }
    }),
  )
}
