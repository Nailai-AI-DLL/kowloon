import {
  area,
  at,
  box,
  light,
  lit,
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
  wall,
  wire,
  type XYZ,
} from './geometry'
import {
  black,
  brass,
  bulb,
  cabinet,
  carton,
  concrete,
  downpipe,
  drain,
  fusebox,
  grey,
  iron,
  mould,
  paint,
  paper,
  pine,
  rubber,
  scarlet,
  shrine,
  sign,
  steel,
  strip,
  verdigris,
  waterSet,
} from './fixtures'
import { offerings } from './street-life'
import { flatNames } from './flat-labels'
import { storey, unitDepths } from '../../src/plan'
import { tricycle, slippers, fan, laundry, kitchen } from './household'

function enamel(name: keyof typeof flatNames, p: XYZ, w: number, h: number, glow = 0, d = 0.024) {
  at(p, 0, () => {
    box(iron, [0, 0, -d / 2], w + 0.013, h + 0.012, d)
    panel(print('residence', glow, [...flatNames[name]]), [0, 0, 0.001], w, h)
    for (const s of sides) rod(steel, [s * w * 0.452, 0, 0], [s * w * 0.452, 0, 0.004], 0.005, 0.005, 6)
  })
}
const coated = mat('sheet', 0x8cb9a2, 1.1, 0.52)
const oldWood = mat('wood', 0xb29573, 1.23, 0.41)
const lacquer = mat('flake', 0x70574a, 1.13)
const dark = mat('metal', 0x473d30, 0.66, 0.58)
const pane = (col: number, glow: number) => ({ ...mat('glass', col, 0.75, 0.55), glow })
function door(i: number) {
  const entry = i === -1,
    end = i === 6,
    width = entry ? 1.18 : end ? 1.14 : 1.005
  const m = [verdigris, dark, steel, iron, grey, coated, dark][i] ?? steel
  const finish = i === 1 || i === 4 ? coated : i === 2 || end ? lacquer : oldWood
  const warm = entry || end || i === 3 || i === 0
  const grille = entry || end || i % 2 === 1
  const leaf = () => {
    box(finish, [0, 1.076, -0.008], width, 2.123, 0.072)
    for (const s of sides) {
      const x = s * width * 0.233
      for (const y of [0.325, 0.757]) {
        box(dark, [x, y, 0.029], width * 0.403, 0.368, 0.021)
        box(finish, [x, y, 0.043], width * 0.377, 0.338, 0.016)
      }
      box(black, [x, 1.499, 0.043], width * 0.423, 0.942, 0.032)
      box(
        pane(
          warm ? 0xffcc89 : i === 1 ? 0x92dbbd : 0x455c56,
          warm ? (i === 3 ? 1.74 : 1.26) : i === 1 ? 0.73 : 0.08,
        ),
        [x, 1.499, 0.058],
        width * 0.383,
        0.894,
        0.019,
      )
      for (const y of [1.064, 1.945]) box(iron, [x, y, 0.079], width * 0.39, 0.014, 0.016)
      if (!grille) for (const y of [1.238, 1.61]) box(finish, [x, y, 0.084], width * 0.417, 0.035, 0.023)
    }
    if (!grille) {
      box(iron, [0.303, 0.945, 0.061], 0.089, 0.263, 0.035)
      rod(brass, [0.303, 0.956, 0.079], [0.303, 0.956, 0.152], 0.021)
      oval(brass, [0.303, 0.956, 0.15], 0.068, 0.068, 0.053)
      at([0, 1.533, 0.118], [0, 0, pi / 4], () => sign('fortune', [0, 0, 0], 0.252, 0.252))
    }
    if (entry) for (const s of sides) box(oldWood, [s * 0.26, 1.11, -0.052], 0.412, 1.82, 0.044)
  }
  const ironwork = () => {
    for (let j = 0; j <= 9; j++) {
      const x = width * (j / 9 - 0.5)
      box(m, [x, 1.086, 0.136], 0.024, 2.123, 0.032)
      if (j < 9)
        for (const y of [0.164, 1.193]) {
          for (const s of sides)
            ribbon(m, [x, y + 0.36 * (1 - s), 0.16], [x + width / 9, y + 0.36 * (1 + s), 0.16], 0.014, 0.013)
          rod(brass, [x + width / 18, y + 0.36, 0.164], [x + width / 18, y + 0.36, 0.18], 0.009, 0.009, 6)
        }
    }
    for (const y of [0.067, 0.934, 1.14, 1.983, 2.106]) box(m, [0, y, 0.168], width, 0.035, 0.033)
    const l = entry ? -0.447 : 0.321
    box(m, [l, 1.051, 0.171], 0.193, 0.267, 0.029)
    rod(brass, [l, 1.087, 0.182], [l, 1.087, 0.223], 0.036, 0.031, 12)
    box(black, [l, 1.087, 0.224], 0.006, 0.032, 0.003)
    wire(
      iron,
      [
        [l - 0.062, 0.915, 0.18],
        [l - 0.065, 0.925, 0.246],
        [l - 0.065, 1.183, 0.246],
        [l - 0.062, 1.194, 0.18],
      ],
      0.011,
      12,
      7,
    )
  }
  if (i === 3) {
    // Hinged glass leaf on the room side, sliding iron grille in the hall.
    moving('door204', () => {
      leaf()
      for (const side of sides) {
        box(iron, [side * 0.24, 1.46, -0.046], 0.438, 1.021, 0.042)
        box(pane(0xffcb8e, 0.42), [side * 0.24, 1.46, -0.073], 0.376, 0.963, 0.017)
        for (const y of [0.268, 0.734]) box(finish, [side * 0.24, y, -0.045], 0.386, 0.364, 0.034)
      }
      rod(brass, [0.37, 0.937, 0.072], [0.37, 0.937, -0.127], 0.023)
      oval(brass, [0.37, 0.937, -0.13], 0.074)
      oval(brass, [0.37, 0.937, 0.077], 0.074)
    })
    moving('gate204', ironwork)
    for (const side of sides) {
      box(oldWood, [side * 0.547, 1.083, -0.157], 0.091, 2.165, 0.325, true)
      box(iron, [side * 0.547, 1.083, 0.041], 0.091, 2.165, 0.365, true)
    }
    box(oldWood, [0, 2.153, -0.129], 1.14, 0.111, 0.333)
    box(iron, [0, 0.006, -0.133], 1.001, 0.021, 0.338)
  } else if (entry) {
    moving('hinge', leaf)
    moving('accordion', ironwork)
  } else {
    leaf()
    if (grille) ironwork()
  }
  for (const s of sides) {
    const x = s * (width * 0.5 + 0.049)
    box(iron, [x, 1.085, 0.039], 0.096, 2.17, 0.221)
    box(finish, [x, 1.123, 0.159], 0.087, 2.072, 0.024)
    if (grille) sign(s > 0 ? 'lucky0' : 'lucky1', [x, 1.289, 0.173], 0.094, 1.495)
    for (const y of [0.227, 1.865]) rod(steel, [x * 0.935, y, 0.121], [x * 0.935, y + 0.127, 0.121], 0.021)
  }
  box(m, [0, 2.164, 0.089], width + 0.203, 0.089, 0.186)
  box(iron, [0, 0.014, 0.092], width + 0.192, 0.028, 0.19)
  if (i === -1 || i === 3 || end) sign('temple', [0, 2.169, 0.191], 0.648, 0.132)
  if (!entry) {
    enamel(('unit' + i) as keyof typeof flatNames, [end ? -0.787 : -0.745, 1.725, 0.094], 0.245, 0.151, 0.11)
    if (!end && i !== 3) solid([0, 0, 0.124], width + 0.203, 0.247)
    for (const y of [1.31, 1.32, 1.335]) box(dark, [0.69, y, 0.069], 0.09, 0.006, 0.034)
    box(grey, [0.69, 1.257, 0.047], 0.117, 0.235, 0.051)
    rod(black, [0.69, 1.221, 0.063], [0.69, 1.221, 0.099], 0.034)
    rod(plain(0xd3af7b), [0.69, 1.221, 0.099], [0.69, 1.221, 0.108], 0.026)
  } else cabinet('number5', [-0.813, 1.875, 0.105], 0.192, 0.145, 0.062)
  if (warm || i === 1)
    light(
      [0, 1.489, 0.254],
      i === 1 ? 0x72c7cc : 0xff9d46,
      entry ? 0.552 : i === 3 ? 1.11 : 0.56,
      [0.846, 0.848, 0.061],
      3.19,
    )
}
function grille(w: number, night = false) {
  box(iron, [0, 1.447, 0.072], w, 1.235, 0.105)
  box(pane(night ? 0x84c8ed : 0xfab569, night ? 0.72 : 1.36), [0, 1.445, 0.134], w - 0.092, 1.138, 0.032)
  const n = Math.ceil(w / 0.132)
  for (let j = 0; j <= n; j++)
    rod(steel, [(j / n - 0.5) * w, 0.86, 0.197], [(j / n - 0.5) * w, 2.058, 0.197], 0.011, 0.011, 7)
  for (let y of [0.856, 1.214, 1.74, 2.038]) box(iron, [0, y, 0.19], w + 0.06, 0.023, 0.049)
  box(concrete, [0, 0.819, 0.118], w + 0.149, 0.081, 0.314)
  for (const s of sides) box(pine, [s * w * 0.292, 1.469, 0.162], 0.029, 1.192, 0.032)
  light([0, 1.435, 0.266], night ? 0x86b5ff : 0xffab50, night ? 0.61 : 0.73, [w * 0.874, 0.91, 0.044], 3.36)
}
function letterboxes() {
  for (let i = 0; i < 6; i++) {
    const x = ((i % 3) - 1) * 0.285,
      y = 0.631 - 0.286 * Math.floor(i / 3)
    box(iron, [x, y, 0.088], 0.282, 0.285, 0.157)
    box(i === 3 ? scarlet : i % 2 ? steel : verdigris, [x, y, 0.18], 0.262, 0.269, 0.022)
    box(black, [x, y + 0.061, 0.194], 0.208, 0.028, 0.008)
    at([x, y + 0.084, 0.201], [-0.47, 0, 0], () => box(grey, [0, 0, 0], 0.222, 0.02, 0.056))
    enamel(('unit' + i) as keyof typeof flatNames, [x - 0.036, y - 0.052, 0.2], 0.123, 0.068, 0.04, 0.01)
    rod(brass, [x + 0.088, y - 0.026, 0.191], [x + 0.088, y - 0.026, 0.217], 0.021)
    if (i === 3 || i === 1)
      at([x - 0.013, y + 0.055, 0.212], [-0.418, 0, i === 3 ? 0.08 : -0.057], () =>
        box(plain(0xb69269), [0, -0.057, 0], 0.151, 0.123, 0.008),
      )
  }
  solid([0, 0, 0.109], 0.876, 0.218)
}
function services() {
  for (const s of sides) {
    const x = 0.806 * s
    for (let j = 0; j < 3; j++) {
      const xx = x + s * (j - 1) * 0.121,
        r = [0.042, 0.06, 0.026][j],
        m = [iron, grey, drain][j]
      rod(m, [xx, 2.61, -33.74], [xx, 2.61, -47.57], r, r, 11)
      for (let i = 0; i < 7; i++) {
        const d = -34.17 - i * 2.12 + rand(-0.18, 0.19)
        rod(steel, [xx, 2.61, d - 0.045], [xx, 2.61, d + 0.045], r * 1.3, r * 1.3, 9)
      }
    }
    for (let j = 0; j < 5; j++) {
      const path: XYZ[] = []
      const x = s * rand(0.32, 0.69)
      for (let i = 0; i <= 14; i++)
        path.push([x + rand(-0.108, 0.113), i % 2 ? rand(2.277, 2.554) : 2.642, -33.742 - i * 0.985])
      wire(pick(rubber), path, rand(0.006, 0.018), 58, 5)
    }
    for (let i = 0; i < 7; i++) {
      const z = -34.611 - i * 1.972
      box(steel, [x, 2.516, z], 0.595, 0.042, 0.066)
      box(iron, [x * 0.69, 2.654, z], 0.025, 0.281, 0.055)
      wire(
        black,
        [
          [s * 1.08, 2.062, z + 0.171],
          [s * 0.727, 2.474, z],
          [s * 0.071, 2.38 - i * 0.012, z - 0.272],
          [-s * 1.142, 2.69, z - 0.463],
        ],
        0.009,
        16,
        5,
      )
    }
  }
  for (const d of [36.91, 40.32, 44.19, 46.84]) {
    box(mould, [0, 2.73, -d], 2.294, 0.163, 0.327)
    box(steel, [0, 2.551, -d], 1.213, 0.044, 0.086)
  }
  strip([0, 2.436, -36.91], 1.07, 1.275, 0xb4ffe1)
  strip([0, 2.438, -40.32], 1.074, 0)
  strip([0, 2.436, -44.19], 1.02, 1.73, 0x9bd9de)
  bulb([-0.132, 2.274, -39.193], 0.477, 0.757)
  bulb([0.184, 2.301, -46.142], 0.45, 0.689)
  // The red spare bulb is normally dark. The market switch powers it.
  moving('redBulb', () => {
    rod(iron, [-0.34, 2.69, -46.821], [-0.34, 2.286, -46.821], 0.014)
    oval(lit(0xff3313, 4), [-0.34, 2.259, -46.821], 0.122, 0.151, 0.122)
  })
}
export function tenement() {
  area(6, () =>
    at([0, storey, 0], 0, () => {
      at([0, 0, -33.685], 0, () => door(-1))
      for (const s of sides) {
        solid([s * 0.528, 0, -33.751], 0.219, 0.53)
        solid([s * 0.816, 0, -34.356], 0.587, 1.12)
        for (let j = 0; j < 4; j++) {
          const d = 35.456 + 3.465 * j
          wall(s, d, 1.09, () => {
            if (s === 1 && j === 2) {
              // Wall-local X increases towards the stairs. Keep the leaf, reveal and
              // traversal gap centred on the existing 204 lintel.
              const x = d - unitDepths[3]
              for (const [a, b] of [
                [-1.7325, x - 0.5025],
                [x + 0.5025, 1.7325],
              ]) {
                const w = b - a,
                  mid = (a + b) / 2
                box(concrete, [mid, 1.4, -0.104], w, 2.809, 0.211, true)
                box(paint, [mid, 0.543, 0.011], w, 1.084, 0.034)
                box(iron, [mid, 1.082, 0.025], w, 0.027, 0.034)
                box(mould, [mid, 0.081, 0.037], w, 0.153, 0.051)
              }
              box(concrete, [x, 2.473, -0.104], 1.005, 0.663, 0.211)
              box(mould, [-1.676, 1.363, 0.014], 0.133, 2.731, 0.214)
              return
            }
            box(j % 2 ? mould : concrete, [0, 1.4, -0.104], 3.465, 2.809, 0.211, true)
            box({ ...paint, color: j === 3 ? 0xa4bda9 : 0xb3d4c3 }, [0, 0.543, 0.011], 3.465, 1.084, 0.034)
            box(iron, [0, 1.082, 0.025], 3.465, 0.027, 0.034)
            box(mould, [0, 0.081, 0.037], 3.465, 0.153, 0.051)
            box(j % 2 ? paint : mould, [-s * 1.676, 1.363, 0.014], 0.133, 2.731, 0.214)
          })
          if (s === 1)
            at([0, 0, -d], [-pi / 2, 0, 0], () =>
              panel({ ...mat('floor', 0xd9d3bf, 1.885, 0.66), density: 49 }, [0, 0, 0], 2.254, 3.465),
            )
          if (s === 1) box(mould, [0, 2.891, -d], 2.564, 0.218, 3.465)
        }
      }
      box(mould, [0, 1.408, -47.694], 2.46, 2.883, 0.23, true)
      at([0, 0, -47.56], 0, () => door(6))
      for (const [i, d] of unitDepths.entries()) wall(i % 2 ? 1 : -1, d, 1.018, () => door(i))
      wall(1, 34.95, 1.09, () => {
        enamel('list', [0, 1.467, 0.068], 0.661, 0.893, 0.047)
        letterboxes()
      })
      wall(-1, 35.271, 1.09, () => {
        enamel('board', [0, 1.728, 0.103], 0.42, 0.38, 0.109)
        fusebox(0.191, 1.12, 0.321, 0.468, 0.075)
        downpipe(-0.363, 0.128, 0.053, steel, 2.748)
      })
      wall(1, 36.22, 1.09, () => {
        grille(1.49)
        at([0, 0, 0.042], 0, kitchen)
        solid([0, 0, 0.246], 1, 0.492)
      })
      wall(-1, 38.202, 1.09, () => {
        laundry()
        solid([0, 0, 0.196], 1.47, 0.39)
      })
      wall(-1, 38.99, 1.09, () => {
        tricycle()
        solid([0, 0, 0.259], 0.847, 0.518)
      })
      wall(1, 39.45, 0.839, () => {
        fan()
        solid([0, 0, 0.207], 0.471, 0.414)
      })
      wall(1, 39.782, 1.09, () => {
        grille(1.737, true)
        at([0.904, 1.91, 0.344], pi / 2, () => {
          enamel('shop', [0, 0, 0.036], 0.361, 1.13, 0.814, 0.073)
          at([0, 0, -0.04], pi, () =>
            panel(print('residence', 0.805, [...flatNames.shop]), [0, 0, 0], 0.361, 1.13),
          )
          for (const y of [-0.461, 0.456]) box(dark, [0.259, y, 0], 0.226, 0.036, 0.035)
          light([0, -0.065, 0.094], 0xff541d, 0.563, [0.275, 0.876, 0.078], 2.352)
          light([0, -0.065, -0.094], 0xff5c20, 0.525, [0.275, 0.876, 0.078], 2.352)
        })
      })
      wall(-1, 39.76, 1.09, () => {
        shrine([0, 0.01, 0.119])
        offerings([0, 0.01, 0.119])
        solid([0, 0, 0.207], 0.575, 0.426)
        downpipe(-0.276, 0.078, 0.042, drain, 2.749)
        paper(7, [0, 1.516, 0.056], 0.361, 0.498, -0.071)
      })
      wall(1, 41.12, 1.09, () => {
        at([-0.12, 0, 0.067], 0, slippers)
        downpipe(0.117, 0.106, 0.064, grey, 2.85)
      })
      wall(-1, 42.315, 1.09, () => {
        waterSet(0, 0.27)
        downpipe(0.412, 0.114, 0.064, grey, 2.789)
        solid([0, 0, 0.104], 0.922, 0.23)
      })
      wall(-1, 43.217, 1.09, () => {
        grille(0.876, true)
        box(pine, [0, 1.411, 0.314], 0.547, 0.427, 0.246)
        box(black, [-0.049, 1.409, 0.444], 0.391, 0.339, 0.03)
        box({ ...plain(0xffffff), tex: 'crt', glow: 1.06 }, [-0.049, 1.408, 0.463], 0.352, 0.273, 0.021)
        for (let i = 0; i < 2; i++)
          rod(iron, [0.19, 1.479 - i * 0.094, 0.436], [0.19, 1.479 - i * 0.094, 0.496], 0.035)
        box(steel, [0, 1.19, 0.304], 0.635, 0.037, 0.424)
        for (const s of sides) ribbon(iron, [s * 0.19, 0.927, 0.225], [s * 0.19, 1.179, 0.432], 0.038, 0.036)
        solid([0, 0, 0.293], 0.651, 0.467)
        carton([-0.12, 0, 0.303])
        solid([-0.12, 0, 0.27], 0.6, 0.48)
      })
      wall(1, 43.932, 1.09, () => {
        laundry(true)
        solid([0, 0, 0.209], 1.452, 0.418)
        carton([0.48, 0.004, 0.227])
      })
      wall(-1, 45.685, 1.09, () => {
        fusebox(-0.371, 1.24, 0.307, 0.391, 0.064)
        enamel('memo', [0, 1.454, 0.081], 0.342, 0.196, 0.09)
        paper(3, [0.323, 0.637, 0.055], 0.426, 0.541, 0.038)
        downpipe(0.522, 0.125, 0.068)
        shrine([-0.32, 0.023, 0.095])
        offerings([-0.32, 0.023, 0.095])
        solid([-0.32, 0, 0.212], 0.542, 0.424)
      })
      wall(1, 46.922, 1.074, () => {
        grille(0.88)
        downpipe(0.562, 0.097, 0.067, drain, 2.739)
        carton([0.14, 0, 0.312])
        solid([0.14, 0, 0.242], 0.559, 0.496)
      })
      at([0, 2.27, -35.56], 0, () => {
        enamel('room', [0, 0, 0.052], 1.003, 0.246, 0.19, 0.071)
        for (const s of sides) rod(steel, [s * 0.363, 0.125, 0], [s * 0.363, 0.56, 0], 0.011)
      })
      at([0, 2.243, -43.612], 0, () => {
        enamel('quiet', [0, 0, 0.032], 0.923, 0.214, 0.093, 0.063)
        for (const s of sides) rod(iron, [s * 0.31, 0.114, 0], [s * 0.31, 0.558, 0], 0.011)
      })
      at([0, 2.227, -34.149], pi, () => cabinet('exit', [0, 0, 0], 0.712, 0.241, 0.56))
      services()
      // Canvas awnings collect dust over the doors. Narrow corrugated runs
      // catch a wavering highlight along the main view into the block.
      for (const [i, d] of unitDepths.entries())
        wall(i % 2 ? 1 : -1, d, 1.09, () => {
          const m = i % 3 === 0 ? verdigris : i % 3 === 1 ? dark : steel
          at([0, 2.365, 0.15], [0.171, 0, 0], () => {
            box(m, [0, 0, 0], 1.572, 0.028, 0.367)
            for (let j = -10; j <= 10; j++) box(m, [0.073 * j, 0.014, 0], 0.015, 0.017, 0.366)
            box(iron, [0, -0.011, 0.184], 1.579, 0.061, 0.022)
          })
          for (const s of sides) {
            ribbon(iron, [s * 0.627, 2.235, 0.043], [s * 0.627, 2.316, 0.295], 0.018, 0.015)
            wire(
              black,
              [
                [s * 0.707, 1.295, 0.051],
                [s * 0.709, 2.27, 0.049],
                [s * 0.713, 2.559, 0.079],
                [s * 0.797, 2.668, 0.127],
              ],
              0.009,
              12,
              5,
            )
          }
          // Each household has its own small floor covering.
          if (i !== 2) {
            const matting = mat(
              'wood',
              [0x764028, 0x6d5743, 0x835b34, 0x934436, 0x72785b, 0x79523c][i],
              0.586,
              0.046,
            )
            at([-0.023, 0.004, 0.453], rand(-0.058, 0.058), () => {
              box(matting, [0, 0, 0], 0.671, 0.011, 0.285)
              for (let j = -9; j <= 9; j++) box(dark, [0.033 * j, 0.006, 0], 0.005, 0.002, 0.254)
              for (const s of sides) box(dark, [0, 0.008, 0.131 * s], 0.657, 0.004, 0.016)
            })
          }
          if (i === 4 || i === 1) {
            paper(i + 1, [0.236, 0.594, 0.216], 0.316, 0.436, 0.04)
            box(plain(0xa79672), [0.238, 0.818, 0.218], 0.127, 0.031, 0.002)
          }
        })
      wall(-1, 38.048, 1.09, () => {
        wire(
          steel,
          [
            [-0.84, 0.182, 0.1],
            [-0.606, 0.639, 0.109],
            [-0.455, 0.81, 0.118],
            [0.297, 0.965, 0.107],
            [0.441, 1.384, 0.084],
            [0.622, 2.297, 0.078],
          ],
          0.023,
          22,
          9,
        )
        for (let i = 0; i < 3; i++)
          wire(
            rubber[i],
            [
              [0.773, 0.14, 0.107],
              [0.621, 0.746, 0.096],
              [0.393, 0.811, 0.106],
              [-0.357, 0.689 - i * 0.041, 0.126],
              [-0.792, 1.034 - i * 0.093, 0.101],
            ],
            0.009,
            21,
            6,
          )
        for (const s of sides) box(iron, [s * 0.644, 0.778, 0.132], 0.024, 0.037, 0.146)
        box(steel, [0.487, 1.398, 0.093], 0.259, 0.423, 0.12)
        box(dark, [0.487, 1.43, 0.163], 0.179, 0.191, 0.022)
        sign('brass', [0.487, 1.43, 0.176], 0.157, 0.173)
      })
      wall(1, 36.22, 1.09, () => {
        // Chopstick tins and glazed bowls stacked on the kitchen sill.
        for (let i = 0; i < 3; i++) {
          const y = 0.864 + i * 0.042
          rod(plain(0xbec5b1, 0.74), [0.273, y, 0.184], [0.273, y + 0.081, 0.184], 0.042, 0.091, 24)
          rod(plain(0x273e48), [0.273, y + 0.066, 0.184], [0.273, y + 0.077, 0.184], 0.083, 0.091, 24)
        }
        rod(pine, [-0.367, 0.86, 0.165], [-0.367, 1.056, 0.165], 0.064, 0.067, 17)
        for (let i = 0; i < 13; i++) {
          const x = rand(-0.041, 0.041)
          rod(
            i % 2 ? oldWood : dark,
            [-0.367 + x, 1.041, 0.154 + rand(-0.022, 0.021)],
            [-0.367 + x * 1.6, rand(1.119, 1.205), 0.153 + rand(-0.027, 0.033)],
            0.005,
            0.006,
            6,
          )
        }
        light([0.104, 0.56, 0.355], 0xffc584, 0.253, [1.14, 0.322, 0.162], 1.79)
      })
      // Bounce from the dim lamp reaches the tricycle's enamel and the fan.
      light([-0.157, 0.898, -38.772], 0xffa360, 0.345, [0.507, 0.305, 0.333], 1.87)
      light([0.227, 0.765, -41.453], 0xffbc72, 0.229, [0.442, 0.887, 0.332], 1.617)
      light([-0.297, 1.393, -43.102], 0x72b8e6, 0.168, [0.248, 0.36, 0.177], 1.57)
      light([0.178, 1.534, -46.613], 0xff923b, 0.236, [0.43, 0.84, 0.138], 1.92)
    }),
  )
}
