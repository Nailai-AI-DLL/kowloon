/**
 * The four backs of the houses around the bridge. Coordinates within each
 * bay are relative to its slab, +Z out into the light well. Keep randomness
 * local so adding a prop elsewhere in the city won't move a lit window.
 */
import { PlaneGeometry } from 'three'
import {
  area,
  at,
  box,
  light,
  lit,
  loop,
  mat,
  mesh,
  oval,
  panel,
  pi,
  plain,
  print,
  ribbon,
  rod,
  sides,
  wire,
  type Finish,
} from './geometry'
import { sign } from './fixtures'

const pitch = 2.89
let seed = 0
function r(a = 0, b = 1) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return a + ((b - a) * seed) / 4294967296
}
const one = <T>(items: T[]) => items[Math.floor(r(0, items.length))]
const metal = (color: number) => ({ ...mat('metal', color, 0.76, 0.5), flat: true })
const oxide = (color: number) => ({ ...mat('rust', color, 0.91, 0.4), flat: true })
const soot = metal(0x373736),
  rail = oxide(0x88796a),
  zinc = metal(0xacaea5),
  rubber = plain(0x241f19)
const timber = { ...mat('wood', 0xc5a579, 0.72), flat: true }
const garments = [0x999e95, 0xceb79d, 0x923730, 0x547578, 0x363c48, 0x395c72, 0x807e86, 0xe2d9bd]
const frames = [rail, soot, zinc, metal(0x47746c), metal(0xb7ab96), oxide(0x7a5548)]
const warm = 0xffbf79,
  amber = 0xff9648,
  cool = 0xc3eee8,
  blue = 0x7fbcff

// Cloth is cut on a grid. Small variations of angle and fold width leave
// a jagged, backlit hem even in silhouette from several floors below.
function cloth(m: Finish, w: number, h: number, near: boolean, shirt = false) {
  const geo = new PlaneGeometry(w, h, near ? 12 : 7, near ? 6 : 3)
  const p = geo.attributes.position,
    a = r(0, pi),
    wind = r(-0.14, 0.14)
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      t = 0.5 - y / h,
      u = x / w
    const fold = Math.sin(u * 21 + a + t * 0.7)
    const sleeve = shirt && t < 0.34
    p.setXYZ(
      i,
      x * (sleeve ? 1.37 : 1 - 0.08 * t),
      y - 0.033 * (1 - 4 * u * u) * (1 - t) + 0.018 * fold * t - (sleeve ? 0.18 * Math.abs(u) : 0),
      0.024 * fold + wind * t * t + 0.025 * Math.sin(u * 7 + t * 3),
    )
  }
  geo.computeVertexNormals()
  const back = geo.clone(),
    index = back.index!
  for (let i = 0; i < index.count; i += 3) {
    const j = index.getX(i)
    index.setX(i, index.getX(i + 1))
    index.setX(i + 1, j)
  }
  back.computeVertexNormals()
  for (const g of [geo, back]) mesh(m, g, [0, 0, 0], undefined, [w, h])
}

function laundry(w: number, near: boolean) {
  const reach = r(0.82, 1.42),
    y = r(1.83, 2.22)
  for (const s of sides) {
    const x = (s * w) / 2
    ribbon(rail, [x, y, 0], [x, y, reach + 0.07], 0.026, 0.036)
    ribbon(rail, [x, y - 0.41, 0], [x, y, reach * 0.67], 0.017, 0.023)
    box(rail, [x, y - 0.19, 0.02], 0.048, 0.55, 0.046)
  }
  rod(timber, [-w * 0.57, y + 0.024, reach], [w * 0.57, y + 0.024, reach], 0.018, 0.015, 6)
  const n = one([2, 3, 4]),
    space = w / n
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * space
    const h = r(0.48, 1.18),
      b = space * r(0.59, 0.98),
      shirt = n > 2 && r() < 0.57
    const fabric = mat(r() < 0.17 ? 'quilt' : 'stucco', one(garments), 0.82, 0.08)
    at([x, y - h * 0.5 - (shirt ? 0.13 : 0), reach], [0, r(-0.2, 0.2), r(-0.087, 0.087)], () =>
      cloth(fabric, b, h, near, shirt),
    )
    if (shirt) {
      for (const s of sides)
        ribbon(zinc, [x, y - 0.023, reach], [x + s * b * 0.54, y - 0.18, reach], 0.009, 0.008)
      box(zinc, [x, y, reach], 0.009, 0.085, 0.011)
    } else if (near)
      for (const s of sides) box(timber, [x + s * b * 0.32, y + 0.008, reach + 0.019], 0.018, 0.075, 0.014)
  }
}

