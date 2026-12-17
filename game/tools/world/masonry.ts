import { ExtrudeGeometry, Path, Shape, Vector2 } from 'three'
import { at, box, detail, mat, mesh, pi, pick, rand, panel, rod, sides, wall, type Finish } from './geometry'
import { concrete, iron, mould, steel } from './fixtures'
type XY = [number, number]
const mortar = mat('cement', 0x998e78, 0.67),
  skim = mat('stucco', 0xbfb7a4, 1.15),
  oxide = mat('rust', 0xa05733, 0.53)
const old = mat('jade', 0x819380, 1.36)
function points(p: XY[]) {
  return p.map(([x, y]) => new Vector2(x, y))
}
function slab(m: Finish, outline: XY[], z: number, depth: number, hole?: XY[]) {
  const shape = new Shape(points(outline))
  if (hole) shape.holes.push(new Path(points(hole)))
  const g = new ExtrudeGeometry(shape, { depth, bevelEnabled: false })
  // Omit backs buried in concrete. Thin seep marks only need the front surface.
  const keep: number[] = []
  const n = g.getAttribute('normal')
  for (let i = 0; i < n.count; i += 3)
    if (n.getZ(i) > (depth < 0.002 ? 0.9 : -0.5)) keep.push(i, i + 1, i + 2)
  g.setIndex(keep)
  mesh(m, g, [0, 0, z])
}
function scar(x: number, y: number, z: number, len: number, angle: number) {
  let a = x,
    b = y
  for (let i = 0; i < 7; i++) {
    const f = angle + rand(-0.87, 0.87),
      dx = (len * Math.cos(f)) / 7,
      dy = (len * Math.sin(f)) / 7
    at([a + dx * 0.5, b + dy * 0.5, z], [0, 0, f], () =>
      panel(mortar, [0, 0, 0], len / 7 + 0.001, 0.005 - i * 0.0005),
    )
    a += dx
    b += dy
  }
}
// A jagged opening through the render. Masonry is behind its lip, never drawn on top.
function spall(w: number, h: number, face: Finish, reinforced = false) {
  const rim: XY[] = [],
    outer: XY[] = []
  for (let i = 0; i < 38; i++) {
    const a = (i * pi) / 19,
      r = rand(0.52, 0.97) + 0.075 * Math.sin(a * 5)
    const x = Math.cos(a) * w * 0.46,
      y = Math.sin(a) * h * 0.46
    rim.push([x * r, y * r])
    outer.push([x * rand(1.14, 1.32), y * rand(1.13, 1.34)])
  }
  slab(mortar, outer, 0.001, 0.004)
  if (!reinforced) {
    const rows = Math.ceil(h / 0.074)
    for (let row = 0; row < rows; row++) {
      const y = (row - (rows - 1) * 0.5) * 0.074
      const half = 0.5 * w * Math.sqrt(Math.max(0.01, 1 - (y / (h * 0.54)) ** 2))
      for (let start = -w / 2 - 0.101 * (row % 2); start < half; start += 0.209) {
        const l = Math.max(start, -half) + 0.005,
          r = Math.min(start + 0.2, half)
        if (r - l < 0.027) continue
        const c = pick([0xdd8354, 0xbe6942, 0xd4815f, 0xbb6242, 0xb97356])
        slab(
          mat('stucco', c, 0.51),
          [
            [l, y - 0.029],
            [r - 0.019, y - 0.033],
            [r, y - 0.023],
            [r, y + 0.026],
            [r - 0.011, y + 0.033],
            [l + 0.014, y + 0.031],
            [l, y + 0.023],
          ],
          0.005,
          rand(0.004, 0.009),
        )
      }
    }
  } else {
    for (const s of sides) {
      const x = s * w * 0.125
      rod(oxide, [x, -h * 0.416, 0.016], [x, h * 0.408, 0.016], 0.009, 0.009, 7)
      for (let j = 0; j < 12; j++) {
        const y = h * (j - 6) * 0.054
        rod(oxide, [x - 0.009, y, 0.02], [x + 0.009, y + 0.006, 0.02], 0.0022, 0.0022, 4)
      }
    }
    for (const y of [-0.18, 0.14])
      rod(oxide, [-0.4 * w, y * h, 0.022], [0.4 * w, y * h, 0.022], 0.005, 0.005, 6)
  }
  const lip = reinforced ? 0.029 : 0.015
  slab(skim, outer, 0.005, lip + 0.006 - 0.005, rim)
  const edge = rim.map(([x, y]): XY => [x * 1.055, y * 1.055])
  slab(face, outer, lip + 0.006, 0.004, edge)
  for (let i = 0; i < rim.length; i += 3) {
    const [x, y] = rim[i]
    if (i % 2 === 0) scar(x, y, lip + 0.0104, 0.13, Math.atan2(y, x))
  }
}
function repair(w: number, h: number, m: Finish) {
  const p: XY[] = []
  for (let i = 0; i < 19; i++) {
    const a = (i * 2 * pi) / 19,
      r = rand(0.59, 1.04) * 0.5
    p.push([
      Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), 0.46) * r * w,
      Math.sign(Math.sin(a)) * Math.pow(Math.abs(Math.sin(a)), 0.46) * r * h,
    ])
  }
  slab(m, p, 0.001, w < 0.04 ? 0.001 : 0.003)
}
function leak(x: number, y: number, height: number) {
  for (let j = 0; j < 4; j++) {
    const dx = x + rand(-0.073, 0.073),
      h = height * rand(0.4, 1),
      w = rand(0.005, 0.034)
    at([dx, y - h * 0.5, 0.001], 0, () =>
      repair(w, h, mat('stucco', pick([0x50563c, 0x716142, 0x595f49]), 0.58, 0.45)),
    )
  }
}
function streetWalls() {
  wall(-1, 7.804, 1.225, () => {
    at([-1.428, 0.71, 0], 0, () => spall(0.674, 0.775, old))
    leak(-1.052, 1.32, 1.03)
    at([-1.26, 1.59, 0.001], 0, () => repair(0.32, 0.24, skim))
    scar(-1.19, 1.73, 0.002, 0.45, 0.82)
  })
  wall(1, 3.842, 1.225, () => {
    at([-0.485, 0.537, 0], 0, () => spall(0.697, 0.43, old))
    at([-1.199, 1.496, 0.001], 0, () => repair(0.41, 0.54, concrete))
    leak(-0.981, 1.56, 1.26)
    scar(-0.73, 1.279, 0.002, 0.45, 3.74)
  })
  wall(-1, 11.537, 0.925, () => {
    at([-0.932, 1.13, 0.001], 0, () => spall(0.445, 0.607, skim))
    leak(0.75, 1.34, 1.04)
  })
  wall(-1, 23.957, 0.925, () => {
    at([-0.242, 0.552, 0], 0, () => spall(0.648, 0.47, old))
    leak(-1.545, 1.582, 1.27)
  })
  // Court columns and plaster above the stair rail.
  at([1.136, 1.415, -30.364], 0, () => spall(0.302, 1.174, concrete, true))
  at([-1.124, 0.788, -30.364], 0, () => spall(0.23, 0.804, mould, true))
  wall(1, 28.801, 2.398, () => {
    at([0.108, 0.563, 0.039], 0, () => spall(0.91, 0.702, old))
    leak(-0.416, 1.103, 0.87)
  })
  wall(-1, 31.64, 0.898, () => {
    at([0.205, 2.553, 0], 0, () => spall(0.71, 0.774, skim))
    at([-0.404, 2.214, 0], 0, () => repair(0.456, 0.662, mat('stucco', 0x88857a, 1.7)))
    scar(0.479, 2.823, 0.003, 0.568, 1.31)
  })
}
function paving() {
  // Short surviving strips of paving leave the wet central channel open.
  for (const [x, d, n] of [
    [-0.826, 8.525, 8],
    [0.81, 3.814, 6],
    [-0.832, 3.814, 5],
    [0.785, 23.416, 5],
  ]) {
    at([x, 0, -d], [-pi / 2, 0, 0], () => {
      for (let i = -Math.floor(n / 2); i <= Math.floor(n / 2); i++) {
        if (Math.abs(i) < 2) continue
        at([0, i * 0.208, 0], 0, () => {
          const l = -0.139,
            r = 0.139,
            b = -0.1,
            t = 0.1,
            c = rand(0.008, 0.046)
          const tile = mat('cement', pick([0x92968c, 0x827e6e, 0x686b65, 0x747e79]), 0.63, 0.51)
          const h = rand(0.009, 0.019)
          if (Math.abs(i) === 2) {
            slab(
              tile,
              [
                [l, b],
                [r, b],
                [r, -0.051],
                [0.048, -0.019],
                [0.01, -0.031],
                [l, 0.051],
              ],
              -0.002,
              h,
            )
            slab(
              tile,
              [
                [l, 0.061],
                [0.008, -0.021],
                [0.049, -0.011],
                [r, -0.038],
                [r - c, t],
                [l + 0.007, t],
              ],
              -0.002,
              h + 0.004,
            )
          } else
            slab(
              tile,
              [
                [l, b + c],
                [l + c, b],
                [r, b],
                [r, t - c],
                [r - 0.018, t],
                [l, t],
              ],
              -0.002,
              h,
            )
        })
      }
    })
  }
}
export function masonry() {
  detail(90291, () => {
    streetWalls()
    paving()
  })
}
export function tread(i: number, top: number, d: number) {
  const m = i % 2 ? concrete : mould
  box(m, [0, (top - 0.028) / 2, -d], 1.817, top - 0.028, 0.271)
  // Keep the random stream of the original metal nosing for later rooms.
  for (let k = 0; k < 12; k++) rand()
  detail(301 + i, () => {
    const x = [-0.45, 0.26, 0.51, -0.13, 0.39, -0.54, 0.15, -0.47, 0.51, -0.29, 0.12, 0.35][i],
      w = rand(0.048, 0.121)
    const chip = i % 3 !== 1
    at([0, top - 0.028, -d], [-pi / 2, 0, 0], () => {
      const b = -0.1355
      const edge: XY[] = chip
        ? [
            [x - w, b],
            [x - 0.52 * w, b + 0.035],
            [x - 0.34 * w, b + 0.028],
            [x, b + 0.044],
            [x + 0.48 * w, b + 0.012],
            [x + w, b],
          ]
        : []
      slab(m, [[-0.9085, b], ...edge, [0.9085, b], [0.9085, 0.1355], [-0.9085, 0.1355]], 0, 0.028)
      if (chip) scar(x, b + 0.042, 0.0286, 0.224, 1.12)
    })
    const parts = chip
      ? [
          [-0.908, x - w],
          [x + w, 0.908],
        ]
      : [[-0.908, 0.908]]
    for (const [a, b] of parts) {
      box(i % 4 ? iron : steel, [(a + b) / 2, top - 0.008, -d + 0.124], b - a, 0.02, 0.03)
      for (const t of [0.12, 0.86]) {
        const px = a + (b - a) * t
        rod(steel, [px, top - 0.002, -d + 0.123], [px, top + 0.003, -d + 0.123], 0.007, 0.007, 6)
      }
    }
  })
}
