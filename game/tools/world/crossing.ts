// Between the two kitchens. Deck level is the origin here. Along the
// crossing +X is forward and +Z is the side where two people can pass.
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
  wire,
  type XYZ,
} from './geometry'
import {
  black,
  brass,
  bucket,
  bulb,
  carton,
  concrete,
  copper,
  crate,
  downpipe,
  grey,
  iron,
  mould,
  paint,
  paper,
  rubber,
  scarlet,
  shrine,
  sign,
  steel,
  strip,
  valve,
  verdigris,
} from './fixtures'
import { flatNames } from './flat-labels'
import { slippers } from './household'

const half = pi / 2
const oxide = mat('rust', 0xac7055, 0.55, 0.68)
const pipe = mat('rust', 0x80958b, 0.66, 0.73)
const tar = mat('wood', 0x56463a, 0.83, 0.65)
const teak = mat('wood', 0xac6f51, 1.07, 0.39)
const string = mat('cement', 0xdfce95, 0.28, 0.13)
const rattan = mat('wood', 0xe1b979, 0.48)
const gloss = mat('metal', 0xb5b0a6, 0.22, 0.92)
const plaster = mat('stucco', 0xe0d3bb, 1.8, 0.1)

function deck() {
  // Rotate the board so the long grain runs across the bridge. The same
  // transform carries the screws, split ends and old nail holes.
  for (let i = 0; i < 32; i++) {
    const x = 10.075 + 0.25 * i
    const w = rand(0.231, 0.244)
    const h = rand(0.054, 0.071)
    const length = rand(1.157, 1.198)
    const tone = pick([0x95725a, 0x8a745f, 0xa4866c, 0x726354, 0x756656, 0x786358, 0x9f8463])
    const grain = mat('wood', tone, rand(0.86, 1.46), rand(0.67, 0.93))
    at([x, rand(-0.008, 0.003), 0], [rand(-0.023, 0.023), half, rand(-0.008, 0.008)], () => {
      box(grain, [0, -h / 2, 0], length, h, w)
      for (const s of sides) {
        // Worn edge and a split travelling in from the exposed end.
        at([0, -0.004, s * (w / 2 - 0.001)], [s * 0.76, 0, 0], () =>
          box(grain, [0, 0, 0], length, 0.006, 0.007),
        )
        if (rand() < 0.72) {
          const z = rand(-0.09, 0.09)
          const t = rand(0.31, 0.51)
          ribbon(tar, [s * length * 0.5, 0.0008, z], [s * t, 0.0008, z + 0.004], 0.003, 0.0018)
          ribbon(tar, [s * t, 0.0008, z + 0.004], [s * (t - 0.035), 0.0008, z + 0.001], 0.0016, 0.0015)
        }
        for (const f of sides) {
          const a = s * rand(0.385, 0.427),
            b = f * rand(0.061, 0.088)
          rod(tar, [a, 0, b], [a, 0.001, b], 0.015, 0.012, 8)
          if (rand() < 0.055) continue
          rod(rand() < 0.58 ? gloss : oxide, [a, 0.001, b], [a, 0.003, b], 0.009, 0.007, 7)
          if (i % 4 === 0) box(iron, [a, 0.0031, b], 0.012, 0.0005, 0.0018)
        }
      }
    })
  }
}

function joist(x: number, z: number, length: number) {
  box(steel, [x, -0.17, z], length, 0.183, 0.021)
  for (const y of [-0.072, -0.264]) box(oxide, [x, y, z], length, 0.026, 0.102)
}

function outrigger() {
  for (const z of [-0.41, 0.41]) joist(13.95, z, 8.31)
  joist(13.95, 1.5, 2.11)
  for (let i = 0; i <= 8; i++) {
    const x = 9.95 + i
    const out = i >= 3 && i <= 5
    box(steel, [x, -0.32, out ? 0.49 : 0], 0.091, 0.085, out ? 2.14 : 1.14)
    if (out) ribbon(iron, [x, -0.796, 0.41], [x, -0.34, 1.52], 0.088, 0.088)
    for (const s of sides) {
      box(iron, [x, -0.52, s * 0.41], 0.064, 0.59, 0.063)
      if (i !== 8) ribbon(steel, [x, -0.8, s * 0.41], [x + 1, -0.26, s * 0.41], 0.055, 0.048)
    }
  }
  for (const s of sides) box(oxide, [13.95, -0.81, s * 0.41], 8.18, 0.083, 0.07)
  // The passing place was built later. The outer boards rest on three
  // cantilevered braces and the two longitudinal beams of the footbridge.
  for (let i = 0; i < 5; i++) {
    const z = 0.7 + i * 0.203
    box(
      mat('wood', pick([0x958478, 0xa68d71, 0x796757]), 1.45, 0.79),
      [13.95, -0.029, z],
      2.028,
      0.058,
      0.194,
    )
    for (const x of [13.015, 13.95, 14.885]) {
      rod(gloss, [x, 0, z], [x, 0.004, z], 0.014, 0.011, 6)
    }
  }
  for (const x of [13.015, 13.95, 14.885]) box(iron, [x, -0.107, 1.12], 0.072, 0.096, 1.07)
}

