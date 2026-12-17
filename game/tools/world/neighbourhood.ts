import { CylinderGeometry, LatheGeometry, PlaneGeometry, Vector2 } from 'three'
import {
  at,
  box,
  detail,
  mat,
  mesh,
  panel,
  pi,
  plain,
  print,
  rand,
  rod,
  sides,
  wire,
  type XYZ,
  world,
  type Finish,
} from './geometry'
export const tile = (x: number, y: number, w: number, h: number, g = 0) =>
  print('wares', g, [(x + 2) / 1024, (y + 2) / 1024, (w - 4) / 1024, (h - 4) / 1024])
export const label = (id: number) => ({
  ...tile((id % 6) * 128, Math.floor(id / 6) * 160, 128, 160, 0.065),
  spec: 0.34,
})
const ochre = plain(0xb28750),
  gold = mat('metal', 0xffc65c, 0.23, 0.72),
  soot = plain(0x30241e)
export function vessel(m: Finish, p: XYZ, profile: number[][], n = 16) {
  mesh(
    m,
    new LatheGeometry(
      profile.map(([x, y]) => new Vector2(x, y)),
      n,
    ),
    p,
    undefined,
    [0.38, 0.17],
  )
}
export function trimShrine(seed: number) {
  detail(seed, () => {
    const oxide = mat('metal', 0x996135, 0.21, 0.54)
    for (const s of sides) {
      box(gold, [s * 0.209, 0.444, 0.075], 0.005, 0.77, 0.01)
      box(oxide, [s * 0.233, 0.43, 0.265], 0.024, 0.037, 0.005)
      for (const y of [0.096, 0.763]) box(gold, [s * 0.235, y, 0.265], 0.027, 0.005, 0.003)
      const x = s * 0.167
      vessel(
        oxide,
        [x, 0.084, 0.18],
        [
          [0.042, 0],
          [0.042, 0.012],
          [0.034, 0.016],
          [0.03, 0.03],
          [0.02, 0.035],
          [0.014, 0.088],
          [0.034, 0.097],
          [0.036, 0.109],
        ],
        12,
      )
      for (const y of [0.098, 0.181, 0.267])
        rod(gold, [x, y, 0.18], [x, y + 0.004, 0.18], 0.035, 0.035, 12, false)
      for (let j = 0; j < 6; j++) {
        const a = (pi * j) / 3,
          tx = Math.cos(a),
          tz = Math.sin(a)
        wire(
          oxide,
          [
            [x + tx * 0.032, 0.183, 0.18 + tz * 0.032],
            [x + tx * 0.039, 0.226, 0.18 + tz * 0.039],
            [x + tx * 0.032, 0.27, 0.18 + tz * 0.032],
          ],
          0.0016,
          4,
          3,
        )
      }
    }
    box(gold, [0, 0.885, 0.291], 0.547, 0.004, 0.003)
    box(gold, [0, 0.064, 0.309], 0.503, 0.004, 0.003)
    // Rolled lip, three feet, recessed ash, burnt stubs.
    for (const a of [0, (2 * pi) / 3, (4 * pi) / 3]) {
      const x = 0.057 * Math.sin(a),
        z = 0.218 + 0.057 * Math.cos(a)
      rod(oxide, [x, 0.083, z], [x, 0.108, z], 0.012, 0.009, 7)
    }
    vessel(
      oxide,
      [0, 0.095, 0.218],
      [
        [0.044, 0],
        [0.066, 0.009],
        [0.083, 0.026],
        [0.084, 0.044],
        [0.077, 0.056],
        [0.088, 0.062],
        [0.088, 0.068],
        [0.076, 0.068],
        [0.073, 0.052],
      ],
      20,
    )
    for (const y of [0.119, 0.151]) rod(gold, [0, y, 0.218], [0, y + 0.003, 0.218], 0.084, 0.084, 20, false)
    rod(mat('cement', 0xb4a794, 0.11), [0, 0.143, 0.218], [0, 0.15, 0.218], 0.074, 0.075, 20)
    for (const s of sides)
      wire(
        gold,
        [
          [s * 0.078, 0.14, 0.218],
          [s * 0.108, 0.169, 0.218],
          [s * 0.113, 0.138, 0.218],
          [s * 0.078, 0.117, 0.218],
        ],
        0.005,
        10,
        5,
      )
    for (let i = 0; i < 21; i++) {
      const a = rand(0, pi * 2),
        r = rand(0.011, 0.07),
        x = r * Math.cos(a),
        z = 0.218 + r * Math.sin(a)
      rod(i % 3 ? soot : plain(0xc5b9a3), [x, 0.149, z], [x + 0.002, rand(0.152, 0.174), z], 0.002, 0.0016, 4)
    }
    for (let i = 0; i < 19; i++)
      box(plain(0xcac0a6), [rand(-0.137, 0.137), 0.084, rand(0.182, 0.301)], rand(0.002, 0.009), 0.001, 0.002)
  })
}
export function cartonTrim(w: number, h: number, d: number) {
  detail(Math.floor(w * 1742), () => {
    const height = world([0, 0, 0])[1]
    for (const s of sides) {
      box(plain(0xb7905b), [s * (w / 4 + 0.001), h + 0.001, 0], w * 0.5 - 0.003, 0.003, d - 0.002)
      box(plain(0x967148, 0.58), [0, h - 0.033, s * (d / 2 + 0.001)], 0.053, 0.066, 0.002)
      at([s * (w / 2 + 0.001), h * 0.53, 0], (s * pi) / 2, () => {
        if (height > 0.3 && height < 0.62) {
          box(plain(0x503319), [0, 0.056, 0], 0.099, 0.024, 0.002)
          at([0.021, -0.016, 0.002], [0, 0, 0.08], () =>
            panel(tile(768, 768, 256, 192), [0, 0, 0], 0.13, 0.098),
          )
        } else
          panel(
            tile(768, 768, 256, 192),
            [0, 0, 0],
            d * (height > 0.62 ? 0.7 : 0.84),
            h * (height > 0.62 ? 0.54 : 0.73),
          )
      })
    }
    at([w * 0.27, h + 0.003, -0.056], [-pi / 2, 0.11, 0], () =>
      panel(tile(768, 768, 256, 192), [0, 0, 0], w * 0.31, 0.095),
    )
    for (let i = 0; i < 8; i++)
      box(
        plain(0x725335),
        [rand(-w * 0.42, w * 0.42), 0.008, d / 2 + 0.001],
        rand(0.008, 0.041),
        rand(0.004, 0.012),
        0.001,
      )
  })
}
export function sack(p: XYZ, r: number) {
  const g = new CylinderGeometry(0.5, 0.5, 1, 15, 7),
    v = g.attributes.position
  const seed = p[2] * 17 + r * 34
  for (let i = 0; i < v.count; i++) {
    const a = Math.atan2(v.getZ(i), v.getX(i)),
      u = v.getY(i) + 0.5
    const radius =
      [0.65, 0.99, 1.07, 1, 0.87, 0.56, 0.14, 0.34][Math.round(u * 7)] *
      (1 + 0.12 * Math.sin(a * 3 + seed + u * 2) + 0.09 * Math.cos(a * 7 + u * 3))
    v.setXYZ(
      i,
      r * (v.getX(i) * radius + 0.14 * u * u),
      r * (1.06 * u + 0.046 * u * Math.cos(5 * a + seed)),
      r * v.getZ(i) * radius * 0.85,
    )
  }
  g.computeVertexNormals()
  mesh(mat('sheet', seed % 3 > 1 ? 0x675943 : 0x302c2c, 0.31, 0.71), g, p)
  detail(455, () =>
    rod(
      ochre,
      [p[0] + r * 0.105, p[1] + r * 0.898, p[2]],
      [p[0] + r * 0.105, p[1] + r * 0.929, p[2]],
      r * 0.099,
      r * 0.093,
      9,
    ),
  )
}
export function folded(m: Finish, w: number, h: number, bend: number) {
  const g = new PlaneGeometry(w, h, 6, 5),
    a = g.attributes.position
  for (let i = 0; i < a.count; i++) {
    const u = a.getX(i) / w,
      v = a.getY(i) / h
    a.setZ(i, bend * (Math.max(0, Math.abs(u + v * 0.27) - 0.31) * 2 + 0.05 * (1 + Math.sin(u * 23 + v * 4))))
  }
  g.computeVertexNormals()
  mesh(m, g, [0, 0, 0])
}
export function stockroom() {
  detail(981, () => {
    // Tied waste paper, folded corrugate, returnable bottles and wet market trays.
    for (const [x, z] of [
      [-0.76, -2.56],
      [0.91, -6.59],
      [-0.89, -11.4],
      [0.94, -23.43],
    ]) {
      at([x, 0.004, z], rand(-0.29, 0.28), () => {
        for (let i = 0; i < 6; i++)
          at([rand(-0.012, 0.012), 0.009 + i * 0.021, 0], rand(-0.11, 0.11), () => {
            box(i % 2 ? ochre : plain(0x785638), [0, 0, 0], 0.24, 0.018, 0.29)
            box(soot, [0, 0, 0.146], 0.232, 0.003, 0.001)
          })
        for (const s of sides) box(plain(0x7b231a), [s * 0.074, 0.063, 0], 0.005, 0.131, 0.315)
        at([0, 0.132, 0], [-pi / 2, 0.16, 0], () => folded(tile(768, 768, 256, 192), 0.194, 0.148, 0.034))
      })
    }
    for (let j = 0; j < 3; j++)
      vessel(
        mat('sheet', 0x34502a, 0.13, 0.88),
        [-0.73 + j * 0.079, 0.005, -3.04],
        [
          [0.03, 0],
          [0.031, 0.134],
          [0.014, 0.161],
          [0.011, 0.21],
          [0.014, 0.214],
          [0.01, 0.22],
        ],
        9,
      )
    for (const s of sides)
      at([s * 2.69, 0.014, -16.23], 0.16 * s, () => {
        const foam = mat('stucco', 0xd6cdb4, 0.24)
        box(foam, [0, 0.011, 0], 0.38, 0.022, 0.43)
        for (const f of sides) {
          box(foam, [f * 0.179, 0.065, 0], 0.022, 0.13, 0.43)
          box(foam, [0, 0.065, f * 0.205], 0.34, 0.13, 0.021)
        }
        at([0, 0.031, 0], [-pi / 2, 0.13, 0], () => folded(tile(768, 768, 256, 192), 0.29, 0.28, 0.115))
      })
  })
}
// Jagged hand-filled mortar collars and exposed courses at chipped jambs.
export function repair(x: number, y: number, w: number, h: number, brick = false) {
  detail(1009 + x * 717 + y * 91, () =>
    at([x, y, 0.004], 0, () => {
      const g = new PlaneGeometry(w, h, 6, 7),
        v = g.attributes.position
      for (let i = 0; i < v.count; i++) {
        const u = v.getX(i) / w,
          t = v.getY(i) / h
        v.setXYZ(
          i,
          u * w * (1 + rand(-0.18, 0.14) - 0.41 * t * t),
          t * h * (1 + rand(-0.13, 0.11)),
          rand(-0.002, 0.005),
        )
      }
      g.computeVertexNormals()
      mesh(mat('cement', brick ? 0x856848 : 0xc5bda6, 0.38), g, [0, 0, 0])
      if (brick) {
        for (let j = 0; j < 3; j++) {
          const l = rand(0.47, 0.79) * w
          box(
            mat('stucco', j % 2 ? 0x97402b : 0xad5534, 0.27),
            [rand(-0.055, 0.05) * w, h * (j - 1) * 0.198, 0.006],
            l,
            h * 0.174,
            0.009,
          )
        }
      } else
        for (const s of sides)
          rod(soot, [s * w * 0.39, 0.31 * h, 0.004], [s * w * 0.39, 0.31 * h, 0.011], 0.006, 0.005, 6)
      for (let j = 0; j < 7; j++)
        box(
          mat('cement', 0xd2c5a9, 0.17),
          [rand(-0.37, 0.37) * w, rand(-0.4, 0.4) * h, 0.009],
          rand(0.007, 0.025),
          rand(0.004, 0.019),
          0.005,
        )
    }),
  )
}
// The printed front occupies one third of the circumference. Keep the seam behind the tin.
export function wrap(m: Finish, p: XYZ, r: number, h: number, angle: number) {
  const g = new CylinderGeometry(r, r, h, 18, 1, true, -Math.PI + angle)
  const uv = g.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setX(i, Math.max(0, Math.min(1, (uv.getX(i) - 0.5) * 3 + 0.5)))
  mesh(m, g, p)
}
export function changeTray() {
  detail(957, () => {
    at([-0.11, 0.953, 0.063], 0.14, () => {
      box(plain(0x804b2d), [0, 0.003, 0], 0.12, 0.005, 0.145)
      for (let i = 0; i < 7; i++)
        at([0, 0.007 + i * 0.001, 0], rand(-0.09, 0.09), () => {
          box(plain(i % 2 ? 0x8e9767 : 0xaead81), [0, 0, 0], 0.061, 0.001, 0.119)
        })
      box(ochre, [0, 0.012, 0], 0.066, 0.007, 0.008)
    })
    for (let i = 0; i < 2; i++)
      at([-0.704, 0.953, 0.16], [-pi / 2, 0, 0], () => {
        const path: XYZ[] = []
        for (let j = 0; j <= 15; j++) path.push([0.065 * Math.sin(j * 0.36), 0.065 * Math.cos(j * 0.36), 0])
        wire(plain(i ? 0x633a18 : 0x744021), path, 0.0018, 18, 4)
      })
    at([1.17, 0.955, 0.155], 0.14, () => {
      box(ochre, [0, 0.023, 0], 0.156, 0.046, 0.139)
      for (const s of sides) box(plain(0xd0ab69), [s * 0.074, 0.058, 0], 0.008, 0.05, 0.139)
      for (let j = 0; j < 4; j++)
        at([0, 0.057 + j * 0.011, -0.031 + j * 0.022], [-1.51 + j * 0.14, 0.07, 0], () =>
          folded(label(25 + j), 0.117, 0.088, 0.017),
        )
    })
  })
}
