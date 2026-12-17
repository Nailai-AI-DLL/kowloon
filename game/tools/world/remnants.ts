import {
  at,
  box,
  detail,
  oval,
  panel,
  pi,
  pick,
  plain,
  print,
  rand,
  rod,
  sides,
  wire,
  type XYZ,
} from './geometry'
import { brass, iron, pine, steel } from './fixtures'
export const slip = (id: number) =>
  print('sundries', 0.048, [(id % 4) * 0.25 + 0.003, Math.floor(id / 4) * 0.25 + 0.003, 0.244, 0.244])
const kraft = plain(0x937451),
  coal = plain(0x191912),
  chalk = plain(0xd0c2a0)
function bundle(x: number, y: number, z: number, w: number) {
  for (let i = 0; i < 5; i++)
    at([x, y + i * 0.016 + 0.008, z], rand(-0.08, 0.08), () => {
      box(i % 2 ? chalk : kraft, [0, 0, 0], w, 0.016, w * 0.68)
      if (i === 4) at([0, 0.0086, 0], [-pi / 2, 0, 0], () => panel(slip(15), [0, 0, 0], w, w * 0.68))
    })
  for (const side of sides) box(plain(0x7b3422), [x + w * 0.24 * side, y + 0.043, z], 0.006, 0.088, w * 0.72)
}
function bag(p: XYZ, r: number) {
  at(p, 0, () => {
    const film = plain(0x3c3834, 0.67)
    oval(film, [0, 0.47 * r, 0], r * 1.05, r * 0.95, r * 0.89, 8)
    for (let i = 0; i < 6; i++) {
      const a = (i * pi) / 3
      rod(film, [Math.cos(a) * r * 0.34, 0.56 * r, Math.sin(a) * r * 0.31], [0, r, 0], r * 0.16, 0.012, 5)
    }
    rod(film, [0, r, 0], [r * 0.14, r * 1.19, 0], 0.015, r * 0.145, 7)
    rod(kraft, [0, r * 0.96, 0], [0, r * 1.01, 0], 0.034, 0.027, 6)
  })
}
export function threshold(id: number, w: number) {
  const side = id % 2 ? -1 : 1
  at([side * w * 0.245, 1.495, 0.19], [0, 0, rand(-0.086, 0.086)], () => {
    panel(slip([2, 6, 3, 7, 6, 3][id]), [0, 0, 0], 0.188, 0.206)
    for (const s of sides)
      at([0.055 * s, 0.1, 0.002], [0, 0, s * 0.33], () => box(kraft, [0, 0, 0], 0.032, 0.044, 0.001))
  })
  if (id === 0 || id === 2) {
    for (const s of sides)
      at([s * 0.066 - 0.24, 0.014, 0.37 + rand(-0.068, 0.068)], rand(-0.48, 0.48), () => {
        const m = plain(id ? 0x615243 : 0x245556, 0.48)
        oval(m, [0, 0, 0], 0.107, 0.026, 0.246, 8)
        rod(m, [-0.047, 0.022, -0.02], [0, 0.06, -0.068], 0.019)
        rod(m, [0.047, 0.022, -0.02], [0, 0.06, -0.068], 0.019)
      })
  } else if (id === 1) {
    at([-0.69, -0.071, 0], 0, () => {
      box(plain(0x324b46), [0.38, 0.152, 0.294], 0.32, 0.15, 0.21)
      box(iron, [0.38, 0.231, 0.294], 0.33, 0.019, 0.221)
      wire(
        coal,
        [
          [0.33, 0.24, 0.29],
          [0.33, 0.28, 0.29],
          [0.44, 0.28, 0.29],
          [0.44, 0.24, 0.29],
        ],
        0.01,
        6,
        4,
      )
      for (let i = 0; i < 3; i++)
        at([0.31, 0.276 + i * 0.025, 0.29], [-pi / 2, 0, 0], () =>
          wire(
            coal,
            Array.from({ length: 11 }, (_, j) => [
              0.103 * Math.sin(j * 0.628),
              0.086 * Math.cos(j * 0.628),
              0,
            ]),
            0.009,
            12,
            4,
          ),
        )
    })
  } else if (id === 3) bundle(-0.28, 0.005, 0.327, 0.326)
  else bag([-0.27, 0.004, 0.31], 0.259)
  for (let j = 0; j < id % 3; j++)
    at([side * 0.14 + 0.021 * j, 0.78 + j * 0.026, 0.225], [0.19, 0, rand(-0.21, 0.21)], () =>
      box(j === 2 ? chalk : kraft, [0, 0, 0], 0.18, 0.078, 0.004),
    )
}
export function provisions() {
  // Low stock, offset boxes, a hole left by a sold carton, shelf tickets.
  for (let row = 0; row < 5; row++) {
    const y = [0.505, 0.832, 1.153, 1.55, 1.9][row]
    for (let j = 0; j < 3; j++) {
      const x = -1.46 + j * 1.13 + rand(0.03, 0.47),
        count = pick([1, 2, 4, 5])
      box(plain(0x24170c), [x + 0.189, y + 0.118, -1.302], 0.51, 0.234, 0.01)
      for (let k = 0; k < count; k++)
        at([x + 0.092 * k, y, -1.18 + rand(-0.022, 0.08)], rand(-0.24, 0.24), () => {
          const h = rand(0.123, 0.211)
          box(k % 2 ? kraft : pine, [0, h / 2, 0], 0.089, h, 0.106)
          panel(slip(12 + ((j + row) % 3)), [0, h / 2, 0.054], 0.088, h * 0.87)
        })
      box(chalk, [x, y - 0.04, -1.195], 0.102, 0.041, 0.006)
    }
  }
  // Laundry pegs on an old wire merchandising hoop.
  at([-0.967, 1.85, 0.29], 0, () => {
    rod(iron, [0, 0.13, 0], [0, 0.48, 0], 0.004)
    const ring: XYZ[] = []
    for (let i = 0; i <= 14; i++)
      ring.push([0.245 * Math.cos((i * pi) / 7), 0.01, 0.132 * Math.sin((i * pi) / 7)])
    wire(iron, ring, 0.004, 22, 4)
    for (let i = 0; i < 14; i++) {
      if (i === 5 || i === 11) continue
      const [x, , z] = ring[i]
      at([x, 0, z], [rand(-0.19, 0.19), pi / 2 - (i * pi) / 7, rand(-0.22, 0.22)], () => {
        box(plain(pick([0x843820, 0xa89152, 0xa6643e])), [0, -0.116, 0], 0.114, 0.178, 0.028)
        panel(slip(12 + (i % 3)), [0, -0.116, 0.015], 0.111, 0.146)
        box(kraft, [0, 0, 0.018], 0.014, 0.088, 0.014)
        for (const y of [-0.198, -0.037]) box(chalk, [0, y, 0.015], 0.11, 0.007, 0.002)
      })
    }
  })
  // Ruled ledger, coin change, pencil and an old calculator.
  at([0.142, 0.974, 0.224], [-1.54, 0.037, 0.04], () => {
    box(pine, [0, 0, -0.014], 0.345, 0.313, 0.024)
    panel(print('sundries', 0.14, [0.003, 0.003, 0.494, 0.494]), [0, 0, 0], 0.327, 0.298)
    rod(plain(0xc88514), [0.12, -0.141, 0.007], [0.16, 0.07, 0.007], 0.006)
  })
  for (let j = 0; j < 8; j++) {
    const x = rand(-0.255, -0.072),
      z = rand(0.188, 0.29)
    rod(brass, [x, 0.953, z], [x, 0.957, z], rand(0.011, 0.017), 0.013, 8)
  }
  at([-0.25, 0.971, 0.205], -0.18, () => {
    box(coal, [0, 0, 0], 0.105, 0.031, 0.155)
    box(plain(0x536044), [0, 0.016, -0.049], 0.086, 0.003, 0.028)
    for (let j = 0; j < 16; j++)
      box(
        j === 3 ? plain(0xab3714) : chalk,
        [(j % 4) * 0.022 - 0.034, 0.018, 0.014 + Math.floor(j / 4) * 0.017],
        0.017,
        0.008,
        0.012,
      )
  })
  for (let i = 0; i < 3; i++) {
    const x = 0.44 + i * 0.199
    rod(plain(0x476051, 0.87), [x, 0.954, 0.127], [x, 1.173, 0.127], 0.092, 0.085, 14)
    for (let j = 0; j < 3 + i * 2; j++)
      oval(
        plain(pick([0xa84712, 0x69341c, 0xc68a42])),
        [x + Math.sin(j * 4) * 0.054, 0.982 + j * 0.022, 0.19],
        0.043,
        0.035,
        0.032,
        5,
      )
    panel(slip(12 + i), [x, 1.046, 0.222], 0.097, 0.078)
    rod(plain(0xd3d5b0, 0.92), [x - 0.058, 0.99, 0.197], [x - 0.054, 1.157, 0.194], 0.003)
  }
  bundle(-0.645, 0.002, 0.423, 0.31)
}
export function shutdown() {
  bundle(-0.938, 0.827, -16.156, 0.211)
  // Wet, bunched wiping cloth over the stainless lip.
  for (let i = 0; i < 13; i++) {
    const x = 0.704 + i * 0.018,
      y = 0.596 + Math.sin(i * 2) * 0.021
    const cloth = plain(i === 3 || i === 5 ? 0x6a2519 : pick([0x8f7654, 0xbba584, 0x9f8f70]))
    rod(cloth, [x, 0.837, -15.821], [x, 0.831, -15.578], 0.016, 0.018, 5)
    rod(cloth, [x, 0.831, -15.578], [x + 0.009, y, -15.572 + Math.sin(i) * 0.011], 0.018, 0.014, 5)
  }
  box(steel, [0.879, 0.858, -16.24], 0.18, 0.065, 0.145)
  box(coal, [0.879, 0.893, -16.24], 0.158, 0.006, 0.128)
  for (let i = 0; i < 10; i++) {
    const x = rand(0.82, 0.935),
      z = rand(-16.28, -16.2)
    rod(brass, [x, 0.897, z], [x, 0.901, z], 0.015, 0.014, 8)
  }
  bag([-0.89, 0.003, -16.69], 0.27)
}
export function sweepings() {
  detail(3762, () => {
    for (const s of sides)
      for (const depth of [
        0.77, 2.86, 3.88, 5.84, 7.34, 8.49, 10.7, 12.65, 14.89, 18.55, 21.7, 23.46, 24.9, 26.34, 27.66,
      ]) {
        const market = depth > 13 && depth < 22
        const edge = market ? 2.71 : depth < 10 ? 0.936 : depth > 26 ? 1.39 : 0.795
        const x0 = s * edge
        for (let j = 0; j < 36; j++) {
          const x = x0 - s * rand(0.002, 0.54) * rand(),
            z = -depth + rand(-0.47, 0.47),
            r = rand(0.004, 0.042)
          const grit = plain(pick([0x6b5440, 0x392e25, 0x988563, 0x474236, 0x433325, 0x1b1912]))
          at([x, 0.004, z], rand(-3, 3), () =>
            box(grit, [0, 0, 0], r, 0.004 + r * 0.25, r * rand(0.42, 1.81)),
          )
        }
        for (let j = 0; j < 4; j++) {
          const x = x0 - s * rand(0.046, 0.42),
            z = -depth + rand(-0.45, 0.41)
          at([x, rand(0.005, 0.012), z], [-pi / 2 + rand(-0.052, 0.068), rand(-3, 3), 0], () => {
            const w = rand(0.033, 0.237)
            panel(
              { ...slip(pick([15, 15, 14, 12, 13])), color: pick([0x70563b, 0x958058, 0xa79573]), glow: 0 },
              [0, 0, 0],
              w,
              w * rand(0.34, 1.26),
            )
          })
        }
        if (rand() < 0.38)
          rod(chalk, [x0 - s * 0.33, 0.008, -depth], [x0 - s * 0.276, 0.008, -depth + 0.019], 0.006, 0.005, 5)
      }
    for (const [x, z] of [
      [-0.69, -2.81],
      [0.84, -6.27],
      [-0.854, -11.67],
      [-2.8, -16.91],
      [2.61, -17.32],
      [0.902, -23.74],
      [-1.27, -26.88],
    ]) {
      bag([x, 0.005, z], rand(0.185, 0.319))
      bag([x - 0.041, 0.005, z + 0.233], rand(0.11, 0.198))
    }
    for (const [x, z] of [
      [-0.73, -8.47],
      [0.66, -11.1],
      [-1.34, -14.96],
      [0.73, -23.97],
    ]) {
      at([x, 0.027, z], [-pi / 2, 0.55, 0], () =>
        panel({ ...slip(15), glow: 0, color: 0x827457 }, [0, 0, 0], 0.229, 0.32),
      )
    }
  })
}
