import { masonry } from './masonry'
import { shaft } from './shaft'
import { canyon } from './canyon'
import { crossing } from './crossing'
import { flat204 } from './flat204'
import {
  at,
  streetPass,
  box,
  light,
  mat,
  panel,
  pi,
  pick,
  plain,
  print,
  rand,
  rod,
  sides,
  solid,
  wall,
  wire,
  type XYZ,
} from './geometry'
import {
  acUnit,
  awning,
  blade,
  black,
  bucket,
  bulb,
  cabinet,
  carton,
  concrete,
  crate,
  downpipe,
  drain,
  fusebox,
  grey,
  iron,
  mould,
  paint,
  paper,
  pine,
  redWall,
  rubber,
  scarlet,
  shrine,
  sign,
  steel,
  stool,
  strip,
  verdigris,
  waterSet,
} from './fixtures'
import { dentist, gate, store, windowGrille } from './fronts'
import { sweepings } from './remnants'
import { court, exterior, streetEnds } from './outer'

import { tenement } from './tenement'
import { streetLife } from './street-life'
import { overheadServices } from './overhead'
import { market } from './market'
import { innerStart, innerEnd, wellShift } from '../../src/plan'

function ground() {
  // Same elevation across neighbouring floor chunks for the reflection camera.
  for (const [near, far, width] of [
    [-2, 4, 3],
    [4, 10, 3],
    [10, innerStart, 3],
    [innerStart, innerEnd, 7.3],
    [innerEnd, 25.8, 3],
    [25.8, 32, 5.65],
  ]) {
    at([0, 0, -(near + far) * 0.5], [-pi / 2, 0, 0], () =>
      panel(mat('wet', 0xd0d2cf, 2.672, 0.52), [0, 0, 0], width, far - near),
    )
  }
  for (let s of sides) {
    for (let i = 0; i < 15; i++) {
      const depth = 0.28 + 1.178 * i + (i >= 11 ? wellShift : 0),
        x = s * (depth < 10 ? 1.142 : 1.015) + (depth < 10 ? 0 : 0.117)
      box(mould, [x, 0.021, -depth], 0.26, rand(0.071, 0.106), 1.17)
      if (i === 3 || i === 7 || i === 12) {
        const u = x - s * 0.302
        box(black, [u, 0.005, -depth], 0.264, 0.009, 0.517)
        for (let j = 0; j < 13; j++) box(steel, [u, 0.011, -depth - 0.239 + j * 0.04], 0.248, 0.014, 0.021)
        for (let f of sides) box(iron, [u + 0.133 * f, 0.013, -depth], 0.027, 0.023, 0.541)
      }
    }
  }
  for (let i = 0; i < 65; i++) {
    const x = pick([-1, 1]) * rand(0.532, 0.915),
      depth = rand(0, 16.9),
      d = depth + (depth > innerStart ? wellShift : 0)
    at([x, 0.015, -d], [-pi / 2, rand(-pi, pi), 0], () => {
      const size = rand(0.029, 0.125)
      if (i % 4 === 0) box(plain(pick([0x815437, 0x672d1a, 0x28231b])), [0, 0, 0], size, 0.008, 0.014)
      else
        panel(
          print('paper', 0, [rand(0.01, 0.77), rand(0.097, 0.833), 0.093, 0.089]),
          [0, 0, 0],
          size,
          size * 0.716,
        )
    })
  }
}
function homes() {
  for (let side of sides) {
    const ribs = [0.02, 2.03, 5.642, 9.961, 13.044, 16.871]
    for (let i = 0; i < ribs.length - 1; i++) {
      const move = i >= 4 ? wellShift : 0,
        begin = ribs[i] + move,
        end = ribs[i + 1] + move,
        len = end - begin,
        dist = (begin + end) / 2
      const offset = dist < 10 ? 1.225 : 1.032 + side * 0.107
      wall(side, dist, offset, () => {
        if (!(side === -1 && i === 1)) {
          box(i % 2 ? paint : mould, [0, 0.546, -0.131], len, 1.092, 0.262, true)
          box(i === 2 && side < 0 ? redWall : concrete, [0, 2.267, -0.131], len, 2.352, 0.263)
          box(mould, [0, 0.129, 0.016], len, 0.187, 0.057)
        }
        box(mould, [0, 4.539, -0.156], len, 2.389, 0.376)
        box(mould, [-side * len * 0.5, 1.811, -0.035], 0.179, 3.662, 0.227)
        downpipe(
          side * (len * 0.5 - 0.031),
          0.157,
          pick([0.043, 0.058, 0.074]),
          pick([steel, grey, drain]),
          4.9,
        )
      })
    }
  }
  wall(-1, 1.042, 1.225, () => {
    paper(4, [0.018, 1.492, 0.016], 0.556, 0.743, 0.047)
    paper(6, [0.416, 0.971, 0.021], 0.281, 0.341, -0.04)
    cabinet('street', [-0.024, 2.203, 0.067], 1.507, 0.405, 0.035, 0.066)
    downpipe(-0.837, 0.137, 0.073, grey)
    downpipe(-0.664, 0.156, 0.036)
    fusebox(0.638, 1.68, 0.337, 0.477)
    shrine([-0.453, 0.042, 0.088])
    solid([-0.453, 0, 0.25], 0.527, 0.4)
    bucket(0.147, 0.266)
  })
  wall(-1, 3.836, 1.225, store)
  wall(-1, 7.804, 1.225, () => {
    gate(1, 1.087, true)
    waterSet(-1.428, 0.558)
    downpipe(-0.884, 0.126, 0.067, grey)
    for (let j = 0; j < 3; j++)
      wire(
        iron,
        [
          [-1.47, 0.68 + j * 0.286, 0.115],
          [-1.45, 0.76 + j * 0.286, 0.073],
          [-1.28, 1.037 + j * 0.295, 0.047],
          [-0.976, 1.237 + j * 0.308, 0.061],
          [-0.89, 1.285 + j * 0.309, 0.125],
        ],
        0.011,
      )
    fusebox(1.252, 1.77, 0.453, 0.569)
    sign('warning', [1.659, 1.453, 0.028], 0.305, 0.399)
    paper(2, [1.021, 0.847, 0.053], 0.481, 0.648, -0.052)
    carton([1.425, 0.067, 0.226])
    sign('sale', [-1.606, 1.804, 0.029], 0.254, 0.365)
    bucket(-0.77, 0.421, 0.187)
    solid([-0.77, 0.11, 0.421], 0.37, 0.38)
    acUnit([0.781, 2.449, 0.253])
  })
  wall(1, 1.028, 1.225, () => {
    gate(0, 1.052)
    downpipe(0.765, 0.094, 0.047, verdigris)
    paper(7, [0.769, 1.54, 0.018], 0.243, 0.387)
    bulb([-0.361, 2.399, 0.336], 0.476, 0.63, false)
  })
  wall(1, 3.842, 1.225, () => {
    windowGrille([0.819, 1.435, 0], 1.138, 0.987, 0)
    acUnit([0.762, 2.342, 0.24])
    wire(
      iron,
      [
        [0.762, 2.367, 0.56],
        [0.801, 2.409, 0.603],
        [1.27, 2.394, 0.62],
        [1.458, 2.643, 0.429],
        [1.457, 2.899, 0.378],
      ],
      0.017,
    )
    downpipe(-1.505, 0.149, 0.078, steel)
    downpipe(-0.996, 0.107, 0.041, grey)
    downpipe(-1.316, 0.094, 0.042)
    for (let i = 0; i < 2; i++) {
      fusebox(-0.226 - i * 0.437, 1.628, 0.378, 0.521)
      box(steel, [-0.22 - i * 0.437, 0.796, 0.049], 0.257, 0.365, 0.101)
    }
    cabinet('forbid', [0.807, 0.599, 0.037], 0.813, 0.238, 0, 0.04)
    paper(4, [-1.166, 0.873, 0.02], 0.232, 0.351)
    stool(-0.37, 0.33, 0.07)
    solid([-0.38, 0, 0.31], 0.368, 0.39)
    for (let j = 0; j < 3; j++)
      crate([0.849, j * 0.288 + 0.071, 0.325], 0.537, 0.275, j === 1 ? verdigris : scarlet)
    solid([0.829, 0, 0.31], 0.568, 0.423)
  })
  wall(1, 7.716, 1.221, () => {
    dentist()
    paper(7, [-1.862, 1.455, 0.048], 0.442, 0.694, 0.059)
    bucket(-1.927, 0.401, 0.183, 0, 0x4e8068)
    wire(
      pine,
      [
        [-1.834, 0.108, 0.358],
        [-1.993, 1.547, 0.163],
      ],
      0.017,
      4,
    )
  })
  wall(-1, 11.537, 0.925, () => {
    gate(2, 0.91)
    bulb([0.272, 2.273, 0.244], 0.616, 0.49, false)
    blade('plumber', -0.887, 2.138, 0.255, 1.066, 0.534, 0x49dca6, 0.249)
    paper(6, [1.131, 1.337, 0.037], 0.49, 0.634, 0.016)
    downpipe(0.763, 0.073, 0.051)
    downpipe(-1.23, 0.115, 0.068, steel)
    crate([-0.96, 0.038, 0.241], 0.375, 0.258)
    solid([-0.96, 0, 0.233], 0.41, 0.337)
  })
  wall(1, 11.541, 1.139, () => {
    windowGrille([0.299, 1.423, 0], 1.87, 1.24, 1)
    shrine([-0.997, 0.081, 0.11])
    solid([-0.997, 0, 0.209], 0.53, 0.32)
    light([0.299, 1.584, 0.236], 0xffaa5b, 0.49, [1.421, 0.946, 0.081], 2.78)
    awning(2.72, 2.448, 0.484)
  })
  wall(-1, 14.957 + wellShift, 0.925, () => {
    windowGrille([-0.735, 1.636, 0], 1.29, 1.058, 2)
    at([0.843, 0, 0], 0, () => gate(3, 0.934, false))
    acUnit([-0.635, 2.638, 0.223])
    downpipe(-1.558, 0.107, 0.066)
    paper(7, [-0.726, 0.682, 0.044], 0.375, 0.412, -0.132)
    cabinet('lane', [-0.337, 2.354, 0.153], 1.186, 0.318, 0.128)
  })
  wall(1, 14.949 + wellShift, 1.139, () => {
    cabinet('sale', [-1.007, 1.465, 0.073], 0.274, 0.411, 0.026)
    box(mat('shutter', 0x575b4d, 1.628), [0.32, 1.119, 0.033], 2.272, 2.238, 0.104)
    for (let s of sides) box(iron, [0.32 + 1.128 * s, 1.139, 0.097], 0.066, 2.278, 0.106)
    blade('lodge', 1.377, 2.008, 0.347, 1.437, 3.72, 0xff3823, 0.884)
    paper(5, [0.764, 1.553, 0.091], 0.522, 0.716, -0.029)
    paper(2, [0.01, 0.779, 0.092], 0.415, 0.579, 0.072)
    downpipe(-1.503, 0.189, 0.085, grey)
    stool(-0.213, 0.315, 0.052)
    solid([-0.214, 0, 0.315], 0.355, 0.36)
  })
}
function overhead() {
  box(mould, [0, 3.458, -0.014], 2.744, 0.617, 0.374)
  box(mould, [0, 4.398, -13], 2.711, 0.349, 26.7)
  // Sawn-off pipe ends, hanging drops and swags between irregular service racks.
  for (let k = 0; k < 10; k++) {
    const d = 0.054 + k * 1.869 + (k >= 7 ? wellShift : 0)
    box(steel, [0, 3.442, -d], 2.611, 0.132, 0.117)
    box(iron, [0, 3.363, -d], 2.604, 0.022, 0.171)
    for (let s of sides) {
      const x = s * 0.692
      rod(iron, [x, 2.784, -d], [x, 3.427, -d], 0.013)
      box(iron, [x, 2.796, -d], 0.746, 0.043, 0.05)
      box(iron, [x, 2.77, -d], 0.062, 0.024, 0.067)
    }
  }
  for (let s of sides) {
    for (let i = 0; i < 5; i++) {
      const x = s * (0.423 + 0.151 * i) + rand(-0.021, 0.021)
      const r = pick([0.026, 0.033, 0.049, 0.061, 0.07])
      const y = 2.822 + r + rand(-0.036, 0.05),
        m = pick([steel, drain, paint, grey, iron])
      rod(m, [x, y, 0.12], [x, y, -26.014], r, r, 10)
      for (let d = rand(0.464, 2.901); d < 25.887; d += rand(1.9, 3.67)) {
        rod(m, [x, y, -d - 0.046], [x, y, -d + 0.046], r * 1.26)
        rod(iron, [x, y, -d - 0.014], [x, y, -d + 0.014], r * 1.32)
      }
    }
    for (let j = 0; j < 11; j++) {
      const line: XYZ[] = []
      const x = s * rand(0.559, 1.147),
        y = rand(2.631, 3.238)
      for (let i = 0; i <= 14; i++) {
        line.push([
          x + rand(-0.101, 0.101),
          i === 0 || i === 14 ? 3.28 : i >= 7 && i <= 10 ? Math.max(2.872, y) : y,
          -i * 1.84,
        ])
        if (i < 14)
          line.push([
            x + rand(-0.1, 0.1),
            Math.max(i >= 7 && i <= 9 ? 2.862 : 0, y - rand(0.025, 0.32)),
            -(i + 0.5) * 1.84,
          ])
      }
      wire(pick(rubber), line, rand(0.007, 0.021), 64, 5)
    }
    for (let k = 0; k < 9; k++) {
      const d = k * 1.877 + rand(0.29, 1.41) + (k >= 7 ? wellShift : 0)
      const y = rand(2.718, 3.272)
      const end = d + rand(-0.573, 0.312)
      for (let j = 0; j < (k % 2 ? 3 : 1); j++)
        wire(
          pick(rubber),
          [
            [s * 1.412, y, -d],
            [s * 0.708, y - 0.068, -d + 0.068],
            [s * 0.219, y - rand(0.12, 0.374), -end],
            [s * -0.655, y - rand(0.043, 0.229), -end],
            [s * -1.442, y + 0.058, -end],
          ],
          rand(0.005, 0.015),
          17,
          5,
        )
    }
  }
  for (const [d, y] of [
    [0.174, 3.185],
    [5.828, 3.217],
    [10.452, 2.855],
    [23.84, 3.136],
    [25.724, 2.895],
  ]) {
    wire(
      grey,
      [
        [-1.128, 0.256, -d],
        [-1.128, y - 0.264, -d],
        [-1.047, y - 0.039, -d],
        [-0.859, y, -d],
        [0.883, y, -d],
        [1.062, y - 0.044, -d],
        [1.113, y - 0.246, -d],
        [1.113, 1.96, -d],
      ],
      0.053,
      21,
      9,
    )
  }
  for (const [x, y, z, len, pow, rot] of [
    [0.187, 2.692, -1.139, 1.17, 1.419, 0.056],
    [0.171, 2.583, -5.216, 1.08, 1.149, pi / 2],
    [0.272, 2.493, -9.619, 0.95, 1.977, -0.104],
    [-0.145, 2.515, -12.415, 0.93, 0, pi / 2],
    [0.114, 2.476, -24.961, 1.007, 1.64, 0],
  ]) {
    at([x, y, z], rot, () => {
      strip([0, 0, 0], len, pow, 0xc2ffef)
      for (const s of sides) rod(iron, [len * 0.367 * s, 0.072, 0], [len * 0.367 * s, 0.888, 0], 0.006)
    })
  }
}
import { tailor } from './tailor'
import { workshop } from './workshop'
import { ming } from './ming'
export function build() {
  streetPass(() => {
    ground()
    homes()
    overhead()
    exterior()
    at([0, 0, -wellShift], 0, court)
    streetEnds()
    market()
    streetLife()
    masonry()
    sweepings()
  })
  tenement()
  overheadServices()
  flat204()
  canyon()
  crossing()
  shaft()
  tailor()
  workshop()
  ming()
}