function aircon(near: boolean) {
  const shell = one([oxide(0xb4b5ac), metal(0xe3dfc2), oxide(0xacb0a3)])
  box(shell, [0, 0.214, 0.207], 0.616, 0.404, 0.51)
  box(soot, [0, 0.209, 0.464], 0.544, 0.337, 0.019)
  for (let i = 0; i < (near ? 22 : 11); i++)
    box(rail, [0, 0.055 + (0.312 * i) / (near ? 21 : 10), 0.477], 0.535, 0.007, 0.012)
  for (const s of sides) {
    box(shell, [s * 0.125, 0.216, 0.484], 0.016, 0.344, 0.009)
    box(rail, [s * 0.25, 0, 0.228], 0.047, 0.032, 0.534)
    ribbon(rail, [s * 0.25, -0.315, 0], [s * 0.25, 0, 0.435], 0.034, 0.035)
    if (near) {
      for (const y of [0.072, 0.34]) rod(zinc, [s * 0.274, y, 0.46], [s * 0.274, y, 0.477], 0.007, 0.007, 6)
      box(rail, [s * 0.25, -0.134, 0.012], 0.033, 0.401, 0.03)
      for (let i = 0; i < 12; i++) box(soot, [s * 0.31, 0.232, 0.095 + i * 0.018], 0.005, 0.233, 0.011)
    }
  }
  if (near) {
    loop(soot, [0, 0.216, 0.475], 0.141, 0.008, 16)
    rod(rail, [0, 0.216, 0.46], [0, 0.216, 0.482], 0.039, 0.039, 12)
    for (let i = 0; i < 5; i++)
      at([0, 0.216, 0.478], [0, 0, (i * 2 * pi) / 5], () => {
        box(soot, [0, 0.09, 0], 0.033, 0.113, 0.003)
      })
    box(oxide(0x933929), [0.196, 0.352, 0.49], 0.121, 0.03, 0.006)
    wire(
      rubber,
      [
        [0.268, 0.064, 0.328],
        [0.362, -0.14, 0.232],
        [0.406, -0.4, 0.129],
        [0.48, -0.225, 0.022],
      ],
      0.009,
      10,
    )
    wire(
      zinc,
      [
        [-0.213, 0.022, 0.382],
        [-0.318, -0.122, 0.319],
        [-0.35, -0.53, 0.152],
        [-0.361, -0.721, 0.14],
      ],
      0.013,
      9,
    )
  }
}
function hood(w: number, near: boolean) {
  const d = r(0.49, 1.06)
  const tin = {
    ...mat('sheet', one([0x7b837a, 0x96674e, 0x849791, 0x789a9b, 0x976d56]), 0.66, 0.39),
    flat: true,
  }
  at([0, 2.576, 0], [r(0.14, 0.37), 0, r(-0.03, 0.03)], () => {
    box(tin, [0, 0, d / 2], w, 0.028, d)
    box(rail, [0, -0.031, d], w + 0.04, 0.057, 0.022)
    for (let x = -w * 0.49; x < w * 0.5; x += near ? 0.113 : 0.219)
      box(tin, [x, 0.016, d / 2], 0.023, 0.023, d)
    for (const s of sides) {
      const x = s * (w / 2 - 0.106)
      box(soot, [x, -0.025, d / 2], 0.036, 0.044, d)
      ribbon(rail, [x, -0.396, 0], [x, -0.03, d * 0.86], 0.021, 0.027)
    }
  })
}

