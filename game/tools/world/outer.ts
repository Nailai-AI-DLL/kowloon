import {
  at,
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
  wall,
  wire,
  type XYZ,
} from './geometry'
import {
  acUnit,
  awning,
  blade,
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
  redWall,
  rubber,
  scarlet,
  shrine,
  sign,
  steel,
  strip,
  verdigris,
} from './fixtures'
import { gate, windowGrille } from './fronts'
export function exterior() {
  at([0, 4.631, 10.72], pi, () => panel(print('street', 0.815), [0, 0, 0], 26, 10.395))
  at([0, 0, 6.364], [-pi / 2, 0, 0], () => panel(mat('asphalt', 0xcdd9d8, 3.333, 0.79), [0, 0, 0], 27, 8.739))
  box(concrete, [0, -0.014, 2.16], 24, 0.052, 0.331, true)
  box(mould, [0, 2.686, 0.056], 2.626, 0.577, 0.347)
  box(mould, [0, 3.073, 0.036], 2.78, 0.405, 0.204)
  at([0, 0, 0.235], 0, () => cabinet('lane', [0, 2.663, 0.008], 1.562, 0.426, 0.12))
  for (let side of sides) {
    box(concrete, [side * 4.766, 1.563, -0.306], 7, 0.361 + 2.96, 0.685, true)
    at([3.262 * side, 0, 0.056], 0, () => {
      box(mat('shutter', side < 0 ? 0x98623d : 0x31463f, 2.756), [0, 1.236, 0.022], 3.42, 2.446, 0.116)
      awning(3.867, 2.738, 1.099)
      for (let q = 0; q < 4; q++)
        paper(
          (q + 3) % 8,
          [-side * 0.97 + rand(-0.091, 0.092), 0.746 + 0.357 * q, 0.118],
          0.291,
          0.421,
          rand(-0.144, 0.156),
        )
      for (let j = 0; j < 3; j++) carton([-side * 1.48, 0.038 + j * 0.334, 0.306])
    })
    for (let j = 0; j < 3; j++) {
      if (j === 0) box(mould, [side * 2.94, -0.089, 1.033], 3.325, 0.163, 2.1)
      downpipe(side * (1.333 + j * 0.094), 0.142, 0.037, iron, 10.058)
    }
    at([side * 1.705, 0, 0], 0, () =>
      blade(side === 1 ? 'store' : 'plumber', 0, 2.269, 0.355, 1.438, 0.7, 0xffcd8b, 0.46),
    )
    // Red pedestrian rail.
    for (let x = 0.46; x < 5; x += 1.174) {
      rod(scarlet, [side * x, 0, 1.797], [side * x, 0.911, 1.797], 0.031)
      rod(iron, [side * x, 0, 1.797], [side * x, 0.161, 1.797], 0.053)
    }
    for (let h of [0.427, 0.867]) rod(scarlet, [0, h, 1.797], [side * 5, h, 1.797], 0.026)
    panel(
      print('flats', 0.45, [side < 0 ? 0.002 : 0.5, 0, 0.498, 1]),
      [side * 2.74, 9.154, 0.057],
      5.521,
      12.412,
    )
    light([side * 1.558, 2.121, 2.182], 0xadcffe, 2.174, [2, 3, 0.2], 5.981)
  }
  for (let j = 0; j < 11; j++) {
    const x = rand(-3.821, 3.15),
      y = rand(3.611, 6.138)
    wire(
      pick(rubber),
      [
        [x, y, 0],
        [x * 0.947, y - 0.213, 2.576],
        [x * 0.637, y - 0.376, 6.93],
        [x * 0.646, y + 0.176, 10.606],
      ],
      0.018,
      14,
      5,
    )
  }
  for (let x of [-4.611, 3.05]) rod(iron, [x, 0.019, 2.306], [x, 6.231, 2.306], 0.096)
  box(plain(0xc89722), [0, 0.004, 2.668], 22, 0.005, 0.104)
  box(plain(0xc89722), [0, 0.004, 2.996], 22, 0.005, 0.104)
  for (let j = -3; j <= 3; j++) box(plain(0xccccbd), [j * 3.23, 0.007, 5.763], 1.765, 0.009, 0.173)
  light([0.04, 3.8, 6.55], 0xffdab5, 4.75, [4, 1, 2.12], 8.54)
  light([0.459, 3.871, 1.407], 0xd4e5ff, 4.558, [2.981, 1.874, 1.8], 6.942)
}