function post(x: number, z: number, wrap: boolean) {
  at([x, 0, z], 0, () => {
    rod(pipe, [0, -0.245, 0], [0, 0.962, 0], 0.023)
    box(oxide, [0, 0.013, 0], 0.102, 0.024, 0.081)
    for (const y of [0.096, 0.467, 0.9]) {
      rod(oxide, [0, y - 0.028, 0], [0, y + 0.028, 0], 0.031)
      rod(iron, [0, y, 0.023], [0, y, 0.042], 0.01, 0.009, 6)
    }
    if (!wrap) return
    const m = pick([string, string, scarlet, black])
    for (let j = 0; j < 7; j++) {
      const y = 0.731 + j * 0.012
      rod(m, [0, y, 0], [0, y + 0.0118, 0], 0.029 + 0.002 * Math.sin(j), 0.03, 8, false)
    }
    for (const s of sides)
      wire(
        m,
        [
          [0, 0.8, 0.025],
          [s * 0.03, 0.784, 0.04],
          [s * 0.027, rand(0.57, 0.71), 0.055],
        ],
        0.006,
        5,
        4,
      )
  })
}

function run(a: number, b: number, z: number, bays: number) {
  rod(steel, [a, 0.954, z], [b, 0.954, z], 0.026)
  for (let i = 0; i < bays; i++) {
    const x = a + (i * (b - a)) / bays,
      end = x + (b - a) / bays
    for (const h of [0.48, 0.255]) {
      wire(
        h > 0.4 ? string : iron,
        [
          [x, h, z],
          [(x + end) * 0.5, h - rand(0.043, 0.124), z + rand(-0.023, 0.023)],
          [end, h, z],
        ],
        h > 0.4 ? 0.013 : 0.007,
        7,
      )
    }
    for (const f of sides) {
      const t = x + f * 0.004
      rod(oxide, [t, 0.954, z], [t + f * 0.062, 0.954, z], 0.034)
    }
  }
}

function rails() {
  for (const s of sides) {
    const z = s * 0.57
    for (let i = 0; i <= 8; i++) {
      if (s === 1 && i === 4) continue
      post(9.95 + i, z, i % 3 === 0 || i === 5)
    }
    if (s === -1) run(9.95, 17.95, z, 8)
    else {
      run(9.95, 12.95, z, 3)
      run(14.95, 17.95, z, 3)
      run(12.95, 14.95, 1.6, 2)
      for (const x of [12.95, 13.95, 14.95]) {
        post(x, 1.6, x !== 13.95)
        if (x !== 13.95) at([x, 0, z], -half, () => run(0, 1.03, 0, 1))
      }
    }
  }
  // Old conduit carrying the lamp lead, following the left rail.
  for (let i = 0; i < 4; i++) {
    const x = 9.95 + i * 2
    wire(
      black,
      [
        [x, 0.876, -0.598],
        [x + 0.84, rand(0.58, 0.82), -0.677],
        [x + 2, 0.874, -0.598],
      ],
      0.008,
      13,
    )
  }
  // An extra bamboo grip tied to the pipe at the outer edge.
  rod(rattan, [12.866, 0.99, 1.602], [15.041, 0.99, 1.602], 0.021, 0.018)
  for (let x = 13.06; x < 15; x += 0.315) rod(tar, [x, 0.99, 1.602], [x + 0.009, 0.99, 1.602], 0.023)
  for (const x of [12.95, 13.95, 14.95]) {
    for (let i = 0; i < 5; i++)
      at([x + 0.008 * (i - 2), 0.968, 1.602], half, () =>
        loop(i === 3 ? iron : string, [0, 0, 0], 0.041, 0.004, 10),
      )
  }
}

function landing(x: number, dir: number) {
  const center = x - dir
  box(mat('cement', 0x8b9690, 1.82, 0.78), [center, -0.091, 0], 2, 0.182, 4.611)
  for (const s of sides) {
    box(steel, [x, -0.124, s * 1.437], 0.037, 0.197, 1.752)
    box(oxide, [center, -0.102, s * 2.306], 2.019, 0.209, 0.025)
    box(steel, [center, -0.224, s * 1.918], 2.05, 0.146, 0.127)
    ribbon(steel, [x - dir * 1.992, -1.676, s * 1.918], [x - dir * 0.136, -0.284, s * 1.918], 0.114, 0.102)
    // Welded landing balusters, heavier and more regular than those over the void.
    at([x, 0, 2.258 * s], dir === 1 ? 0 : pi, () => {
      for (let i = 0; i <= 12; i++) {
        const a = -0.165 * i
        box(i % 6 ? pipe : oxide, [a, 0.455, 0], i % 6 ? 0.016 : 0.043, 1.051, 0.028)
      }
      for (const h of [0.112, 0.785, 0.965]) box(pipe, [-1, h, 0], 2.026, h === 0.965 ? 0.049 : 0.027, 0.052)
    })
    at([x, 0, 0.57 * s], -half * s, () => {
      for (let i = 1; i < 11; i++) box(pipe, [i * 0.1535, 0.441, 0], 0.016, 1.036, 0.028)
      for (const h of [0.112, 0.785, 0.965])
        box(pipe, [0.844, h, 0], 1.698, h === 0.965 ? 0.049 : 0.027, 0.052)
    })
  }
  box(iron, [x - dir * 0.096, 0.005, 0], 0.179, 0.01, 1.144)
  for (let i = -5; i <= 5; i++) {
    box(steel, [x - dir * 0.096, 0.011, i * 0.102], 0.147, 0.004, 0.013)
    rod(gloss, [x - dir * 0.107, 0.011, i * 0.102], [x - dir * 0.107, 0.015, i * 0.102], 0.009, 0.007, 6)
  }
}