// Television, ancestral altar, enamel cookware and a line of sauce bottles
// are visible through the open casements, behind the cooler wired glass.
type Room = 'tv' | 'altar' | 'kitchen' | 'laundry' | 'closed'
// Empty bamboo cage with a ceramic feeding cup. Hung on the side of
// the window away from the landing, above the well.
function birdcage() {
  const bamboo = { ...mat('wood', 0xb68449, 0.38), flat: true }
  const foot = metal(0x723521)
  box(rail, [0, 0.761, -0.175], 0.027, 0.031, 0.479)
  ribbon(rail, [0, 0.555, -0.409], [0, 0.759, -0.083], 0.023, 0.025)
  wire(
    soot,
    [
      [0, 0.651, 0],
      [0, 0.757, 0],
      [0.033, 0.8, 0],
      [0.062, 0.762, 0],
    ],
    0.006,
    9,
  )
  rod(foot, [0, 0.538, 0], [0, 0.659, 0], 0.029, 0.014)
  oval(bamboo, [0, 0.603, 0], 0.081, 0.058, 0.081)
  rod(foot, [0, 0, 0], [0, 0.047, 0], 0.179, 0.173, 26)
  for (const y of [0.053, 0.093, 0.374, 0.393]) {
    at([0, y, 0], [pi / 2, 0, 0], () => loop(bamboo, [0, 0, 0], 0.169, 0.006, 26))
  }
  for (let i = 0; i < 32; i++) {
    at([0, 0, 0], (i * pi) / 16, () => {
      wire(
        bamboo,
        [
          [0, 0.037, 0.168],
          [0, 0.241, 0.168],
          [0, 0.392, 0.168],
          [0, 0.474, 0.131],
          [0, 0.559, 0.018],
        ],
        0.0033,
        9,
        4,
      )
    })
  }
  rod(timber, [-0.166, 0.181, 0], [0.166, 0.181, 0], 0.009)
  rod(zinc, [0.014, 0.125, 0.112], [0.014, 0.181, 0.112], 0.019, 0.039)
  rod(metal(0x293555), [0.014, 0.142, 0.112], [0.014, 0.151, 0.112], 0.027, 0.031)
}

function room(kind: Room, w: number, h: number, tint: number) {
  const wall = { ...mat('jade', 0xbdb9a8, 1.3), glow: 0.092, flat: true }
  const table = { ...mat('wood', 0xa67855, 1.32), flat: true }
  box(wall, [0, 0, -1.25], w + 0.23, h + 0.32, 0.07)
  for (const s of sides) {
    box(wall, [s * (w / 2 + 0.06), 0, -0.66], 0.09, h + 0.25, 1.18)
    box(wall, [0, s * (h / 2 + 0.06), -0.66], w + 0.1, 0.09, 1.18)
  }
  box(table, [0, -0.416, -0.83], w, 0.064, 0.62)
  if (kind === 'altar') {
    box(table, [0, 0.033, -0.992], 0.615, 0.871, 0.28)
    box(metal(0x70170c), [0, 0.033, -0.829], 0.548, 0.77, 0.049)
    sign('god', [0, 0.093, -0.801], 0.346, 0.556, 0.53)
    box(table, [0, 0.467, -0.905], 0.698, 0.061, 0.41)
    for (const s of sides) {
      box(metal(0xe09d2d), [s * 0.214, -0.277, -0.683], 0.047, 0.208, 0.043)
      oval(lit(0xff3014, 3.94), [s * 0.214, -0.139, -0.683], 0.071, 0.122, 0.069, 8)
      box(metal(0xc12f14), [s * 0.297, 0.038, -0.789], 0.042, 0.808, 0.033)
    }
    rod(metal(0xd59339), [0, -0.392, -0.669], [0, -0.261, -0.669], 0.081, 0.103)
    for (let i = -2; i < 3; i++) ribbon(rail, [0, -0.284, -0.673], [i * 0.023, -0.071, -0.676], 0.005, 0.005)
  } else if (kind === 'tv') {
    at([-0.144, -0.171, -0.727], 0.18, () => {
      box(table, [0, 0, 0], 0.658, 0.468, 0.42)
      box(soot, [0, 0, 0.212], 0.621, 0.424, 0.039)
      box(lit(0x84cbff, 1.12), [-0.05, 0, 0.239], 0.46, 0.356, 0.03)
      for (const s of sides) {
        rod(zinc, [0.228, 0.077 * s, 0.227], [0.228, 0.077 * s, 0.257], 0.031)
        ribbon(soot, [0, 0.234, 0], [s * 0.32, 0.633, -0.05], 0.009, 0.009)
      }
      box(lit(0xff3c18), [0.239, -0.147, 0.239], 0.019, 0.01, 0.008)
    })
    panel(print('family', 0.16), [0.496, 0.238, -1.209], 0.319, 0.307)
  } else {
    const side = one(sides.slice())
    box(table, [side * 0.31, 0.153, -0.939], 0.71, 0.034, 0.359)
    for (let i = 0; i < 5; i++) {
      const x = side * (0.086 + i * 0.12),
        h = r(0.115, 0.218)
      const bottle = metal(one([0x623827, 0x436447, 0x85523d, 0x9d8c63]))
      rod(bottle, [x, 0.176, -0.852], [x, 0.176 + h, -0.852], 0.042, 0.038, 7)
      rod(bottle, [x, 0.176 + h, -0.852], [x, 0.223 + h, -0.852], 0.018, 0.016, 7)
      box(metal(0xb8452a), [x, 0.229 + h, -0.852], 0.034, 0.019, 0.034)
    }
    rod(zinc, [-side * 0.26, -0.387, -0.768], [-side * 0.26, -0.193, -0.768], 0.142, 0.16, 12)
    rod(soot, [-side * 0.26, -0.192, -0.768], [-side * 0.26, -0.154, -0.768], 0.164, 0.083, 12)
    box(soot, [-side * 0.26, -0.144, -0.768], 0.045, 0.02, 0.044)
    panel(print('paper', 0.15, [0, 0, 0.25, 0.5]), [-side * 0.376, 0.079, -1.208], 0.37, 0.51)
  }
  if (kind === 'kitchen' || kind === 'laundry') {
    box(lit(tint, 2.84), [0, h * 0.415, -0.692], 0.669, 0.043, 0.053)
    rod(rail, [-0.766, 0.482, -0.441], [-0.307, 0.482, -0.441], 0.012)
    for (let i = 0; i < 3; i++) {
      const x = -0.723 + i * 0.157
      loop(soot, [x, 0.463, -0.432], 0.021, 0.0035, 9)
      rod(zinc, [x, 0.441, -0.432], [x, 0.19 - 0.063 * i, -0.432], 0.007)
      oval(zinc, [x, 0.151 - 0.063 * i, -0.432], 0.076, 0.106, 0.029, 9)
    }
    const red = metal(0xc74628)
    for (let i = 0; i < 3; i++) {
      const y = -0.387 + i * 0.026
      rod(zinc, [0.321, y, -0.447], [0.321, y + 0.065, -0.447], 0.057, 0.092)
      rod(red, [0.321, y + 0.065, -0.447], [0.321, y + 0.071, -0.447], 0.092, 0.092)
    }
  }
}

