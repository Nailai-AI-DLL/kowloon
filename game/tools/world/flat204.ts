import {
  area,
  at,
  box,
  light,
  loop,
  mat,
  moving,
  oval,
  panel,
  pi,
  plain,
  print,
  rod,
  sides,
  solid,
  wire,
} from './geometry'
import { iron, brass, pine, grey, black, bulb, strip, sign } from './fixtures'
import { wingNames } from './market-labels'
import { storey } from '../../src/plan'
import { parlour } from './parlour'
import { backrooms } from './backrooms'

const plaster = mat('stucco', 0xfff1d5, 1.85, 0.08)
const duck = mat('jade', 0xa6ccba, 1.33, 0.28)
const old = mat('wood', 0x9b7355, 0.95, 0.37)
const trim = mat('wood', 0x63462e, 0.88, 0.43)
const glaze = mat('ceramic', 0xfff3dc, 1.78, 0.48)
function wall(x: number, z: number, rot: number, width: number, tile = false) {
  at([x, 0, z], rot, () => {
    box(plaster, [0, 1.333, -0.044], width, 2.674, 0.083)
    box(tile ? glaze : duck, [0, 0.542, 0.008], width, 1.09, 0.018)
    box(tile ? grey : trim, [0, 1.083, 0.017], width, 0.034, 0.029)
    box(old, [0, 0.051, 0.017], width, 0.103, 0.043)
    box(trim, [0, 2.635, 0.03], width, 0.065, 0.057)
  })
}
function casing(x: number, w: number, z: number) {
  at([x, 0, z], 0, () => {
    box(plaster, [0, 2.407, 0], w + 0.14, 0.52, 0.119)
    for (const s of sides) {
      box(old, [s * (w / 2 + 0.032), 1.09, 0], 0.071, 2.18, 0.164, true)
      for (const face of sides) box(trim, [s * (w / 2 + 0.041), 1.085, 0.087 * face], 0.092, 2.17, 0.021)
    }
    box(old, [0, 2.137, 0], w + 0.15, 0.092, 0.194)
    box(trim, [0, 2.083, 0], w + 0.061, 0.023, 0.137)
    box(iron, [0, 0.007, 0], w, 0.014, 0.127)
    // Slatted ventilation transom
    box(trim, [0, 2.375, 0.061], w - 0.033, 0.283, 0.039)
    for (let i = 0; i < 6; i++) box(old, [0, 2.255 + i * 0.046, 0.083], w - 0.066, 0.016, 0.021)
    for (const s of sides) box(pine, [s * (w * 0.5 - 0.023), 2.375, 0.089], 0.027, 0.29, 0.022)
  })
}
function windowGrille(x: number, y: number, z: number, w: number, h: number) {
  at([x, y, z], 0, () => {
    // The grille now looks directly through to the illuminated courtyard.
    for (const s of sides) {
      box(old, [(s * w) / 2, 0, 0.061], 0.052, h + 0.091, 0.128)
      box(old, [0, (s * h) / 2, 0.057], w + 0.078, 0.06, 0.145)
    }
    for (let i = -4; i <= 4; i++)
      rod(iron, [(w * i) / 10, -h / 2, 0.109], [(w * i) / 10, h / 2, 0.109], 0.009)
    for (const ty of [-0.28, 0.023, 0.274]) box(grey, [0, ty * h, 0.108], w, 0.018, 0.034)
    for (let i = 0; i < 5; i++) box(iron, [0, 0.5 * h - 0.044 - 0.065 * i, 0.136], w, 0.028, 0.022)
  })
}
function backDoor() {
  // A locked metal chain permits a glimpse of the next building at the end.
  const green = mat('flake', 0x79a48e, 1.13)
  at([1.05, 0, -6.55], 0, () => {
    casing(0, 0.88, 0)
    moving('backDoor', () => {
      box(green, [0, 0.567, 0.036], 0.88, 1.134, 0.059)
      for (const s of sides) {
        box(green, [s * 0.398, 1.57, 0.037], 0.086, 1.018, 0.069)
        box(iron, [s * 0.186, 0.562, 0.079], 0.344, 0.814, 0.03)
        box(green, [s * 0.186, 0.562, 0.099], 0.313, 0.766, 0.023)
      }
      box(green, [0, 2.023, 0.035], 0.861, 0.105, 0.069)
      windowGrille(0, 1.536, 0.033, 0.729, 0.842)
      box(iron, [0.325, 0.954, 0.083], 0.102, 0.213, 0.031)
      rod(brass, [0.323, 0.944, 0.081], [0.323, 0.944, 0.15], 0.024)
      oval(brass, [0.323, 0.944, 0.163], 0.076)
      sign('fortune', [0, 0.68, 0.117], 0.217, 0.217)
    })
    box(iron, [0.465, 1.394, 0.139], 0.093, 0.141, 0.038)
    moving('doorChain', () => {
      for (let i = 0; i < 12; i++)
        at(
          [0.462 - i * 0.013, 1.414 - 0.113 * Math.sin((pi * i) / 11), 0.175],
          [(i % 2) * 1.2, 0, i < 6 ? -0.268 : 0.27],
          () => loop(brass, [0, 0, 0], 0.016, 0.0035, 9),
        )
    })
    light([0.26, 1.69, -0.376], 0x87d5f6, 0.91, [0.25, 0.63, 0.236], 2.2)
  })
}
function fan() {
  const cream = mat('metal', 0xe7dab9, 1.01)
  at([-0.43, 2.362, -1.979], 0, () => {
    rod(iron, [0, 0.048, 0], [0, 0.314, 0], 0.017)
    rod(cream, [0, 0.239, 0], [0, 0.294, 0], 0.041, 0.087)
    rod(cream, [0, -0.044, 0], [0, 0.063, 0], 0.114, 0.084, 28)
    rod(brass, [0, -0.024, 0], [0, -0.016, 0], 0.119, 0.119, 28)
    oval(cream, [0, -0.054, 0], 0.181, 0.073, 0.181, 20)
    moving('diningFan', () => {
      for (let j = 0; j < 3; j++)
        at([0, 0, 0], (j * pi * 2) / 3, () => {
          box(brass, [0, 0, 0.139], 0.059, 0.014, 0.119)
          at([0, 0, 0.376], [0, 0, 0.099], () =>
            box({ ...cream, shadow: false }, [0, 0, 0], 0.123, 0.013, 0.43),
          )
          for (const s of sides) oval(brass, [s * 0.026, -0.011, 0.191], 0.011)
        })
    })
  })
}
export function flat204() {
  area(7, () =>
    at([1.3, storey, -41.97], -pi / 2, () => {
      at([-0.225, 0.001, -3.275], [-pi / 2, 0, 0], () =>
        panel({ ...mat('terrazzo', 0xfff6ed, 1.14, 0.44), density: 66 }, [0, 0, 0], 5.061, 6.558),
      )
      box(plaster, [-0.225, 2.753, -3.275], 5.25, 0.167, 6.75)
      wall(-2.75, -3.275, pi / 2, 6.55)
      wall(2.3, -1.75, -pi / 2, 3.5)
      wall(2.3, -5.025, -pi / 2, 3.05, true)
      wall(-1.632, 0, pi, 2.23)
      wall(1.414, 0, pi, 1.774)
      box(plaster, [0, 2.423, 0.019], 1.073, 0.494, 0.065)
      for (const x of [-2.795, 2.345]) solid([x, 0, -3.275], 0.09, 6.55)
      solid([-1.1075, 0, -6.607], 3.435, 0.115)
      solid([1.9325, 0, -6.607], 0.885, 0.115)
      // Pocket between the two rooms, sided in wood and kitchen tiles.
      wall(-0.15, -5.02, -pi / 2, 3.06)
      wall(-0.05, -5.02, pi / 2, 3.06, true)
      solid([-0.1, 0, -5.02], 0.11, 3.06)
      for (const [x, w] of [
        [-2.13, 1.24],
        [0.025, 1.035],
        [1.928, 0.744],
      ]) {
        wall(x, -3.418, 0, w)
        wall(x, -3.534, pi, w, x > 0)
        solid([x, 0, -3.474], w, 0.116)
      }
      for (const x of [-1, 1.05]) casing(x, 1, -3.476)
      wall(-1.45, -6.55, 0, 2.61)
      windowGrille(-1.42, 1.8, -6.515, 1.37, 1.11)
      wall(0.264, -6.55, 0, 0.63, true)
      wall(1.914, -6.55, 0, 0.78, true)
      backDoor()
      for (const x of [-2.636, -0.205, 2.187]) box(old, [x, 2.597, -3.275], 0.084, 0.12, 6.55)
      for (const x of [-1.863, 0.567]) {
        wire(
          black,
          [
            [x, 2.655, -0.019],
            [x, 2.652, -1.42],
            [x + 0.011, 2.59, -2.669],
            [x, 2.62, -3.401],
          ],
          0.009,
          10,
          5,
        )
      }
      for (const x of [-1.93, 1.85])
        at([x, 1.31, -3.371], 0, () => {
          box(black, [0, 0, 0], 0.114, 0.16, 0.043)
          box(plain(0xd5bba0), [0, 0, 0.023], 0.103, 0.146, 0.027)
          box(iron, [0, 0.005, 0.046], 0.034, 0.049, 0.034)
          rod(grey, [0, 0.082, 0], [0, 1.337, 0], 0.01)
        })
      at([1.849, 1.686, -3.338], 0, () => {
        box(old, [0, 0, 0], 0.362, 0.482, 0.028)
        panel(print('wing', 0.044, [...wingNames.calendar]), [0, 0, 0.016], 0.339, 0.456)
      })
      fan()
      bulb([0.534, 2.164, -1.785], 0.512, 1.24)
      light([-0.97, 1.897, -1.086], 0xffce8e, 0.265, [0.66, 0.45, 0.38], 3.828)
      light([1.65, 1.04, -1.98], 0x92ceff, 0.233, [0.114, 0.32, 0.412], 2.37)
      strip([1.134, 2.49, -4.987], 0.873, 0.976, 0xfff6cc)
      bulb([-0.854, 2.428, -4.896], 0.248, 0.454, false)
      light([-1.313, 1.112, -6.205], 0xffb664, 0.334, [0.14, 0.11, 0.13], 1.686)
      light([-1.425, 1.793, -6.339], 0x75d3ff, 0.613, [1.1, 0.85, 0.084], 3.27)
      light([1.05, 1.5, -6.23], 0x8edce0, 0.37, [0.563, 0.714, 0.043], 2.64)
      parlour()
      backrooms()
    }),
  )
}