// The enamel shade over the wider bay is fed by a makeshift pole. The
// cage keeps the bulb intact when wet laundry hits it.
function lamps() {
  const x = 14.95,
    z = 1.628
  rod(pipe, [x, -0.32, z], [x, 2.573, z], 0.024)
  rod(pipe, [x + 0.064, 2.558, z], [x - 0.658, 2.558, z], 0.021)
  ribbon(steel, [x, 2.136, z], [x - 0.412, 2.558, z], 0.029, 0.026)
  wire(
    black,
    [
      [x, 0.762, z],
      [x + 0.08, 1.427, z],
      [x + 0.043, 2.59, z],
      [x - 0.304, 2.523, z],
      [x - 0.574, 2.565, z],
    ],
    0.009,
  )
  for (const y of [0.951, 1.246, 2.181, 2.558]) box(oxide, [x + 0.017, y, z], 0.107, 0.041, 0.065)
  at([x - 0.574, 2.154, z], 0, () => {
    bulb([0, 0, 0], 0.408, 1.423)
    for (let i = 0; i < 8; i++)
      at([0, 0, 0], (i * pi) / 4, () =>
        wire(
          iron,
          [
            [0, 0.018, 0.083],
            [0, -0.138, 0.081],
            [0, -0.178, 0.06],
            [0, -0.187, 0],
          ],
          0.0038,
          7,
          5,
        ),
      )
    for (const y of [-0.06, -0.123]) at([0, y, 0], [half, 0, 0], () => loop(steel, [0, 0, 0], 0.082, 0.004))
  })
  for (const [x1, x2, low] of [
    [8, 14.95, 2.217],
    [14.95, 19.9, 2.35],
  ])
    wire(
      black,
      [
        [x1, 2.563, z],
        [(x1 + x2) / 2, low, z + 0.142],
        [x2, 2.563, z],
      ],
      0.009,
      20,
    )
  // Cool, broad spill from the opening above and the lit floors below.
  light([11.02, 3.115, -1.218], 0x9ed0e3, 2.13, [3.9, 0.31, 1.65], 5.72)
  light([16.265, 3.766, -0.635], 0x94c9d8, 2.64, [4.65, 0.22, 2.45], 6.04)
  light([13.269, -1.312, -1.615], 0xff783a, 0.624, [1.3, 0.4, 0.75], 3.12)
}

function kitchenSide() {
  box(steel, [0, 0.004, -0.044], 0.948, 0.008, 0.158)
  for (const s of sides) {
    box(mould, [s * 0.865, 1.347, -0.038], 0.812, 2.697, 0.082)
    box(paint, [s * 0.865, 0.534, 0.006], 0.812, 1.068, 0.022)
    box(iron, [s * 0.865, 1.077, 0.015], 0.812, 0.03, 0.028)
    box(steel, [s * 0.484, 1.061, 0.011], 0.078, 2.122, 0.064)
    for (const y of [0.209, 1.018, 1.925])
      rod(oxide, [s * 0.484, y, 0.04], [s * 0.484, y, 0.056], 0.012, 0.009, 6)
  }
  box(mould, [0, 2.396, -0.038], 0.933, 0.606, 0.082)
  box(steel, [0, 2.124, 0.012], 1.07, 0.076, 0.067)
  box(black, [0, 2.354, 0.021], 0.774, 0.28, 0.025)
  for (let i = 0; i < 5; i++)
    at([0, 2.231 + i * 0.058, 0.056], [0.61, 0, 0], () => box(verdigris, [0, 0, 0], 0.804, 0.031, 0.085))
  downpipe(-1.036, 0.103, 0.069, grey, 2.745)
  downpipe(1.14, 0.071, 0.028, copper, 2.737)
  valve([1.141, 0.967, 0.093], 0.065)
  box(iron, [-0.727, 1.746, 0.035], 0.302, 0.181, 0.048)
  panel(print('residence', 0.137, [...flatNames.unit3]), [-0.727, 1.746, 0.061], 0.298, 0.177)
  for (const s of sides)
    rod(iron, [-0.727 + s * 0.133, 1.743, 0.061], [-0.727 + s * 0.133, 1.743, 0.067], 0.005)
  paper(3, [0.811, 1.449, 0.007], 0.288, 0.42, 0.038)
  box(oxide, [0.841, 2.416, 0.162], 0.082, 0.049, 0.343)
  bulb([0.84, 2.264, 0.29], 0.157, 0.949)
  light([0, 1.453, 1.14], 0x87bdc6, 0.468, [1.12, 0.54, 0.754], 2.866)
}