function grille(w: number, h: number, d: number, near: boolean) {
  const m = one(frames)
  for (const s of sides) {
    box(m, [0, s * h * 0.5, d], w, 0.028, 0.027)
    box(m, [s * w * 0.5, 0, d], 0.032, h, 0.032)
    for (const y of [-h / 2, 0, h / 2]) box(m, [s * w * 0.5, y, d / 2], 0.024, 0.023, d)
    if (d > 0.26) for (let z = 0.112; z < d - 0.046; z += 0.121) box(m, [s * w * 0.5, 0, z], 0.014, h, 0.014)
  }
  for (let x = -w / 2 + 0.12; x < w / 2 - 0.03; x += near ? 0.121 : 0.143) box(m, [x, 0, d], 0.014, h, 0.014)
  for (const y of [-0.28, 0.122, 0.178]) box(m, [0, y * h, d + 0.009], w, 0.017, 0.019)
  if (d > 0.23) {
    box(rail, [0, -h / 2, d / 2], w, 0.035, d)
    if (near)
      for (let i = 0; i < 3; i++) {
        const x = -w * 0.36 + i * 0.198,
          y = -h / 2 + 0.022
        rod(oxide(one([0xa4563e, 0xb1b7ad, 0x977962])), [x, y, 0.173], [x, y + 0.137, 0.173], 0.061, 0.087, 8)
        for (let j = 0; j < 6; j++)
          ribbon(
            metal(one([0x628051, 0x384e35, 0x8e8d49])),
            [x, y + 0.123, 0.17],
            [x + r(-0.131, 0.131), y + r(0.203, 0.376), 0.167 + r(-0.08, 0.08)],
            0.035,
            0.011,
          )
      }
  }
}

