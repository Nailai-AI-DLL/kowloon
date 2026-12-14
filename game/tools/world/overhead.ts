// Additive pass after the shops and flats. Depth is positive towards the
// stairs. Heights for the flats are measured from the upstairs slab.
import { area, at, box, mat, pi, plain, rod, sides, wire, type Finish, type XYZ } from './geometry'
import { copper, drain, grey, iron, rim, rubber, steel } from './fixtures'
import { storey } from '../../src/plan'

const cast = mat('rust', 0x90806b, 0.84, 0.51)
const lead = mat('metal', 0xb3bab3, 0.67, 0.39)
const enamel = mat('rust', 0x557572, 0.65, 0.57)
const grips = [rubber[2], rubber[3], rubber[5], plain(0x612f23), plain(0x988c6f), plain(0x25322a)]

// Bell-and-spigot sockets with a dark gasket and a threaded hanger. The
// suspension rods meet the ceiling or the underside of an existing rack.
function hanger(x: number, y: number, d: number, r: number, top: number, paint: Finish) {
  const roll = (m: Finish, z: number, w: number, k: number, n = 10) =>
    rod(m, [x, y, -d + z - w * 0.5], [x, y, -d + z + w * 0.5], r * k, r * k, n, false)
  rod(paint, [x, y, -d - 0.061], [x, y, -d + 0.061], r * 1.19, r * 1.19, 12)
  roll(rubber[3], 0.029, 0.013, 1.215)
  roll(rim, -0.042, 0.017, 1.232)
  roll(iron, -0.004, 0.032, 1.28)
  const span = r * 1.29
  box(steel, [x, y - span, -d], 2 * span + 0.048, 0.016, 0.037)
  for (const s of sides) {
    const xx = x + s * (span + 0.009)
    rod(iron, [xx, y - span - 0.028, -d], [xx, top, -d], 0.005, 0.005, 5, false)
    rod(rim, [xx, y - span - 0.02, -d], [xx, y - span - 0.008, -d], 0.011, 0.011, 6)
  }
  box(iron, [x, top - 0.008, -d], 2 * span + 0.065, 0.026, 0.063)
}

// A cast waste main between two short return elbows. Sample only the bends
// densely; the straight section keeps long UVs and continuous shading.
function riser(
  m: Finish,
  x: number,
  y: number,
  r: number,
  side: number,
  from: number,
  to: number,
  top: number,
  clamps: number[],
) {
  const turn = Math.sign(side - x),
    b = Math.min(0.226, Math.abs(side - x) * 0.57)
  rod(m, [x, y, -from - b], [x, y, -to + b], r, r, 12, false)
  for (const s of sides) {
    const d = s < 0 ? from : to
    const path: XYZ[] = [[x, y, -d + s * b]]
    for (let j = 1; j <= 4; j++) {
      const a = (j * pi) / 8
      path.push([x + turn * b * (1 - Math.cos(a)), y, -d + s * b * (1 - Math.sin(a))])
    }
    path.push([side, y, -d])
    wire(m, path, r, 11, 12)
    const u = x + turn * (b + 0.059)
    rod(iron, [u - 0.038, y, -d], [u + 0.038, y, -d], r * 1.19, r * 1.19, 12)
    rod(copper, [u - 0.009, y, -d], [u + 0.009, y, -d], r * 1.216, r * 1.216, 12, false)
  }
  for (const d of clamps) hanger(x, y, d, r, top, m)
}