function pencil() {
  const lead = plain(0x4f352c)
  const red = { ...plain(0xc72b1e, 0.02), glow: 0.138 }
  const numerals = ['014532', '0145423', '05412', '105423', '1053245', '012', '014505324']
  const grid = [
    [0, 1],
    [0.59, 1],
    [0.59, 0],
    [0, 0],
    [0.59, 0.5],
    [0, 0.5],
  ]
  for (const [i, h] of [0.874, 0.966, 1.074, 1.156, 1.252, 1.334, 1.394, 1.561].entries()) {
    const m = i < 6 ? lead : red
    const x = rand(-0.072, -0.049)
    const dy = rand(-0.007, 0.007)
    ribbon(m, [x, h, 0], [rand(0.038, 0.066), h + dy, 0], 0.004, 0.0015)
    ribbon(m, [x, h - 0.004, 0], [x + 0.033, h + 0.002, 0], 0.002, 0.001)
    if (i >= numerals.length) continue
    ribbon(m, [x + 0.018, h + 0.012, 0], [x + 0.026, h - 0.007, 0], 0.002, 0.001)
    // 1982 to 1988, then the same undated red mark as the one at home.
    for (const [k, code] of [numerals[6], numerals[i]].entries()) {
      const marks = Array.from(code, n => {
        const [a, b] = grid[Number(n)]
        return [
          0.032 * k + 0.032 * a + 0.004 * b - 0.021,
          h + 0.011 + 0.031 * b + (dy * k) / 2,
          0.0001,
        ] as XYZ
      })
      for (let j = 1; j < marks.length; j++) ribbon(lead, marks[j - 1], marks[j], 0.0025, 0.001)
    }
  }
  // Handwritten 明 with the same heights as the boarded doorway in 204.
  const strokes = [
    [
      [0, 0],
      [0, 7],
      [3.1, 7],
      [3.1, 0.7],
      [0, 0.7],
    ],
    [
      [0, 4],
      [3.1, 4],
    ],
    [
      [3.3, -1],
      [4.6, 1.8],
      [4.6, 8],
      [8, 8],
      [8, -0.6],
      [6.4, 0.2],
    ],
    [
      [4.6, 5.5],
      [8, 5.5],
    ],
    [
      [4.6, 2.8],
      [8, 2.8],
    ],
  ]
  for (const stroke of strokes) {
    const p = stroke.map(([x, y]) => [-0.051 + x * 0.012 + y * 0.0009, 1.607 + y * 0.011, 0.0008] as XYZ)
    for (let i = 1; i < p.length; i++) ribbon(red, p[i - 1], p[i], rand(0.004, 0.006), 0.002)
  }
}

function door() {
  for (const s of sides) {
    box(plaster, [s * 0.74, 1.235, -0.081], 0.511, 2.48, 0.125)
    box(teak, [s * 0.535, 1.072, 0.018], 0.112, 2.144, 0.126)
    box(tar, [s * 0.487, 1.056, 0.068], 0.021, 2.112, 0.042)
    box(tar, [s * 0.662, 1.111, 0.038], 0.039, 2.222, 0.063)
    box(mat('flake', 0xe9cf9a, 0.65), [s * 0.572, 1.081, 0.078], 0.149, 2.162, 0.028)
    for (const y of [0.171, 0.729, 1.913, 2.098])
      rod(oxide, [s * 0.636, y, 0.09], [s * 0.636, y, 0.095], 0.005)
  }
  at([0.572, 0, 0.093], 0, pencil)
  box(tar, [0, 2.153, 0.016], 1.317, 0.137, 0.172)
  box(teak, [0, 2.09, 0.097], 1.349, 0.042, 0.059)
  box(plaster, [0, 2.302, -0.086], 1.1, 0.425, 0.122)
  box({ ...mat('glass', 0xee9257, 0.58), glow: 0.897 }, [0, 2.312, -0.012], 0.945, 0.186, 0.039)
  for (let i = -5; i <= 5; i++) box(iron, [i * 0.091, 2.315, 0.047], 0.017, 0.218, 0.025)
  box(teak, [0, 2.424, 0.021], 1.021, 0.057, 0.15)
  for (const s of sides) box(teak, [s * 0.489, 2.313, 0.021], 0.047, 0.205, 0.15)
  // Slivers of kitchen light between the hinges and threshold.
  moving('farLeaf', () => {
    box(lit(0xffad5b, 0.89), [0, 0.025, -0.025], 0.89, 0.006, 0.004)
    box(teak, [0, 1.05, -0.051], 0.932, 2.05, 0.012)
    for (const y of [0.152, 0.93, 1.941]) box(tar, [0, y, -0.07], 0.919, 0.099, 0.031)
    box(iron, [0.369, 1.021, -0.079], 0.166, 0.119, 0.057)
    rod(brass, [0.395, 1.032, -0.11], [0.395, 1.032, -0.174], 0.021)
    oval(brass, [0.395, 1.032, -0.168], 0.071, 0.071, 0.06)
    rod(steel, [0.181, 1.302, -0.093], [0.458, 1.302, -0.093], 0.013)
    for (const x of [0.259, 0.418]) box(iron, [x, 1.302, -0.08], 0.057, 0.083, 0.036)
    box(tar, [0, 1.053, -0.024], 0.945, 2.054, 0.045)
    for (const s of sides) {
      at([s * 0.413, 1.051, 0.009], [0, 0, half], () => box(teak, [0, 0, 0], 2.053, 0.116, 0.025))
      for (const [y, h] of [
        [0.492, 0.668],
        [1.481, 0.824],
      ]) {
        const x = s * 0.174
        at([x, y, 0.001], [0, 0, half], () => box(teak, [0, 0, 0], h, 0.283, 0.027))
        for (const t of sides) {
          box(tar, [x + t * 0.143, y, 0.023], 0.027, h + 0.031, 0.026)
          box(tar, [x, y + t * h * 0.5, 0.023], 0.303, 0.031, 0.026)
          box(teak, [x + t * 0.158, y, 0.031], 0.014, h + 0.05, 0.015)
          box(teak, [x, y + t * (h * 0.5 + 0.016), 0.031], 0.318, 0.012, 0.015)
        }
      }
    }
    box(teak, [0, 1.023, 0.015], 0.045, 1.984, 0.035)
    for (const [y, h] of [
      [0.096, 0.14],
      [0.946, 0.152],
      [2.008, 0.124],
    ])
      box(teak, [0, y, 0.016], 0.718, h, 0.042)
    for (const y of [0.236, 0.956, 1.789]) {
      box(oxide, [-0.438, y, 0.023], 0.084, 0.127, 0.016)
      rod(brass, [-0.472, y - 0.068, 0.031], [-0.472, y + 0.068, 0.031], 0.013)
      for (const s of sides) rod(brass, [-0.417, y + s * 0.046, 0.032], [-0.417, y + s * 0.046, 0.039], 0.006)
    }
    box(iron, [0.395, 1, 0.043], 0.108, 0.237, 0.025)
    for (const s of sides)
      for (const t of sides)
        rod(brass, [0.395 + s * 0.039, 1 + t * 0.098, 0.056], [0.395 + s * 0.039, 1 + t * 0.098, 0.06], 0.005)
    rod(brass, [0.395, 1.033, 0.056], [0.395, 1.033, 0.074], 0.041, 0.032, 16)
    rod(copper, [0.395, 1.033, 0.073], [0.395, 1.033, 0.121], 0.018)
    oval(brass, [0.395, 1.033, 0.132], 0.081, 0.081, 0.062, 18)
    rod(brass, [0.395, 0.934, 0.056], [0.395, 0.934, 0.07], 0.022)
    box(black, [0.395, 0.934, 0.071], 0.004, 0.021, 0.004)
    rod(brass, [0, 1.505, 0.036], [0, 1.505, 0.054], 0.021, 0.017)
    rod(black, [0, 1.505, 0.053], [0, 1.505, 0.056], 0.011)
    at([0, 1.775, 0.044], [0, 0, -0.042], () => sign('fortune', [0, 0, 0], 0.247, 0.247))
    box(brass, [0, 0.991, 0.042], 0.255, 0.078, 0.021)
    box(black, [0, 0.991, 0.053], 0.217, 0.047, 0.016)
    at([0, 0.997, 0.061], [-0.27, 0, 0], () => box(copper, [0, 0, 0], 0.215, 0.037, 0.007))
  })
  light([0, 0.061, 0.087], 0xffa34b, 0.106, [0.686, 0.023, 0.04], 0.738)
  light([0.47, 1.512, 0.388], 0xffcd89, 0.215, [0.31, 0.27, 0.242], 1.72)
}