function sash(w: number, h: number, near: boolean, kind: Room, tint: number) {
  const m = one(frames),
    sections = w > 1.65 ? 4 : w > 1.24 ? 3 : 2,
    unit = w / sections
  const glass = {
    ...mat('glass', tint || one([0x2e393a, 0x4d6261, 0x423e39, 0x293431]), 0.68, 0.54),
    flat: true,
    glow: tint ? r(0.28, 1.23) : 0.015,
  }
  const top = h * 0.22,
    low = h - top
  const open = kind !== 'closed'
  if (open) room(kind, w, h, tint)
  else box(soot, [0, 0, -0.049], w + 0.041, h + 0.052, 0.026)
  box(m, [0, h / 2 - top, 0.001], w, 0.046, 0.06)
  for (const s of sides) box(m, [0, (s * h) / 2, 0], w + 0.08, 0.044, 0.088)
  for (let i = 0; i <= sections; i++) {
    const x = -w / 2 + unit * i
    box(m, [x, 0, 0], 0.041, h, 0.068)
    if (i === sections) break
    panel({ ...glass, glow: glass.glow * r(0.65, 1.25) }, [x + unit / 2, low / 2, -0.024], unit, top)
    if (open && i > 0 && i < sections - 1) continue
    const hinged = (open || (near && r() < 0.11)) && (i === 0 || i === sections - 1)
    const side = i === 0 ? 1 : -1
    const leaf = { ...glass, glow: glass.glow * (open ? 0.3 : r() < 0.2 ? 0.24 : 1) }
    if (hinged) {
      at(
        [x + (side === 1 ? 0 : unit), -top / 2, 0.021],
        -side * (open ? r(0.4, 0.66) : r(0.14, 0.24)),
        () => {
          box(leaf, [(side * unit) / 2, 0, 0], unit, low, 0.009)
          for (const s of sides) box(m, [side * unit * 0.5, s * low * 0.5, 0], unit, 0.026, 0.036)
          box(m, [side * unit, 0, 0], 0.026, low, 0.036)
          box(m, [side * unit * 0.5, low * 0.016, 0], unit, 0.021, 0.037)
        },
      )
    } else {
      panel(leaf, [x + unit / 2, -top / 2, -0.018], unit, low)
      if (near || r() < 0.4) box(m, [x + unit / 2, -top / 2, 0.006], unit, 0.022, 0.041)
    }
  }
  if (tint) {
    light([0, 0, 0.219], tint, r(0.482, 1.223), [w * 0.37, h * 0.327, 0.09], 3.83)
    if (open) light([0, 0.23, -0.43], tint, 0.85, [0.23, 0.151, 0.075], 2.17)
  }
}

// Small wire-caged service balconies jut from the wall. Bottoms and
// supports are as important here as the fronts when looking straight up.
function projection(w: number, near: boolean) {
  const m = one(frames),
    d = r(0.68, 1.07)
  const sheeting = { ...mat('sheet', one([0x678e92, 0x96a39a, 0x7b7b66, 0x8e6753]), 0.85), flat: true }
  box(m, [0, 0.167, d / 2], w, 0.053, d + 0.06)
  box(sheeting, [0, 0.421, d], w, 0.519, 0.035)
  for (const s of sides) {
    const x = s * (w / 2 - 0.02)
    box(sheeting, [x, 0.421, d / 2], 0.037, 0.519, d)
    box(m, [x, 1.257, d], 0.057, 2.212, 0.038)
    box(m, [x, 0.701, d / 2], 0.033, 0.039, d)
    box(m, [x, 2.341, d / 2], 0.04, 0.04, d)
    for (let z = 0.131; z < d - 0.059; z += 0.133) box(m, [x, 1.528, z], 0.014, 1.648, 0.014)
    ribbon(rail, [x, -0.242, 0], [x, 0.142, d - 0.06], 0.038, 0.044)
  }
  for (const y of [0.177, 0.703, 1.91, 2.36]) box(m, [0, y, d + 0.027], w, 0.034, 0.039)
  for (let x = -w * 0.5 + 0.151; x < w * 0.5 - 0.07; x += 0.151) {
    box(m, [x, 1.525, d], 0.014, 1.649, 0.014)
    if (near) box(m, [x, 0.431, d + 0.023], 0.016, 0.504, 0.017)
  }
  if (near) {
    const crate = metal(one([0x588d87, 0xa03c18, 0x8e8249]))
    box(crate, [0.251, 0.535, d * 0.5], 0.436, 0.676, 0.359)
    for (let i = 0; i < 6; i++) box(soot, [0.098 + i * 0.06, 0.803, d * 0.5 + 0.184], 0.041, 0.086, 0.009)
    rod(soot, [-0.444, 0.194, d * 0.5], [-0.444, 0.846, d * 0.52], 0.168, 0.216, 10)
    rod(zinc, [-0.444, 0.825, d * 0.52], [-0.444, 0.872, d * 0.52], 0.223, 0.222, 10)
    ribbon(timber, [-0.444, 0.841, d * 0.5], [-0.73, 1.73, d * 0.44], 0.024, 0.024)
  }
}