function upper(w: number) {
  for (let i = 0; i < 3; i++) {
    const y = 5.185 + i * 9.322
    panel(print('flats', 0.47 + i * 0.221, [i % 2 ? 0.334 : 0, 0, 0.666, 1]), [0, y + 4.66, 0], w, 9.337)
    for (const s of sides) downpipe(s * (w * 0.5 - 0.081), 0.109, 0.078, drain, 9.493, y - 0.037)
    for (let j = 0; j < 4; j++) {
      const yy = y + j * 2.333
      box(mould, [0, yy, 0.085], w, 0.163, 0.262)
      if (rand() > 0.38) {
        const x = rand(-0.262, 0.262) * w
        box(steel, [x, yy + 1.988, 0.362], 2.023, 0.053, 0.798)
        for (let k of sides)
          ribbon(iron, [x + k * 0.768, yy + 1.999, 0.67], [x + k * 0.733, yy + 1.533, 0.023], 0.033, 0.023)
      }
      if (j === 0 && i === 0) acUnit([rand(-1.528, 1.497), yy + 1.126, 0.298])
      if (i === 0) {
        const x = rand(-0.278, 0.278) * w
        wire(
          iron,
          [
            [x - 0.86, yy + 1.908, 0.069],
            [x - 0.892, yy + 1.898, 0.727],
            [x, yy + 1.841, 0.819],
            [x + 0.89, yy + 1.901, 0.731],
            [x + 0.86, yy + 1.901, 0.093],
          ],
          0.017,
        )
        for (let q = 0; q < 3; q++) {
          const m = pick([concrete, redWall, paint, grey])
          at([x - 0.55 + q * 0.535, yy + 1.551, 0.807], [rand(-0.16, 0.15), 0, rand(-0.115, 0.086)], () =>
            box(m, [0, 0, 0], 0.476, 0.702, 0.024),
          )
        }
      }
    }
  }
}
export function court() {
  // Tight light well, connected via the covered passage and the flight beyond it.
  for (let s of sides) {
    wall(s, 19.801, 2.398, () => {
      box(s < 0 ? mould : concrete, [0, 2.545, -0.132], 5.89, 5.428, 0.268, true)
      box(paint, [0, 0.536, 0.017], 5.85, 1.074, 0.044)
      upper(5.873)
      for (let i = 0; i < 5; i++)
        downpipe(2.114 + 0.155 * i, 0.145, rand(0.029, 0.063), pick([grey, steel, drain]), 5.171)
      windowGrille([0, 3.553, 0.054], 2.144, 1.598, s > 0 ? 6 : 3)
      if (s < 0) {
        at([0.026, 0, 0.056], 0, () => gate(4, 1.151))
        cabinet('forbid', [1.386, 1.664, 0.107], 0.939, 0.286, 0.082)
        for (let j = 0; j < 2; j++) crate([1.15, j * 0.286, 0.312])
        solid([1.15, 0, 0.312], 0.542, 0.433)
        bulb([-0.26, 2.457, 0.377], 0.96, 1.246)
        light([0, 3.692, 0.27], 0xffac60, 1.124, [1.5, 0.8, 0.1], 3.1)
      } else {
        windowGrille([0.02, 1.59, 0.021], 1.847, 1.069, 1)
        acUnit([1.37, 2.233, 0.244])
        fusebox(1.396, 1.748)
        paper(7, [-1.346, 1.482, 0.072], 0.552, 0.781)
        bucket(1.08, 0.315, 0.197, 0.001, 0x266d56)
        solid([1.08, 0, 0.315], 0.45, 0.43)
        strip([0.341, 2.393, 0.474], 1.161, 1.229)
      }
    })
    const inner = s < 0 ? 0.925 : 1.139
    box(concrete, [(s * (inner + 2.416)) / 2, 2.644, -16.915], 2.416 - inner, 5.311, 0.285, true)
    box(mould, [s * 1.703, 2.561, -22.118], 1.436, 5.199, 1.508, true)
    at([s * 1.685, 0, -21.319], 0, () => {
      downpipe(0.462, 0.127, 0.081, grey, 5.31)
      downpipe(-0.454, 0.074, 0.053, steel, 5.21)
      if (s === 1) shrine([0.017, 0.049, 0.108])
      else sign('warning', [0, 1.617, 0.008], 0.524, 0.716)
    })
  }
  at([0, 0, -16.85], pi, () => upper(4.919))
  box(mould, [0, 4.547, -16.757], 2.208, 1.233, 0.49)
  at([0, 0, -21.433], 0, () => upper(4.924))
  // Concrete stairs with a playable intermediate landing.
  for (let i = 0; i < 12; i++) {
    const top = (i + 1) * 0.165,
      d = 20.101 + (i + 0.5) * 0.271
    box(i % 2 ? concrete : mould, [0, top / 2, -d], 1.817, top, 0.271)
    box(iron, [0, top - 0.009, -d + 0.12], 1.816, 0.023, 0.038)
  }
  box(concrete, [0, 1.001, -24.029], 1.85, 1.958, 1.352)
  box(paint, [0, 4.706, -24.817], 2.182, 1.114, 0.229)
  for (const s of sides) box(paint, [s * 0.856, 2.12, -24.817], 0.505, 4.25, 0.229, true)
  at([0, 1.977, -24.685], 0, () => {
    // Door leaf and grille are independent moving parts in tenement.ts.
    cabinet('lane', [0, 2.57, 0.093], 1.331, 0.318, 0.272)
    bulb([0.327, 2.351, 0.342], 0.711, 0.591)
  })
  for (const s of sides) {
    box(mould, [s * 0.971, 2.612, -23.266], 0.146, 5.195, 3.065, true)
    for (let i = 0; i < 13; i += 2)
      rod(
        iron,
        [s * 0.839, i * 0.165, -20.134 - i * 0.271],
        [s * 0.839, i * 0.165 + 0.887, -20.134 - i * 0.271],
        0.021,
      )
    rod(steel, [s * 0.839, 0.887, -20.134], [s * 0.839, 2.867, -23.386], 0.037)
    rod(steel, [s * 0.839, 2.867, -23.386], [s * 0.839, 2.867, -24.627], 0.037)
    solid([s * 0.836, 0, -22.358], 0.109, 4.615)
  }
  wall(-1, 22.934, 0.889, () => {
    cabinet('forbid', [0, 3.241, 0.006], 0.776, 0.231, 0.05)
    paper(6, [0.844, 3.521, 0.027], 0.302, 0.428, 0.055)
    for (let i = 0; i < 3; i++)
      wire(
        rubber[i],
        [
          [-1.36, 3.74 + i * 0.047, 0.053],
          [-0.73, 3.956 + i * 0.047, 0.048],
          [1, 4.525 + i * 0.047, 0.057],
          [1.86, 4.625 + i * 0.046, 0.046],
        ],
        0.016,
        16,
      )
  })
  wall(1, 22.8, 0.889, () => {
    downpipe(-1.216, 0.059, 0.029, steel, 3, 1.81)
    paper(4, [0.59, 2.861, 0.016], 0.47, 0.644, -0.029)
  })
  strip([0, 3.711, -21.612], 1.284, 2.542, 0xdafffe)
  box(steel, [0, 3.826, -21.597], 2.084, 0.064, 0.172)
  box(mould, [0, 5.184, -23.016], 2.992, 0.275, 3.666)
  for (let i = 0; i < 27; i++) {
    const y = rand(3.797, 15.3),
      d = rand(17.044, 21.374),
      f = rand(-0.327, 0.672)
    const line: XYZ[] = [
      [-2.421, y, -d],
      [-1.128, y - 0.386, -d + f],
      [0.085, y - 0.51, -d + f],
      [1.408, y - 0.197, -d + f],
      [2.418, y + 0.119, -d],
    ]
    wire(pick(rubber), line, rand(0.007, 0.02), 16, 5)
  }
  light([0.096, 5.951, -19.036], 0x98cafa, 12.058, [2.914, 1.131, 2.428], 10.514)
}