function passage() {
  door()
  box(mat('floor', 0xcbc6b8, 1.54, 0.65), [0, -0.077, 1.94], 2.107, 0.154, 4.12)
  box(concrete, [0, 2.515, 2], 2.266, 0.132, 4.044)
  box(mould, [0, 2.548, 4.021], 2.558, 0.304, 0.133)
  for (const s of sides) {
    box(mould, [1.121 * s, 1.21, 4.021], 0.321, 2.42, 0.133)
    box(steel, [0.985 * s, 1.198, 4.075], 0.073, 2.396, 0.092)
    box(plaster, [s * 1.055, 1.24, 2], 0.161, 2.48, 4.014)
    box(paint, [s * 0.971, 0.572, 2], 0.028, 1.144, 4.01)
    box(grey, [s * 0.949, 1.149, 2], 0.039, 0.026, 4)
    box(tar, [s * 0.952, 0.061, 2], 0.044, 0.118, 4)
    for (let i = 0; i < 5; i++) {
      const x = (0.896 - i * 0.063) * s
      wire(
        pick(rubber),
        [
          [x, 2.351, 0],
          [x, 2.326, 0.795],
          [x + rand(-0.071, 0.073), rand(2.151, 2.281), 1.745],
          [x, 2.343, 2.915],
          [x, 2.331, 4.04],
        ],
        rand(0.009, 0.021),
        14,
      )
    }
    for (const z of [0.774, 2.926]) box(steel, [s * 0.791, 2.294, z], 0.396, 0.021, 0.044)
  }
  downpipe(-0.826, 0.23, 0.057, grey, 2.443)
  valve([-0.826, 1.021, 0.302])
  at([-0.973, 0, 2.013], half, () => {
    for (let j = 0; j < 4; j++)
      paper(j, [j * 0.31 - 0.475, 1.576 + rand(-0.08, 0.09), 0.002], 0.29, 0.406, rand(-0.081, 0.069))
  })
  at([-0.937, 0, 1.793], half, () => {
    carton([0, 0, 0.132], 0.391, 0.312, 0.226)
    carton([0.024, 0.312, 0.132], 0.357, 0.216, 0.239)
  })
  at([0.958, 0, 0.698], -half, shoeRack)
  at([0.973, 1.694, 2.351], -half, extractor)
  at([-0.951, 0.004, 2.723], half, () => shrine([0, 0, 0]))
  at([0.953, 0, 3.26], -half, tap)
  bucket(0.796, 3.26, 0.129)
  crate([-0.803, 0, 3.235], 0.287, 0.211)
  strip([0, 2.347, 3.655], 1.083, 0.941, 0xbde5de)
  bulb([0.208, 2.127, 0.741], 0.33, 1.052)
}