// Telephone pairs joined at a porcelain insulator, dipping to different
// heights under the same slab. They are independent of the bridge spans.
function drops(width: number, near: boolean) {
  const count = near ? one([1, 2, 3]) : one([1, 2])
  const end = width * 0.5
  const weight = r(0.058, 0.401)
  for (let i = 0; i < count; i++) {
    const m = one([rubber, soot, rail, metal(0x635438)])
    const d = r(0.218, 0.364),
      y = 2.633 + 0.046 * i
    wire(
      m,
      [
        [-end, y, 0.146],
        [-0.68, y - weight * 0.63, d],
        [r(-0.35, 0.34), y - weight - r(0.01, 0.16), d + 0.079],
        [0.93, y - weight * 0.37, d],
        [end, y, 0.146],
      ],
      r(0.006, 0.016),
      near ? 11 : 7,
      5,
    )
  }
  box(rail, [end - 0.063, 2.649, 0.069], 0.094, 0.184, 0.153)
  if (near) {
    rod(zinc, [end - 0.064, 2.647, 0.096], [end - 0.064, 2.647, 0.23], 0.033, 0.033, 8)
    if (r() < 0.45) {
      const x = end - 0.327
      box(oxide(0x8a8a77), [x, 1.774, 0.109], 0.202, 0.303, 0.185)
      box(soot, [x, 1.811, 0.206], 0.132, 0.094, 0.02)
      wire(
        rubber,
        [
          [x, 1.622, 0.109],
          [x - 0.048, 1.342, 0.186],
          [x + 0.159, 1.362, 0.227],
          [x + 0.237, 2.041, 0.213],
          [end - 0.056, 2.659, 0.148],
        ],
        0.012,
        14,
      )
    }
  }
}

function extractor() {
  box(zinc, [0, 0, 0], 0.452, 0.452, 0.074)
  box(soot, [0, 0, 0.043], 0.402, 0.402, 0.031)
  loop(rail, [0, 0, 0.084], 0.188, 0.013, 18)
  rod(zinc, [0, 0, 0.037], [0, 0, 0.114], 0.059, 0.048, 12)
  for (let i = 0; i < 5; i++)
    at([0, 0, 0.082], [0, 0, (i * 2 * pi) / 5], () => {
      at([0, 0.109, 0], [0.14, 0.23, -0.19], () => box(zinc, [0, 0, 0], 0.061, 0.123, 0.012))
    })
  for (let i = -3; i < 4; i++) box(rail, [0, i * 0.053, 0.122], 0.4, 0.007, 0.011)
}