// Hand-routed cable harnesses. The conductor lengths vary independently,
// so some sag underneath the rest or twist past a binding at the wall.
function span(left: number, right: number, d: number, skew: number, height: number, sag: number, n: number) {
  const w = right - left
  for (let j = 0; j < n; j++) {
    const depth = 0.026 * (j - (n - 1) / 2)
    const low = sag * (0.69 + 0.31 * Math.sin(j * 1.73 + d))
    const line: XYZ[] = []
    for (let k = 0; k <= 6; k++) {
      const t = k / 6,
        slack = 4 * t * (1 - t)
      line.push([
        left + t * w,
        height - low * slack + 0.013 * Math.cos(j * 3.1 + t * 6.2) + 0.065 * (t - 0.5),
        -d - t * skew + depth + 0.053 * slack * Math.sin(j * 2.51 + d + t * 5.44),
      ])
    }
    wire(grips[(j + Math.round(d)) % grips.length], line, j === 0 ? 0.015 : j === 3 ? 0.011 : 0.0065, 13, 5)
  }
  for (const s of sides) {
    const x = s > 0 ? right : left,
      z = -d - (s > 0 ? skew : 0),
      h = height + 0.0325 * s
    box(iron, [x - s * 0.026, h, z], 0.078, 0.095, n * 0.026 + 0.054)
    box(steel, [x - s * 0.069, h, z], 0.018, 0.072, n * 0.026 + 0.034)
    for (let j = 0; j < n; j++) {
      const zz = z + 0.026 * (j - (n - 1) / 2)
      rod(grips[j % grips.length], [x, h, zz], [x - s * 0.116, h, zz], 0.011, 0.011, 6, false)
    }
  }
}

// Strapped telephone drops folded back into a tied loop. The hanger and
// upper tail share a wall plate instead of terminating in mid-air.
function slackLoop(x: number, y: number, d: number, side: number, r: number) {
  at([x, y, -d], [0, side * 0.45, side * 0.073], () => {
    box(steel, [0, 0.055, 0], 0.054, 0.126, 0.044)
    for (let k = 0; k < 4; k++) {
      const path: XYZ[] = []
      for (let j = 0; j <= 12; j++) {
        const a = (j * pi) / 6
        path.push([
          r * (1 + k * 0.062) * Math.sin(a),
          r * (Math.cos(a) - 1) * (1.08 + k * 0.064),
          0.015 * (k - 1.5) + 0.008 * Math.sin(2 * a + k),
        ])
      }
      wire(grips[k], path, 0.009, 21, 5)
    }
    box(rubber[1], [0, -0.004, 0], 0.039, 0.045, 0.079)
  })
}