export function crossing() {
  area(10, () =>
    at([0, 1.98, -40.92], 0, () => {
      at([7.95, 0, 0], half, kitchenSide)
      landing(9.95, 1)
      landing(17.95, -1)
      moving('planks', deck)
      outrigger()
      moving('rails', rails)
      clothesPole()
      lamps()
      bucket(9.211, -1.867, 0.171)
      at([8.452, 0, -1.351], half - 0.048, matting)
      crate([8.551, 0, -1.918])
      carton([8.551, 0.289, -1.925], 0.404, 0.248, 0.313)
      crate([18.592, 0, 1.896], 0.477, 0.312)
      at([18.592, 0, 1.896], 0, enamelBottles)
      bucket(19.398, 1.91, 0.161, 0, 0x497373)
      at([18.145, 0, -1.817], 0, herbTin)
      at([18.502, 0, -2.026], 0.473, herbTin)
      at([23.95, 0, 0], -half, passage)
    }),
  )
}

function clothesPole() {
  // Split bamboo strapped to the rail with salvaged telephone wire.
  for (const x of [9.95, 11.95]) {
    ribbon(rattan, [x, -0.151, -0.616], [x, 1.876, -0.783], 0.036, 0.04)
    for (const y of [0.035, 0.878]) {
      for (let i = 0; i < 5; i++) {
        const z = -0.594 - 0.042 * y
        at([x, y + i * 0.012, z], [half, 0, 0], () => {
          wire(
            i === 3 ? scarlet : black,
            [
              [0, 0.068, 0],
              [0.034, 0.061, 0],
              [0.036, -0.089, 0],
              [0, -0.095, 0],
              [-0.039, -0.084, 0],
              [-0.033, 0.063, 0],
              [0, 0.066, -0.012],
            ],
            0.005,
            15,
            5,
          )
        })
      }
    }
  }
  rod(rattan, [9.678, 1.843, -0.748], [12.376, 1.843, -0.748], 0.022, 0.016, 12)
  rod(tar, [12.375, 1.843, -0.748], [12.377, 1.843, -0.748], 0.011)
  for (let x = 9.824; x < 12.37; x += rand(0.331, 0.409)) {
    const r = 0.024 - (x - 9.824) * 0.0022
    rod(teak, [x, 1.843, -0.748], [x + 0.012, 1.843, -0.748], r, r, 10, false)
  }
  for (const x of [9.95, 11.95]) {
    for (let i = -3; i <= 3; i++)
      at([x + i * 0.011, 1.841, -0.765], half, () => loop(string, [0, 0, 0], 0.043, 0.0054, 13))
    wire(
      string,
      [
        [x, 1.838, -0.72],
        [x - 0.036, 1.759, -0.688],
        [x + 0.024, 1.667, -0.697],
        [x + 0.042, 1.614, -0.693],
      ],
      0.005,
      10,
    )
  }
  // A few wire hangers, including an empty child's one.
  for (const [i, x] of [10.43, 10.587, 11.43].entries()) {
    at([x, 1.844, -0.748], [0, i === 2 ? 0.83 : 0.274, 0], () => {
      const coating = i === 2 ? scarlet : i === 0 ? grey : pipe
      const w = i === 2 ? 0.137 : 0.199
      wire(
        coating,
        [
          [0, -0.008, -0.041],
          [0, 0.019, -0.028],
          [0, 0.029, 0.004],
          [0, 0.015, 0.034],
          [0, -0.02, 0.026],
          [0, -0.048, 0.003],
          [0, -0.072, 0],
        ],
        0.0047,
        14,
      )
      wire(
        coating,
        [
          [0, -0.065, 0],
          [-0.026, -0.078, 0],
          [-w, -0.16, 0],
          [-w, -0.183, 0],
          [-0.102, -0.18, 0],
          [0.102, -0.18, 0],
          [w, -0.183, 0],
          [w, -0.159, 0],
          [0.021, -0.077, 0],
          [0, -0.069, 0],
        ],
        0.0043,
        23,
      )
      rod(steel, [0, -0.073, 0], [0, -0.044, 0], 0.007)
    })
  }
  for (const x of [10.156, 10.207, 11.155, 11.583, 11.872]) {
    at([x, 1.854, -0.748], [rand(-0.83, 0.362), 0, 0], () => {
      const finish = pick([scarlet, rattan, verdigris])
      for (const s of sides) {
        ribbon(finish, [0, 0.071, 0.021 * s], [0, 0.016, 0.017 * s], 0.013, 0.009)
        ribbon(finish, [0, 0.016, 0.017 * s], [0, -0.012, 0.024 * s], 0.013, 0.009)
        ribbon(finish, [0, -0.012, 0.024 * s], [0, -0.048, 0.009 * s], 0.013, 0.009)
      }
      rod(steel, [-0.008, 0.034, 0], [0.008, 0.034, 0], 0.011)
    })
  }
}