function bay(side: number, col: number, floor: number, width: number, near: boolean, face: Finish) {
  const isBridge = side < 2 && floor === 0
  const adjoining = isBridge && Math.abs(col - 3) === 1
  const kitchenWindow = side === 0 && floor === 0 && col === 4
  let feature: Room = 'closed'
  if (side === 1 && floor === 0 && col === 2) feature = 'altar'
  if (side === 1 && floor === 0 && col === 4) feature = 'tv'
  if (side === 0 && floor === 0 && col === 2) feature = 'laundry'
  if (side === 2 && floor === 0 && col === 1) feature = 'kitchen'
  if (side === 3 && floor === 1 && col === 1) feature = 'kitchen'
  const center = isBridge && col === 3
  const concrete = { ...mat('cement', 0xb2aa94, 1.26), flat: !near, density: 11 }
  if (center) {
    box(concrete, [0, 2.778, -0.074], width, 0.176, 0.198)
    return
  }
  const ledge = one([0.024, 0.031, 0.078, 0.155])
  box(concrete, [0, -0.079, -0.073 + ledge / 2], width, 0.158, 0.146 + ledge)
  if (floor === -3) box(face, [0, -0.323, -0.097], width, 0.338, 0.181)
  const accent = feature !== 'closed'
  if (!adjoining && !accent && r() < 0.19) {
    box(face, [0, 1.366, -0.09], width, 2.732, 0.18)
    if (near && (side + col + floor) % 2 === 0) {
      at([0.222, 1.861, 0.019], 0, extractor)
    } else if (r() < 0.72) {
      box(soot, [0.22, 1.859, 0.014], 0.716, 0.523, 0.05)
      for (let i = 0; i < 9; i++) box(zinc, [0.22, 1.641 + i * 0.055, 0.057], 0.667, 0.023, 0.063)
    }
    if (r() < 0.76) at([-0.157, 0.87, 0.027], 0, () => aircon(near))
    return
  }
  const w = kitchenWindow ? 1.37 : accent ? 1.822 : r(1.16, 2.096)
  const h = kitchenWindow ? 1.11 : accent ? 1.453 : r(1.016, 1.569)
  const mid = kitchenWindow ? 1.8 : accent ? 1.51 : r(1.467, 1.721)
  const x = kitchenWindow ? -0.257 : adjoining || accent ? 0 : r(-0.163, 0.158)
  const depth = kitchenWindow ? 0.026 : 0.166
  const fore = kitchenWindow ? 0.119 : adjoining ? 0.069 : r() < 0.21 ? r(0.249, 0.471) : 0.014
  for (const s of sides) {
    const uw = (width - w) / 2 - s * x
    box(face, [(s * (width - uw)) / 2, 1.366, (fore - depth) / 2], uw, 2.732, fore + depth)
  }
  const lo = mid - h / 2,
    hi = mid + h / 2
  box(face, [x, lo / 2, (fore - depth) / 2], w, lo, fore + depth)
  box(face, [x, (2.732 + hi) / 2, (fore - depth) / 2], w, 2.732 - hi, fore + depth)
  const tint =
    feature === 'altar'
      ? 0xff4722
      : feature === 'tv'
        ? blue
        : feature === 'kitchen'
          ? cool
          : feature === 'laundry'
            ? warm
            : kitchenWindow
              ? 0
              : r() < (near ? 0.327 : 0.243)
                ? one([warm, warm, amber, cool, cool, blue])
                : 0
  const rack = feature === 'laundry' || (!accent && !adjoining && r() < 0.216)
  at([x, 0, fore], 0, () => {
    box(concrete, [0, lo - 0.047, 0.058], w + 0.231, 0.09, 0.258)
    at([0, mid, -0.051], 0, () => sash(w, h, near, feature, tint))
    if (feature === 'tv') at([1.035, 1.525, 0.408], 0, birdcage)
    if (feature === 'altar') {
      const gold = metal(0xce8646)
      const scarlet = metal(0x9b190e)
      for (const s of sides) {
        const x = s * (w / 2 + 0.157)
        box(scarlet, [x, mid, 0.012], 0.142, 0.874, 0.018)
        for (const y of [-0.363, -0.323, 0.323, 0.363]) box(gold, [x, mid + y, 0.024], 0.123, 0.006, 0.009)
        for (const y of [-0.222, 0, 0.222]) sign('fortune', [x, mid + y, 0.024], 0.121, 0.121, 0.144)
      }
    }
    if (!adjoining && r() < 0.36) hood(w + 0.282, near)
    const balcony = !adjoining && !rack && !accent && (floor * 7 + side * 11 + col * 3) % 5 === 0
    if (balcony) projection(w + 0.222, near)
    else if (!accent && r() < 0.58)
      at([0, mid, 0], 0, () =>
        grille(w + 0.082, h + 0.075, adjoining ? 0.083 : r() < 0.47 ? 0.117 : r(0.263, 0.509), near),
      )
    if (!balcony && !adjoining && !rack && r() < 0.52)
      at([one(sides.slice()) * (w / 2 - 0.302), Math.max(0.038, lo - 0.543), 0.012], 0, () => aircon(near))
    if (rack) {
      if (adjoining) at([-0.5, 0, 0], 0, () => laundry(1.47, near))
      else laundry(w + 0.177, near)
    }
  })
}