// Cloth-covered service lines loop under the pipe hangers. The ties stay
// at the same points but each conductor has a slightly different length.
function feeder(x: number, y: number, ds: number[], depth: number) {
  for (let j = 0; j < 5; j++) {
    const line: XYZ[] = []
    for (let i = 0; i < ds.length; i++) {
      const d = ds[i]
      const xx = x + (j - 2) * 0.017
      line.push([xx, y + (j % 2) * 0.007, -d])
      if (i + 1 < ds.length) {
        const bend = 0.05 * Math.sin(d * 1.45 + j * 0.48)
        const drop = depth * (0.61 + 0.37 * Math.cos(j * 2.31 + d))
        line.push([xx + bend, y - drop, -(d + ds[i + 1]) / 2])
      }
    }
    wire(grips[(j + 2) % grips.length], line, j === 0 ? 0.015 : 0.009, ds.length * 6, 6)
  }
  for (const d of ds) box(iron, [x, y, -d], 0.113, 0.043, 0.023)
}
export function overheadServices() {
  area(1, () => {
    riser(cast, -0.379, 2.555, 0.061, -1.24, 1.611, 6.12, 4.224, [1.925, 3.78, 5.738])
    riser(grey, -0.254, 2.646, 0.032, -1.24, 1.82, 5.843, 4.224, [2.266, 3.926])
    feeder(-0.379, 2.464, [1.925, 3.78, 5.738], 0.216)
    span(-1.23, 1.23, 2.38, -0.46, 2.877, 0.49, 5)
    span(-1.23, 1.23, 0.455, 0.261, 2.588, 0.364, 5)
    span(-0.379, 1.23, 2.891, 0.845, 2.589, 0.366, 6)
    span(-0.379, 1.23, 4.031, 0.31, 2.586, 0.361, 4)
    span(-1.23, 1.23, 6.747, 0.277, 2.809, 0.432, 6)
    span(-1.23, 1.23, 8.157, -0.426, 2.815, 0.493, 4)
    slackLoop(-0.379, 2.478, 3.781, -1, 0.106)
  })
  area(2, () => {
    riser(lead, 0.38, 2.739, 0.073, 1.23, 7.301, 9.988, 4.224, [7.532, 8.887, 9.472])
    riser(steel, 0.377, 2.69, 0.059, 1.15, 10.199, 12.748, 4.224, [10.616, 11.398, 12.398])
    span(-1.23, 1.23, 8.791, 0.383, 2.843, 0.49, 6)
    span(-0.932, 1.146, 10.128, 0.244, 2.89, 0.379, 5)
    feeder(0.377, 2.607, [10.616, 11.398, 12.398], 0.238)
    span(-0.932, 1.146, 11.206, 0.175, 2.86, 0.364, 4)
    span(-0.932, 1.146, 12.861, -0.222, 2.968, 0.257, 5)
    slackLoop(0.377, 2.621, 11.394, 1, 0.131)
  })
  area(5, () => {
    // Feed the cold store through the less crowded lane, leaving a clear
    // sightline to the painted lintel, price cards and the two red shades.
    riser(enamel, -2.123, 2.532, 0.079, -3.477, 13.396, 19.98, 3.29, [13.895, 15.331, 17.05, 19.47])
    riser(copper, -1.873, 2.646, 0.039, -3.477, 14.958, 19.511, 3.29, [15.452, 17.435, 19.178])
    feeder(-1.873, 2.586, [15.452, 17.435, 19.178], 0.295)
    span(-3.467, -1.249, 15.313, 0.47, 2.653, 0.348, 5)
    span(-3.467, -1.249, 17.693, 0.611, 2.78, 0.546, 7)
    span(-3.467, -1.249, 18.33, 0.452, 2.586, 0.384, 4)
    span(-3.467, -1.249, 19.755, -0.425, 2.679, 0.472, 5)
    slackLoop(-2.123, 2.439, 17.05, -1, 0.114)
    span(-3.467, 2.976, 20.214, 0.222, 2.833, 0.579, 7)
    span(-3.467, 2.976, 21.564, 0.132, 2.937, 0.338, 6)
  })
  area(3, () => {
    riser(drain, -0.269, 2.719, 0.068, -0.933, 22.377, 25.551, 4.224, [22.779, 23.538, 25.113])
    span(-0.933, 1.139, 22.894, 0.26, 2.807, 0.506, 7)
    span(-0.933, 1.139, 23.874, -0.258, 2.799, 0.612, 6)
    span(-0.933, 1.139, 24.414, -0.332, 2.675, 0.368, 5)
    span(-0.933, 1.139, 25.486, 0.119, 2.692, 0.495, 5)
  })
  area(6, () =>
    at([0, storey, 0], 0, () => {
      // Short supply runs above the tenement units. Route under the beams
      // and between the enamel signs and the awnings, in slab coordinates.
      riser(enamel, 0.424, 2.274, 0.047, 1.104, 35.937, 39.589, 2.784, [36.413, 37.571, 38.451, 39.291])
      riser(grey, -0.407, 2.29, 0.057, -1.104, 41.65, 43.153, 2.782, [42.012, 42.785])
      riser(cast, 0.43, 2.258, 0.049, 1.104, 44.59, 47.258, 2.78, [44.975, 46.484])
      riser(copper, -0.36, 2.534, 0.033, -1.104, 36.06, 38.818, 2.78, [36.432, 37.58, 38.445])
      feeder(0.424, 2.202, [36.413, 37.571, 38.451, 39.291], 0.135)
      span(-1.096, 1.096, 34.733, 0.481, 2.549, 0.365, 5)
      span(-1.096, 1.096, 36.357, -0.095, 2.701, 0.411, 5)
      span(-1.096, 1.096, 37.379, 0.318, 2.697, 0.353, 5)
      span(-1.096, 1.096, 38.47, -0.389, 2.695, 0.542, 4)
      span(-1.096, 1.096, 39.761, 0.228, 2.564, 0.384, 6)
      span(-1.096, 1.096, 41.131, -0.377, 2.697, 0.414, 4)
      span(-1.096, 1.096, 42.637, -0.487, 2.697, 0.393, 6)
      span(-1.096, 1.096, 45.62, -0.633, 2.697, 0.419, 6)
      span(-1.096, 1.096, 46.382, 0.123, 2.53, 0.353, 5)
      slackLoop(-0.407, 2.226, 42.786, -1, 0.067)
    }),
  )
}
