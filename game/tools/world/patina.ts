// Detail pass. Coordinates are in the local frame of each opening.
import { at, box, rod, oval, loop, wire, panel, pi, plain, print, mat, sides, rand } from './geometry'
import { brass, pine, steel, iron, rim, grey } from './fixtures'
const enamel = plain(0xdcd3b2, 0.52),
  ink = plain(0x291d16),
  red = plain(0xaa3017)
function slip(n: number, x: number, y: number, z: number, width: number, h: number, roll = 0) {
  const uv = n < 8 ? [n * 112 + 5, 5, 102, 502] : [896 + 6, (n - 8) * 128 + 6, 116, 116]
  const m = print('blessings', 0.045, [uv[0] / 1024, uv[1] / 512, uv[2] / 1024, uv[3] / 512])
  at([x, y, z], [0, 0, roll], () => {
    panel(m, [0, 0, 0], width, h)
    for (const s of sides) box(plain(0xbb955c), [s * width * 0.302, h * 0.48, 0.002], 0.018, 0.021, 0.002)
  })
}
export function doorstep(id: number, w: number) {
  const side = w / 2 + (id === 5 ? 0.15 : 0.18)
  if (id === 0) slip(8, 0, 1.47, 0.198, 0.218, 0.218, pi / 4)
  else if (id === 2) slip(6, -0.21, 1.51, 0.201, 0.115, 0.552, 0.048)
  else if (id === 4) slip(9, 0.02, 1.4, 0.199, 0.245, 0.245, pi / 4)
  else {
    const pair = id === 1 ? 0 : id === 3 ? 2 : 4
    for (const s of sides)
      slip(
        pair + Number(s < 0),
        s * side,
        1.33,
        0.003,
        id === 5 ? 0.106 : 0.124,
        0.835 + pair * 0.008,
        s * 0.016,
      )
    if (id === 1) slip(10, 0, 1.69, 0.201, 0.169, 0.169, pi / 4)
    if (id === 5) slip(7, 0.12, 1.64, 0.202, 0.097, 0.49, -0.051)
  }
  // Paint worn off the letter slot, screws and an overhanging rain lip
  const x = id % 2 ? -0.147 : 0.14
  box(iron, [x, 0.8, 0.197], 0.258, 0.09, 0.02)
  box(ink, [x, 0.817, 0.21], 0.224, 0.03, 0.01)
  box(brass, [x, 0.84, 0.219], 0.242, 0.013, 0.044)
  for (const s of sides) rod(rim, [x + s * 0.104, 0.78, 0.205], [x + s * 0.104, 0.78, 0.216], 0.005)
  if (id === 1 || id === 3 || id === 5) {
    for (const s of sides)
      at([0.19 + s * 0.072, 0.037, 0.295 + id * 0.012 + s * 0.024], s * 0.21 + id * 0.15, () => {
        oval(ink, [0, -0.009, 0], 0.108, 0.034, 0.231, 8)
        oval(plain(id === 5 ? 0x33554f : 0x803323), [0, 0.011, -0.046], 0.105, 0.067, 0.092, 8)
      })
  }
  if (id === 2 || id === 0) {
    // bamboo-handled cloth umbrella
    at([-0.36, 0.04, 0.228], [0, 0, 0.083], () => {
      rod(plain(id ? 0x284842 : 0x60262c), [0, 0, 0], [0, 0.53, 0], 0.021, 0.065, 8)
      rod(pine, [0, 0.52, 0], [0, 0.734, 0], 0.011)
      wire(
        pine,
        [
          [0, 0.71, 0],
          [0, 0.768, 0],
          [0.038, 0.795, 0],
          [0.074, 0.768, 0],
          [0.074, 0.727, 0],
        ],
        0.011,
        9,
      )
      rod(ink, [0, 0.33, 0], [0, 0.351, 0], 0.051)
    })
  }
}
export function sill(w: number, h: number, id: number) {
  const y = -h / 2
  // Recessed sash and a sliding latch behind the bars
  for (const x of [-w * 0.47, w * (id % 2 ? 0.121 : -0.143), w * 0.47]) {
    box(grey, [x, 0, 0.071], 0.027, h, 0.038)
    box(iron, [x + 0.014, 0, 0.081], 0.005, h, 0.008)
  }
  for (const s of sides) {
    box(grey, [0, s * (h / 2 - 0.034), 0.084], w, 0.022, 0.028)
    box(steel, [s * w * 0.475, y + 0.024, 0.136], 0.074, 0.013, 0.085)
  }
  box(brass, [w * (id % 2 ? 0.121 : -0.143), -0.048, 0.097], 0.06, 0.027, 0.026)
  // Window ledge: repurposed tea tin, enamel mug or empty sill
  if (id === 7 || id === 3) return
  const x = w * (id % 2 ? 0.294 : -0.277)
  const r = id % 2 ? 0.061 : 0.042
  const z = 0.084
  rod(id % 2 ? red : enamel, [x, y + 0.008, z], [x, y + 0.147, z], r * 0.87, r, 12)
  rod(ink, [x, y + 0.148, z], [x, y + 0.151, z], r * 0.88, r * 0.88, 12)
  rod(rim, [x, y + 0.139, z], [x, y + 0.15, z], r + 0.002, r + 0.002, 12, false)
  if (id % 2) {
    rod(enamel, [x, y + 0.04, z], [x, y + 0.064, z], r * 0.95, r * 0.97, 12, false)
    for (let j = 0; j < 7; j++) {
      const dx = rand(-0.105, 0.105),
        dy = rand(0.2, 0.345)
      rod(plain(0x4b5c26), [x, y + 0.148, z], [x + dx, y + dy, z], 0.003)
      at([x + dx, y + dy, z], [0, 0.5 * j, -dx * 10], () =>
        oval(plain(j % 2 ? 0x678538 : 0x375633), [0, 0, 0], 0.043, 0.108, 0.018, 6),
      )
    }
  } else loop(enamel, [x + 0.049, y + 0.078, z], 0.031, 0.008, 10)
}
export function butcherDetail() {
  // Token slips, order pad and steel clips mounted to the old counter.
  for (let i = 0; i < 3; i++) {
    const x = -0.94 + i * 0.124
    at([x, 0.681, -15.634], [0.064, 0, (i - 1) * 0.047], () => {
      box(pine, [0, 0, 0], 0.112, 0.163, 0.013)
      panel(
        print('blessings', 0.04, [902 / 1024, 390 / 512, 116 / 1024, 116 / 512]),
        [0, -0.005, 0.008],
        0.104,
        0.128,
      )
      box(rim, [0, 0.066, 0.013], 0.053, 0.029, 0.019)
    })
  }
  for (const s of sides)
    for (let j = 0; j < 3; j++)
      rod(steel, [s * 0.97, 0.128 + j * 0.245, -15.654], [s * 0.97, 0.128 + j * 0.245, -15.641], 0.014)
  // Red and white cotton butcher's twine wound round a wooden bobbin
  const x = 0.926,
    z = -16.097
  rod(pine, [x, 0.821, z], [x, 1.036, z], 0.035)
  for (let j = 0; j < 19; j++)
    rod(
      j % 4 ? enamel : red,
      [x, 0.842 + j * 0.009, z],
      [x, 0.851 + j * 0.009, z],
      0.065 + Math.sin(j * 0.5) * 0.004,
      0.064,
      12,
      false,
    )
  wire(
    enamel,
    [
      [x, 0.934, z + 0.06],
      [0.94, 0.833, -15.852],
      [0.932, 0.826, -15.626],
      [0.893, 0.78, -15.59],
      [0.902, 0.532, -15.59],
    ],
    0.0035,
    12,
    5,
  )
  // Stained folded tea towel on the counter edge
  for (let i = 0; i < 3; i++)
    box(
      mat('sheet', i === 1 ? 0x9c4830 : 0xe1bd95, 0.32),
      [0.806, 0.832 + i * 0.013, -15.708 + i * 0.009],
      0.244,
      0.013,
      0.142,
    )
  for (let j = 0; j < 4; j++) box(red, [0.868 + j * 0.011, 0.867, -15.69], 0.005, 0.005, 0.131)
  for (let i = 0; i < 48; i++) {
    const a = i * 2.4,
      r = 0.113 + rand(0, 0.14)
    at(
      [0.52 + Math.sin(a) * r, 0.815 + 0.213 + (r - 0.113) * 0.068, -15.982 + Math.cos(a) * r],
      rand(-0.38, 0.56),
      () => box(plain(i % 2 ? 0x623722 : 0x955332), [0, 0, 0], 0.002, 0.0018, 0.042),
    )
  }
}