function stacks(x: number, floor: number, near: boolean, n: number) {
  const base = floor * pitch
  for (let i = 0; i < n; i++) {
    const radius = [0.074, 0.049, 0.024][i],
      z = 0.177 + (i === 1 ? 0.038 : 0),
      u = x + i * 0.164
    const skin = [rail, zinc, soot][i]
    const pipe = (a: number, b: number, d: number, m: Finish) =>
      rod(m, [u, base + a, z], [u, base + b, z], d, d, near ? 9 : 6, false)
    pipe(0, pitch, radius, skin)
    pipe(0.282, 0.411, radius * 1.24, skin)
    if (near) {
      // Bolted collar around each riser.
      for (const side of sides) {
        box(rail, [u + radius * 1.27 * side, base + 0.339, z], radius * 0.562, 0.086, 0.041)
        rod(
          soot,
          [u + radius * 1.36 * side, base + 0.34, z + 0.016],
          [u + radius * 1.36 * side, base + 0.34, z + 0.032],
          0.009,
          0.009,
          6,
        )
      }
    }
    if (near || i === 0) {
      pipe(2.168, 2.225, radius * 1.18, soot)
      box(rail, [u, base + 2.194, 0.091], 0.051, 0.039, 0.158)
      if (near) pipe(0.297, 0.32, radius * 1.28, zinc)
    }
    if (i === 0 && r() < 0.49) {
      const s = floor === 0 && Math.abs(x) < 1.6 ? Math.sign(x) : one(sides.slice())
      wire(
        skin,
        [
          [u, base + 0.419, z],
          [u + s * 0.141, base + 0.624, z + 0.083],
          [u + s * 0.374, base + 0.719, z + 0.071],
          [u + s * 0.43, base + 0.731, 0],
        ],
        0.044,
        7,
        6,
      )
    }
  }
}

function roof(width: number) {
  box(rail, [0, 0.184, 0.024], width, 0.442, 0.183)
  box(zinc, [0, 0.411, 0.023], width + 0.04, 0.041, 0.234)
  if (r() < 0.48) {
    const h = r(1.18, 3.77)
    box(soot, [0.13, h * 0.5, -0.083], 0.026, h, 0.026)
    at([0.13, h - 0.249, -0.083], r(-1, 1), () => {
      box(soot, [0, 0, 0], 1.114, 0.023, 0.02)
      for (let i = 0; i < 8; i++) box(soot, [-0.512 + i * 0.148, 0, 0], 0.015, 0.015, 0.702 - i * 0.054)
    })
  } else if (r() < 0.5) {
    const h = r(0.83, 1.76)
    rod(rail, [0, 0, -0.81], [0, h, -0.81], 0.684, 0.684, 12)
    for (const d of [0.137, h - 0.044]) rod(soot, [0, d, -0.81], [0, d + 0.046, -0.81], 0.71, 0.71, 12)
  }
}

function block(side: number) {
  const widths = side < 2 ? [2.91, 2.92, 2.9, 2.54, 2.9, 2.92, 2.91] : [3, 3, 3, 3]
  let edge = side < 2 ? -10 : -6
  for (const [col, width] of widths.entries()) {
    seed = 1731475 + (col + 9 * side) * 3179
    const finish = one([
      mat('stucco', 0xab9d88, 2.18),
      mat('cement', 0xc0b8a6, 2.1),
      mat('jade', 0x9daf9e, 2.17),
      mat('flake', 0xa39c8e, 2.1),
    ])
    const top = one([9, 10, 10, 11, 11, 12]),
      n = one([1, 1, 2, 2, 3])
    const down = side < 2 && col === 4 ? edge + 0.19 : side < 2 && col === 3 ? edge - 0.19 : edge + 0.077
    for (let floor = -3; floor < top; floor++) {
      seed = 211019 + 1189 * (col + 9 * side) + 79159 * (floor + 3)
      const near = floor >= -2 && floor <= 1
      area(near ? 8 : 9, () => {
        const face = { ...finish, density: near ? 14 : 7, flat: !near }
        at([edge + width / 2, floor * pitch, 0], 0, () => bay(side, col, floor, width, near, face))
        if (col > 0) {
          stacks(down, floor, near, side < 2 && col === 3 ? 1 : n)
          if ((col + side) % 2 === 0 && !(side < 2 && floor === 0 && (col === 3 || col === 4)))
            box(face, [edge, (floor + 0.5) * pitch, 0.036], 0.211, pitch, 0.17)
        }
        if (!(side < 2 && floor === 0 && col === 3) && r() < (near ? 0.82 : 0.48))
          at([edge + width / 2, floor * pitch, 0], 0, () => drops(width - 0.064, near))
        if (floor === top - 1) at([edge + width / 2, top * pitch, 0], 0, () => roof(width))
      })
    }
    edge += width
  }
}

export function canyon() {
  at([7.95, 1.98, -40.92], pi / 2, () => block(0))
  at([19.95, 1.98, -40.92], -pi / 2, () => block(1))
  at([13.95, 1.98, -50.92], 0, () => block(2))
  at([13.95, 1.98, -30.92], pi, () => block(3))
}