// Continue the pavement past the playable railing. The last cross-street on
// either end is a distant matte; poles and projecting signs supply parallax.
export function streetEnds() {
  for (let s of sides) {
    at([s * 12.84, 3.658, 5.924], (-s * pi) / 2, () => {
      panel(
        print('roadend', 0.928, s === 1 ? [0, 0, 1, 1] : [0.112, 0.046, 0.801, 0.81]),
        [0, 0, 0],
        16.43,
        16.43,
      )
      for (let side of sides) panel(print('flats', 0.401), [side * 6.844, 13.577, -0.175], 6.013, 11.732)
    })
    box(mould, [s * 8.142, -0.109, 1.058], 7.162, 0.194, 2.24)
    box(concrete, [s * 9.42, 1.513, -0.222], 7.31, 3.482, 0.463)
    at([s * 6.514, 0, 0], 0, () => {
      panel(
        print('street', 0.583, [s > 0 ? 0.516 : 0.161, 0.458, 0.196, 0.363]),
        [0, 1.589, 0.067],
        3.211,
        3.224,
      )
      awning(3.362, 3.387, 0.916)
      strip([0, 2.883, 0.665], 1.296, 1.842, 0xffe1af)
      blade(s > 0 ? 'lodge' : 'tooth', 0.929, 3.073, 0.642, 2.362, 1.318, 0xfca389, 0.506)
      at([s * 4.085, 0, 0], 0, () => {
        panel(
          print('street', 0.613, [s > 0 ? 0.158 : 0.586, 0.452, 0.23, 0.348]),
          [0, 1.669, 0.082],
          4.665,
          3.37,
        )
        awning(4.573, 3.247, 1.312)
        blade('plumber', 0.816, 2.85, 0.426, 1.993, 1.127, 0xffce83, 0.422)
        bulb([0.45, 2.645, 0.881], 0.476, 0.631)
      })
    })
    for (let j = 0; j < 2; j++) {
      panel(
        print('flats', 0.486, [j * 0.363, 0, 0.62, 1]),
        [s * (7.324 + j * 3.883), 9.047, 0.044],
        3.903,
        12.354,
      )
      at([s * 6.42, 15.385, 10.69], pi, () => panel(print('flats', 0.498), [0, 0, 0], 12.887, 11.621))
      acUnit([s * 3.193, 4.652 + j * 2.818, 0.284])
    }
    for (let j = 0; j < 5; j++) {
      box(mould, [s * (2.879 + j * 2.331), 3.112, 0.199], 2.376, 0.291, 0.51)
      downpipe(s * (3.544 + j * 2.043), 0.208, 0.087, drain, 12.885)
    }
    for (let x = 5.154; x < 12.438; x += 1.174) rod(steel, [s * x, 0, 1.797], [s * x, 0.91, 1.797], 0.028)
    for (let h of [0.427, 0.867]) rod(scarlet, [s * 4.984, h, 1.797], [s * 12.825, h, 1.797], 0.026)
    light([s * 6.418, 3.185, 3.571], 0xcbe2ff, 5.151, [2, 1.9, 2], 9)
    // Wiring across the road and the neighbouring shop shutters.
    at([s * 4.662, 0, 0.161], 0, () => {
      box(iron, [0, 1.623, 0.232], 0.274, 3.425, 0.464)
      downpipe(-0.213, 0.302, 0.076, drain, 5.66)
      at([0, 0, 0.488], -s * pi * 0.5, () => paper(s > 0 ? 4 : 5, [0, 1.633, 0.134], 0.316, 0.571))
      for (let i = 0; i < 6; i++)
        wire(
          pick(rubber),
          [
            [0, 3.154 + i * 0.09, 0.11],
            [-s * 1.346, 2.974 + i * 0.053, 0.48],
            [-s * 2.76, 2.906 + i * 0.044, 0.421],
            [-s * 3.079, 2.873, 0.194],
          ],
          0.019,
          15,
          6,
        )
    })
    at([s * 2.29, 0, 1.532], 0, () => {
      crate([0, 0.039, 0], 0.584, 0.352)
      crate([0, 0.394, 0], 0.584, 0.352, verdigris)
      carton([0.008, 0.75, 0], 0.532, 0.38)
      carton([s * 0.62, 0, 0])
    })
  }
  for (let x of [-4.61, 3.05]) {
    rod(grey, [x, 6.099, 2.306], [x, 6.317, 4.625], 0.076)
    box(iron, [x, 6.334, 4.489], 0.324, 0.154, 1.321)
    strip([x, 6.219, 4.489], 1.218, 3.841, 0xffbd79, pi * 0.5)
  }
  for (let i = 0; i < 7; i++) {
    const y = rand(4.261, 6.108)
    wire(
      pick(rubber),
      [
        [-12.856, 6.161, 2.212],
        [-4.611, y, 2.306],
        [-0.941, y - 0.56, 2.389],
        [3.05, y, 2.306],
        [12.781, 6.264, 2.307],
      ],
      0.016,
      18,
    )
  }
}