function enamelBottles() {
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 3; j++) {
      if ((i === 1 && j === 0) || (i === 4 && j === 2)) continue
      const glass = plain(pick([0x273724, 0x374f39, 0x634328]), 0.97)
      const h = rand(0.303, 0.359)
      at([i * 0.083 - 0.166, 0.032, (j - 1) * 0.089], rand(-0.71, 0.71), () => {
        rod(glass, [0, 0, 0], [0, h - 0.122, 0], 0.032, 0.032, 9, false)
        rod(glass, [0, h - 0.122, 0], [0, h - 0.074, 0], 0.032, 0.014, 9, false)
        rod(glass, [0, h - 0.074, 0], [0, h, 0], 0.014, 0.012, 9, false)
        rod(glass, [0, h - 0.013, 0], [0, h, 0], 0.016, 0.016, 10)
        rod(black, [0, h, 0], [0, h + 0.001, 0], 0.009)
        if (i % 2 === 0) rod(plain(0xbbb397), [0, h - 0.068, 0], [0, h - 0.033, 0], 0.015, 0.014, 9, false)
        rod(i % 2 === 0 ? scarlet : string, [0, 0.083, 0], [0, 0.158, 0], 0.033, 0.033, 10, false)
      })
    }
}

// Narrow timber shelves by the jamb. A slipper on its own would suggest
// abandonment too loudly. The pair is lined up as if ready for morning.
function shoeRack() {
  const frame = mat('wood', 0xd4aa7b, 0.768)
  for (const s of sides) {
    for (const z of [0.026, 0.289]) box(teak, [s * 0.304, 0.301, z], 0.028, 0.602, 0.031)
    for (const y of [0.063, 0.231, 0.411, 0.575]) {
      box(frame, [s * 0.298, y - 0.028, 0.155], 0.024, 0.042, 0.289)
      rod(iron, [s * 0.296, y - 0.027, 0.292], [s * 0.296, y - 0.027, 0.308], 0.006)
      for (let j = 0; j < 3; j++)
        box(frame, [0, y, 0.05 + j * 0.044 + (s === 1 ? 0.13 : 0)], 0.586, 0.017, 0.038)
    }
  }
  for (const s of sides) ribbon(tar, [s * 0.289, 0.061, 0], [-s * 0.289, 0.576, 0], 0.026, 0.011)
  at([-0.112, 0.576, -0.005], 0.084, slippers)
  for (const [j, y] of [0.076, 0.244, 0.424].entries()) {
    for (const s of sides) {
      if (j === 2 && s === 1) continue
      const toe = plain(j === 1 ? 0xe2d0b6 : 0x422f27, 0.41)
      for (const f of sides)
        at([0.131 * s + f * 0.054, y, 0.153], rand(-0.161, 0.161), () => {
          oval(black, [0, 0.012, 0], 0.096, 0.031, 0.248, 10)
          oval(toe, [0, 0.037, 0.008], 0.093, 0.064, 0.235, 11)
          oval(toe, [0, 0.055, -0.045], 0.085, 0.092, 0.133, 10)
          oval(black, [0, 0.095, -0.056], 0.068, 0.019, 0.089, 9)
          for (let n = 0; n < 3; n++) {
            const h = 0.076 - 0.005 * n
            wire(
              plain(0xaa9871),
              [
                [-0.024, h - 0.012, n * 0.014],
                [0, h + 0.006, n * 0.014],
                [0.024, h - 0.012, n * 0.014],
              ],
              0.0022,
              4,
              4,
            )
          }
        })
    }
  }
}

function extractor() {
  // Warm, greasy light through a frosted kitchen window on the right.
  box(iron, [0, 0, 0.012], 1.206, 0.921, 0.047)
  for (const s of sides) {
    box(
      { ...mat('glass', s === 1 ? 0xefbd75 : 0x9b927e, 0.522), glow: s === 1 ? 0.74 : 0.35 },
      [s * 0.29, 0, 0.041],
      0.545,
      0.862,
      0.016,
    )
    box(teak, [s * 0.593, 0, 0.08], 0.052, 0.964, 0.163)
    box(teak, [0, s * 0.449, 0.08], 1.239, 0.047, 0.153)
    for (let j = 0; j < 3; j++) box(steel, [s * 0.291, 0.387 - j * 0.07, 0.074], 0.567, 0.019, 0.027)
  }
  box(teak, [0, 0, 0.075], 0.049, 0.919, 0.133)
  for (const h of [-0.231, 0.134]) box(iron, [0, h, 0.197], 1.194, 0.02, 0.032)
  for (let j = -6; j <= 6; j++) {
    const x = j * 0.088
    rod(pipe, [x, -0.439, 0.186], [x, 0.436, 0.186], 0.007)
  }
  at([-0.286, -0.047, 0.061], 0, () => {
    box(verdigris, [0, 0, 0.038], 0.381, 0.384, 0.064)
    rod(black, [0, 0, 0.069], [0, 0, 0.082], 0.173, 0.171, 24)
    for (let i = 0; i < 5; i++)
      at([0, 0, 0.093], [0, 0, (i * 2 * pi) / 5], () => {
        at([0.029, 0.092, 0], [0.2, 0, -0.267], () => oval(grey, [0, 0, 0], 0.091, 0.038 + 0.102, 0.009, 11))
        rod(steel, [0, 0, 0.022], [0, 0.177, 0.022], 0.003)
      })
    for (const r of [0.061, 0.094, 0.126, 0.153, 0.171]) loop(steel, [0, 0, 0.112], r, 0.0035, 20)
    rod(grey, [0, 0, 0.09], [0, 0, 0.119], 0.042, 0.036, 16)
    wire(
      string,
      [
        [0.153, -0.191, 0.083],
        [0.154, -0.363, 0.096],
        [0.156, -0.449, 0.141],
        [0.157, -0.622, 0.147],
      ],
      0.003,
      11,
    )
    oval(teak, [0.157, -0.637, 0.147], 0.015, 0.045, 0.015)
  })
  light([0.227, 0.034, 0.242], 0xffb665, 0.51, [0.314, 0.64, 0.104], 2.394)
}

