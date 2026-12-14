// Compare resident selections against an archived snapshot using identical walks, time and seeds.
// Example: node --import tsx tools/compare-residents.mjs .cache/compare02b
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { Residents } from '../src/residents.ts'
import { landingPose } from '../src/landing-render.ts'
import { takes } from '../src/takes.ts'
function simulate(Version) {
  const counts = { visits: 500, events: 0, laugh: 0, mutter: 0, talk: 0, rage: 0 }
  const lines = new Set()
  for (let i = 1; i <= counts.visits; i++) {
    let state = i * 9973
    const random = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 2 ** 32
    const r = new Version(
      landingPose(),
      {
        neighbour(id, p, plot) {
          if (plot) return
          lines.add(id)
          counts.events++
          counts[takes[id].kind]++
        },
        hush() {},
        domestic() {},
        acoustics() {},
      },
      random,
    )
    // Two minutes outside, pausing near the store, side lane and lightwell, then returning.
    for (let n = 0; n < 1200; n++) {
      const t = n / 10
      const time = t > 60 ? 120 - t : t
      const d = 0.5 + time * 0.468
      const x = -2.25 * Math.max(0, Math.min(1, (d - 13.08) / 1.3, (21.99 - d) / 1.64))
      const tv = (d > 1.83 && d < 8.48) || (t >= 19 && t <= 22.84)
      r.tick(t, 0.1, x, 1.54, -d, 0, tv, true, 1)
    }
  }
  return {
    ...counts,
    distinct: lines.size,
    laughterPercent: ((100 * counts.laugh) / counts.events).toFixed(2),
  }
}
if (process.argv[2]) {
  const old = await import(pathToFileURL(resolve(process.argv[2], 'src/residents.ts')))
  console.log('Baseline', simulate(old.Residents))
}
console.log('Current', simulate(Residents))
