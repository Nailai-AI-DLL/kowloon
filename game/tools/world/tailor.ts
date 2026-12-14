import {
  area,
  at,
  box,
  light,
  lit,
  loop,
  mat,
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
  type XYZ,
} from './geometry'
import {
  black,
  brass,
  bulb,
  carton,
  concrete,
  copper,
  fusebox,
  grey,
  iron,
  mould,
  paint,
  paper,
  pine,
  rim,
  rubber,
  steel,
  valve,
} from './fixtures'
import { slippers, skin } from './household'
import { axis } from '../../src/crossing'
import { storey } from '../../src/plan'
const half = pi / 2,
  tau = 2 * pi,
  { sin, cos } = Math
const chestnut = mat('wood', 0xa7764b, 0.759, 0.41),
  treacle = mat('wood', 0x593f2f, 0.88, 0.34)
const cream = mat('flake', 0xf9e5ba, 1.37, 0.3)
const rusty = mat('rust', 0xab6443, 0.44, 0.53)
const cloth = (c: number) => mat('stucco', c, 0.27, 0.12)
function vestibule() {
  box(concrete, [25.43, -0.056, 0], 3, 0.106, 2.63)
  // 26 cm encaustic tiles. Individual beds and crazing, with a slightly raised lip.
  for (let j = -5; j <= 5; j++)
    for (let i = 0; i < 10; i++) {
      const x = 25.47 + j * 0.26,
        z = (i - 4.5) * 0.26
      at([x, rand(-0.002, 0.002), z], [-half, 0, pick([0, 0, pi, half])], () => {
        panel(
          {
            ...print('entry', 0.004, [0.005, 0.007, 0.49, 0.985]),
            color: pick([0xb5a989, 0xe4d4b7, 0xd5c5a3]),
            spec: 0.59,
          },
          [0, 0, 0],
          0.257,
          0.257,
        )
        if (rand() < 0.19)
          wire(
            treacle,
            [
              [-0.124, -0.07, 0.001],
              [-0.036, -0.023, 0.001],
              [0.018, -0.03, 0.001],
              [0.089, 0.019, 0.001],
              [0.125, 0.016, 0.001],
            ],
            0.0008,
            7,
            3,
          )
      })
    }
  box(mould, [25.42, 2.605, 0], 3.05, 0.11, 2.75)
  box(treacle, [24.026, 0.016, 0], 0.176, 0.039, 0.943)
  for (const s of sides) {
    box(mould, [24.055, 1.276, s * 0.903], 0.087, 2.55, 0.86)
    box(mould, [25.459, 1.277, s * 1.355], 3.02, 2.562, 0.12)
    box(paint, [25.46, 0.515, s * 1.29], 2.96, 1.03, 0.024)
    box(treacle, [25.45, 1.061, s * 1.278], 2.94, 0.049, 0.044)
    box(treacle, [25.45, 0.064, s * 1.268], 2.94, 0.123, 0.071)
    box(chestnut, [26.895, 1.19, s * 0.85], 0.165, 2.38, 0.095)
    box(cream, [24.12, 1.08, s * 0.531], 0.044, 2.16, 0.105)
    for (let i = 0; i < 6; i++) {
      const z = s * (1.225 - 0.062 * i),
        y = rand(2.33, 2.499)
      wire(
        pick(rubber),
        [
          [24.09, y, z],
          [24.7, y - rand(0.02, 0.16), z],
          [25.77, y - 0.09, z + 0.062],
          [26.3, y, z],
          [26.94, y - 0.04, z],
        ],
        rand(0.007, 0.022),
        21,
      )
    }
  }
  box(mould, [24.053, 2.325, 0], 0.11, 0.452, 1)
  box(chestnut, [26.883, 2.357, 0], 0.14, 0.114, 1.73)
  box(cream, [24.114, 2.129, 0], 0.057, 0.111, 1.16)
  // Ceramic fuses, glass meter drums and cloth-insulated cable tails.
  at([25.843, 0, -1.276], 0, () => {
    box(treacle, [0, 1.585, 0.036], 1.139, 0.802, 0.055)
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 0.349
      box(black, [x, 1.632, 0.105], 0.226, 0.339, 0.099)
      box(grey, [x, 1.634, 0.159], 0.199, 0.304, 0.041)
      box(black, [x, 1.648, 0.188], 0.19, 0.263, 0.025)
      panel(print('entry', 0.08, [0.886, 0.01 + i * 0.293, 0.109, 0.273]), [x, 1.67, 0.201], 0.131, 0.14)
      for (const s of sides) {
        rod(brass, [x + s * 0.071, 1.539, 0.199], [x + s * 0.071, 1.539, 0.207], 0.006)
        wire(
          pick(rubber),
          [
            [x + s * 0.035, 1.49, 0.13],
            [x + s * 0.052, 1.354, 0.11],
            [x + s * 0.099, 1.227, 0.109],
            [x + s * 0.068, 1.19, 0.037],
          ],
          0.008,
        )
        wire(
          pick(rubber),
          [
            [x + s * 0.039, 1.77, 0.145],
            [x + s * 0.058, 1.934, 0.105],
            [x + s * 0.077, 2.111, 0.061],
            [x + s * 0.04, 2.55, 0.06],
          ],
          0.011,
        )
      }
      box(black, [x, 1.325, 0.117], 0.121, 0.125, 0.071)
      rod(plain(0xdfd3b3), [x, 1.319, 0.151], [x, 1.319, 0.206], 0.046, 0.037)
      box(brass, [x, 1.32, 0.207], 0.047, 0.008, 0.006)
    }
    fusebox(0.808, 1.745, 0.295, 0.48, 0.089)
    box(chestnut, [-0.097, 0.451, 0.246], 1.65, 0.066, 0.42)
    for (const x of [-0.797, 0.598])
      for (const z of [0.09, 0.409]) box(treacle, [x, 0.228, z], 0.057, 0.45, 0.057)
    box(treacle, [-0.094, 0.146, 0.254], 1.527, 0.036, 0.34)
    solid([-0.09, 0, 0.23], 1.664, 0.48)
    for (const x of [-0.63, -0.28, 0.071, 0.411]) at([x, 0.164, 0.093], rand(-0.14, 0.14), slippers)
    carton([0.355, 0.484, 0.199], 0.401, 0.249, 0.307)
    at([-0.65, 0.484, 0.114], 0.446, slippers)
    paper(2, [-0.964, 1.436, 0.018], 0.26, 0.366, -0.08)
  })
  at([25.58, 0, 1.27], pi, () => {
    box(chestnut, [0.464, 1.91, 0.032], 1.5, 0.128, 0.062)
    for (let n = 0; n < 5; n++) {
      const x = 0.091 + n * 0.241
      wire(
        brass,
        [
          [x, 1.91, 0.032],
          [x, 1.878, 0.137],
          [x, 1.941, 0.165],
        ],
        0.011,
        7,
      )
      oval(brass, [x, 1.948, 0.166], 0.03)
      if (n === 2) continue
      const c = mat('metal', pick([0xe2a823, 0x244c45, 0xb1b9a4, 0x50698b]), 0.82, 0.37)
      at([x, 1.934, 0.169], 0, () => {
        // Raincapes with gathered hoods, rippling hems and snaps.
        skin(c, 24, 13, (u, v) => {
          const a = u * tau,
            r = (0.028 + 0.126 * Math.min(1, v * 5) + 0.019 * sin(7 * a + v * 2)) * (1 - 0.14 * sin(v * 3.6))
          return [r * sin(a), -v * (1.256 + 0.04 * sin(a * 4 + n) + n * 0.049), r * 0.63 * cos(a) + 0.048 * v]
        })
        oval(c, [0, -0.115, 0.038], 0.181, 0.232, 0.187)
        for (let i = 0; i < 5; i++) oval(brass, [0.004, -0.216 - 0.193 * i, 0.111 + i * 0.007], 0.012)
      })
    }
    panel(print('entry', 0.064, [0.503, 0.007, 0.372, 0.985]), [-0.347, 1.551, 0.007], 0.376, 0.51)
    for (const s of sides) box(plain(0xb39d6d), [-0.347 + s * 0.137, 1.806, 0.011], 0.067, 0.026, 0.004)
    wire(
      steel,
      [
        [-1.072, 2.556, 0.102],
        [-1.072, 2.221, 0.102],
        [-0.626, 2.112, 0.102],
        [-0.619, 1.155, 0.102],
      ],
      0.038,
    )
    valve([-0.619, 1.278, 0.122], 0.054)
    rod(copper, [-0.619, 1.161, 0.102], [-0.619, 1.161, 0.437], 0.023)
    rod(brass, [-0.619, 1.161, 0.433], [-0.619, 1.046, 0.433], 0.027)
  })
  at([26.199, 0, 0.83], 0, () => {
    solid([0, 0, 0], 0.5, 0.5)
    // Spun aluminium drip tray, a tide ring the exact size of the pail.
    rod(grey, [0, 0.005, 0], [0, 0.018, 0], 0.264, 0.272, 40)
    rod(rim, [0, 0.016, 0], [0, 0.081, 0], 0.269, 0.289, 40, false)
    rod(rim, [0, 0.082, 0], [0, 0.016, 0], 0.285, 0.265, 40, false)
    at([0, 0, 0], [half, 0, 0], () => {
      loop(rim, [0, 0, -0.081], 0.287, 0.006, 44)
      for (const r of [0.17, 0.175, 0.184, 0.191, 0.215, 0.247])
        loop(r === 0.247 ? rim : rusty, [0, 0, -0.0185], r, 0.002, 32)
    })
    light([0, 0.729, -0.291], 0xffd495, 0.238, [0.19, 0.1, 0.14], 1.26)
  })
  at([24.504, 0, 0.907], 0.17, slippers)
  bulb([25.743, 2.22, 0.175], 0.37, 1.387)
  light([24.517, 1.366, -0.319], 0x91c0cb, 0.224, [0.46, 0.51, 0.42], 2.48)
}
function hangings() {
  // Soft indirect bounce from fluorescent tubes into the aisle and under the tables.
  for (const x of [28.66, 31.47, 33.986]) {
    light([x, 1.9, 0], 0xc3ede4, 0.436, [1.32, 0.449, 0.612], 3.92)
    for (const s of sides) light([x, 0.544, s * 0.816], 0xf3cc87, 0.089, [1.055, 0.279, 0.415], 1.942)
  }
  for (const [idx, x] of [30.177, 33.766].entries()) {
    const h = 2.346
    wire(
      rubber[1],
      [
        [x, h + 0.34, -3],
        [x, h + 0.1, -1.37],
        [x, h, 0],
        [x, h + 0.09, 1.276],
        [x, h + 0.34, 3],
      ],
      0.011,
      32,
    )
    for (const s of sides)
      for (let i = 0; i < 3; i++) {
        const z = s * (0.411 + i * 0.638),
          y = h + 0.065 * Math.abs(z),
          width = 0.624,
          height = rand(0.952, 1.423)
        const tone = pick([0xd6c4a6, 0x70888c, 0xe9dfc1, 0x9d5044, 0xe5d1b6, 0x777054])
        const c = i === 1 ? mat('quilt', tone, 0.838, 0.16) : mat('porcelain', tone, 1.18, 0.077)
        moving('linen' + idx + (s > 0 ? 'R' : 'L'), () =>
          at([x, y, z], -half, () => {
            const wave = (u: number, v: number): XYZ => [
              (u - 0.5) * width * (1 + 0.047 * v) + 0.024 * sin(v * 6 + u * 3),
              -v * (height + 0.027 * cos(u * 11)) + 0.014 * u,
              0.038 * sin(25 * u + v * 1.8 + i) + 0.012 * sin(u * 68) + 0.14 * v * v,
            ]
            skin(c, 42, 20, wave)
            for (const v of [0.964, 0.979, 0.038])
              wire(
                i === 1 ? cream : treacle,
                Array.from({ length: 24 }, (_, j) => wave(j / 23, v)),
                0.0023,
                23,
                4,
              )
            for (const a of [-0.251, 0.238]) {
              at([a, 0, 0.003], [0, 0, rand(-0.21, 0.21)], () => {
                box(pine, [0, 0, 0], 0.021, 0.096, 0.026)
                box(iron, [0, 0, 0], 0.023, 0.012, 0.027)
              })
            }
          }),
        )
      }
  }
  for (let i = 0; i < 6; i++)
    moving('offcut' + i, () =>
      at([29.8 + i * 0.475, 0.012, Math.sin(i * 5) * 0.56], i * 2.13, () => {
        skin(i % 2 ? cream : cloth(0x923b32), 6, 5, (u, v) => [
          (u - 0.5) * 0.126,
          0.004 * cos(8 * u + v * 2),
          (v - 0.5) * 0.212,
        ])
      }),
    )
}
function loftStairs() {
  const oak = mat('wood', 0xc89764, 0.793, 0.59)
  for (const s of sides) {
    box(mould, [37.103, 1.409, s * 0.699], 4.613, 2.969, 0.145)
    box(treacle, [37.125, 1.416, s * 0.621], 4.627, 2.857, 0.029)
    for (let i = 0; i < 24; i++) {
      const x = 34.91 + i * 0.191
      at([x, 1.417, s * 0.594], [0, 0, half], () =>
        box(pick([chestnut, treacle, chestnut, oak]), [0, 0, 0], 2.838, rand(0.181, 0.19), 0.022),
      )
      for (const y of [1.721, 2.68]) rod(iron, [x, y, s * 0.585], [x, y, s * 0.577], 0.006)
    }
    for (const x of [35.132, 36.867, 38.66]) box(treacle, [x, 1.427, s * 0.554], 0.113, 2.846, 0.086)
    ribbon(chestnut, [34.858, 0.042, s * 0.527], [36.978, 1.548, s * 0.527], 0.171, 0.096)
    wire(
      oak,
      [
        [34.913, 0.827, s * 0.503],
        [35.172, 1.037, s * 0.491],
        [36.782, 2.082, s * 0.491],
        [37.212, 2.176, s * 0.491],
        [39.38, 2.181, s * 0.491],
      ],
      0.036,
      30,
      12,
    )
    for (const x of [35.053, 35.68, 36.314, 37.022, 38.66]) {
      const y = Math.min(2.154, 0.917 + 0.692 * (x - 35))
      rod(brass, [x, y - 0.107, s * 0.583], [x, y - 0.04, s * 0.49], 0.016)
    }
  }
  box(concrete, [37.112, 2.924, 0], 4.68, 0.168, 1.414)
  box(chestnut, [34.9, -0.052, 0], 0.31, 0.093, 1.21)
  for (let i = 0; i < 8; i++) {
    const x = 35.087 + i * 0.25,
      y = 0.18 * (i + 1)
    box(treacle, [x - 0.106, y - 0.116, 0], 0.038, 0.217, 1.164)
    at([x - 0.019, y - 0.029, 0], half, () => {
      box(pick([oak, chestnut]), [0, 0, 0], 1.168, 0.055, 0.286)
      rod(oak, [-0.545, 0.009, 0.141], [0.545, 0.009, 0.141], 0.019)
      for (const s of sides)
        for (const z of [-0.072, 0.104]) rod(iron, [s * 0.44, 0.025, z], [s * 0.44, 0.03, z], 0.008)
      for (let j = 0; j < 21; j++) {
        const a = rand(-0.37, 0.28)
        box(pick([treacle, pine]), [a, 0.028, rand(-0.13, 0.13)], rand(0.012, 0.245), 0.0009, 0.002)
      }
    })
  }
  for (let i = 0; i < 15; i++) {
    const x = 37.042 + i * 0.165
    at([x, 1.417, 0], half, () =>
      box(pick([chestnut, oak, treacle]), [0, 0, 0], 1.164, 0.043, i > 3 && i < 11 ? 0.144 : 0.161),
    )
  }
  for (const x of [35.1, 36.421, 37.885, 39.238]) box(treacle, [x, 2.791, 0], 0.129, 0.11, 1.171)
  for (let i = 0; i < 8; i++) {
    const z = 0.105 + i * 0.055
    wire(
      pick(rubber),
      [
        [34.831, 2.664, z],
        [36.42, 2.687, z],
        [37.099, rand(2.57, 2.69), z - 0.068],
        [37.88, 2.69, z],
        [39.37, 2.673, z],
      ],
      rand(0.008, 0.019),
      21,
    )
  }
  // The upstairs walkway is built over a second work bay.
  box(treacle, [38.23, 0.081, 0], 2.598, 0.139, 1.334)
  box(chestnut, [38.121, 0.845, 0], 1.372, 0.072, 0.729)
  for (let j = 0; j < 14; j++) {
    const x = 37.681 + (j % 6) * 0.135,
      z = j % 2 ? 0.181 : -0.196
    rod(pick([cream, cloth(0x962c32), cloth(0x4d6c92)]), [x, 0.861, z], [x, 1.067, z], 0.052)
    rod(pine, [x, 1.069, z], [x, 1.124, z], 0.019)
  }
  box(black, [38.19, 0.948, 0], 0.483, 0.105, 0.113)
  rod(lit(0xc5efdf), [37.378, 1.14, -0.406], [38.942, 1.14, -0.406], 0.025)
  light([38.112, 1.197, -0.353], 0xb9ffe7, 0.607, [1.178, 0.04, 0.11], 1.242)
  bulb([35.642, 2.567, -0.249], 0.289, 0.921)
  light([35.382, 1.35, 0.162], 0xffca97, 0.352, [0.49, 0.267, 0.35], 2.58)
  light([36.755, 2.28, -0.241], 0x9cbdbb, 0.189, [0.5, 0.311, 0.22], 1.94)
  light([38.067, 1.994, 0.152], 0xffce97, 0.134, [0.406, 0.371, 0.357], 1.97)
  rod(iron, [38.696, 2.529, -0.576], [38.696, 2.529, -0.412], 0.041)
  oval(lit(0xffaf72, 3), [38.696, 2.529, -0.41], 0.112)
  light([38.656, 2.456, -0.348], 0xffb76b, 0.378, [0.117, 0.1, 0.143], 2.818)
}
function boarded() {
  // Vertical planks leave a true gap. The two ends behind the battens
  // conceal the edge of the parallax view when seen obliquely.
  box(black, [0, 1.081, -0.171], 1.324, 2.18, 0.029)
  for (const s of sides) {
    for (let j = 0; j < 3; j++) {
      const x = s * (0.143 + j * 0.178)
      at([x, 1.078, 0], [0, 0, half], () => {
        box(pick([oakDoor, chestnut, treacle]), [0, 0, 0], 2.168, 0.175, 0.068)
        for (let k = 0; k < 20; k++)
          box(
            pick([treacle, pine]),
            [rand(-1, 1), rand(-0.074, 0.072), 0.0342],
            rand(0.018, 0.173),
            rand(0.0005, 0.0016),
            0.001,
          )
      })
    }
    box(treacle, [s * 0.556, 1.086, 0.063], 0.087, 2.173, 0.116)
    box(chestnut, [s * 0.585, 1.081, 0.11], 0.137, 2.168, 0.079)
  }
  box(treacle, [0, 2.15, 0.081], 1.412, 0.132, 0.125)
  box(oakDoor, [0, 2.102, 0.114], 1.376, 0.093, 0.102)
  // Worn ivory patch on the right-hand jamb for a decade of pencil scratches.
  box(cream, [0.48, 1.066, 0.159], 0.269, 2.057, 0.037)
  for (const [y, a] of [
    [0.242, 0.168],
    [0.776, -0.24],
    [1.918, 0.074],
  ])
    at([-0.079, y, 0.078], [0, 0, a], () => {
      box(oakDoor, [0, 0, 0], 1.059, 0.141, 0.061)
      for (let k = 0; k < 32; k++)
        box(
          pick([treacle, pine]),
          [rand(-0.431, 0.41), rand(-0.061, 0.061), 0.031],
          rand(0.021, 0.179),
          0.001,
          0.001,
        )
      for (const x of [-0.401, -0.206, 0.023, 0.364]) {
        if (x === 0.364 && y === 1.918) continue
        rod(black, [x, 0, 0.031], [x, 0, 0.034], 0.014)
        rod(iron, [x, 0, 0.034], [x, 0, 0.039], 0.011)
      }
    })
  for (const y of [0.054, 1.998]) box(brass, [0.481, y, 0.179], 0.029, 0.013, 0.004)
  const [x, y, z] = loose
  rod(black, [x, y, 0.107], [x, y, 0.111], 0.013)
  moving('lastNail', () => {
    rod(steel, [x, y, 0.05], [x, y, z], 0.005)
    rod(iron, [x, y, z], [x, y, z + 0.007], 0.018)
    box(rim, [x - 0.003, y + 0.008, z + 0.008], 0.016, 0.002, 0.001)
  })
  box(iron, [-0.433, 1.114, 0.059], 0.11, 0.178, 0.028)
  loop(brass, [-0.433, 1.048, 0.094], 0.063, 0.009)
  rod(brass, [-0.433, 1.114, 0.064], [-0.433, 1.114, 0.104], 0.021)
  light([0.296, 1.57, 0.67], 0xffbc7c, 0.299, [0.328, 0.36, 0.268], 1.973)
  light([-0.054, 1.46, 0.086], 0x9bdce3, 0.069, [0.091, 0.54, 0.05], 0.73)
}
const loose: XYZ = [0.284, 1.945, 0.121],
  oakDoor = mat('wood', 0xce925c, 1.18, 0.44)
export function tailor() {
  area(11, () => at([0, storey, axis], 0, vestibule))
  area(12, () => at([0, storey, axis], 0, hangings))
  area(13, () => at([0, storey, axis], 0, loftStairs))
  area(15, () => at([43.85, 3.42, axis], -half, boarded))
}