// Cut-down cooking-oil tins used as planters at the far end of the bridge.
function herbTin() {
  rod(iron, [0, 0.006, 0], [0, 0.201, 0], 0.107, 0.109, 20)
  rod(plain(0x322621), [0, 0.195, 0], [0, 0.203, 0], 0.106, 0.106, 20)
  for (const y of [0.011, 0.045, 0.158, 0.202])
    rod(grey, [0, y - 0.005, 0], [0, y + 0.003, 0], 0.112, 0.112, 20, false)
  for (let i = 0; i < 16; i++) {
    at([rand(-0.051, 0.051), 0.193, rand(-0.05, 0.05)], i * 2.399, () => {
      const leaf = mat('jade', pick([0x818447, 0xb2b269, 0x73854c, 0x576d3f]), 0.28)
      const h = rand(0.16, 0.426),
        d = rand(0.093, 0.199),
        w = rand(0.016, 0.036)
      // A short upright blade arches outwards, folds then tapers.
      const blade: XYZ[] = [
        [0, 0, 0],
        [0, 0.64 * h, 0.063 * d],
        [0, h, 0.43 * d],
        [0.01, h * 0.986, d * 0.812],
        [0, h * 0.84, d],
        [0.012, h * 0.616, d * 1.131],
      ]
      for (let j = 1; j < blade.length; j++) {
        ribbon(leaf, blade[j - 1], blade[j], w * (j === 5 ? 0.41 : j === 1 ? 0.663 : 1), 0.002)
      }
    })
  }
}

function tap() {
  // A second pipe tees off the stack high above the landing mop bucket.
  rod(copper, [0, 0, 0.035], [0, 2.461, 0.035], 0.014)
  for (const y of [0.329, 1.205, 1.948]) {
    rod(steel, [0, y - 0.039, 0.035], [0, y + 0.039, 0.035], 0.023)
    box(iron, [0, y, 0.018], 0.1, 0.021, 0.043)
    for (const s of sides) rod(steel, [s * 0.039, y, 0.037], [s * 0.039, y, 0.049], 0.006)
  }
  rod(brass, [0, 0.736, 0.036], [0, 0.736, 0.105], 0.026, 0.019)
  rod(brass, [0, 0.736, 0.096], [0, 0.791, 0.096], 0.018)
  rod(steel, [0, 0.791, 0.096], [0, 0.838, 0.096], 0.008)
  rod(brass, [-0.052, 0.824, 0.096], [0.052, 0.824, 0.096], 0.011)
  wire(
    brass,
    [
      [0, 0.736, 0.102],
      [0, 0.736, 0.138],
      [0, 0.733, 0.159],
      [0, 0.717, 0.164],
      [0, 0.69, 0.164],
    ],
    0.017,
    10,
  )
  rod(steel, [0, 0.694, 0.164], [0, 0.677, 0.164], 0.019)
  oval(gloss, [0, 0.667, 0.164], 0.008, 0.017, 0.008, 7)
  // Repaired woven hose, loosely coiled on a hook.
  rod(iron, [-0.199, 0.926, 0], [-0.199, 0.926, 0.16], 0.011)
  rod(iron, [-0.199, 0.926, 0.161], [-0.199, 1.019, 0.161], 0.011)
  const hose = plain(0x406154, 0.57)
  for (let j = 0; j < 4; j++) {
    const line: XYZ[] = []
    for (let i = 0; i <= 21; i++) {
      const t = (2 * pi * i) / 21
      line.push([
        -0.199 + Math.sin(t) * (0.148 + j * 0.002),
        0.675 - j * 0.003 + 0.273 * Math.cos(t),
        0.046 + j * 0.027 + (0.022 * i) / 21 + 0.017 * Math.sin(t),
      ])
    }
    wire(hose, line, 0.012, 23, 7)
  }
  wire(
    hose,
    [
      [-0.199, 0.941, 0.149],
      [-0.064, 0.802, 0.153],
      [-0.046, 0.427, 0.17],
      [-0.088, 0.244, 0.148],
    ],
    0.012,
    11,
  )
}

function matting() {
  // Two plies of plaited coconut fibre tied up with a length of red string.
  box(tar, [0, 0.006, 0], 0.724, 0.011, 0.359)
  for (let i = -8; i <= 8; i++) {
    const z = i * 0.02
    const fibre = i === 7 || i === -7 ? scarlet : pick([rattan, teak, tar])
    rod(fibre, [-0.363, 0.01, z], [0.363, 0.01, z], 0.0094, 0.0094, 6)
  }
  for (let i = -33; i <= 33; i++) {
    const x = i * 0.011
    const fibre = i === 32 || i === -32 ? scarlet : pick([teak, string, rattan])
    const line: XYZ[] = []
    for (let j = -9; j <= 9; j++) line.push([x, (j + i) % 2 === 0 ? 0.019 : 0.011, j * 0.02])
    wire(fibre, line, 0.003, 18, 4)
  }
}
