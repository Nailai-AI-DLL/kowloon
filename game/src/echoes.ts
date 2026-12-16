import type { Noise } from './residents'
export type Echo = { id: Noise; at: number }
// In-memory cue sheet. One press of E on 207 sounds two taps and a delayed return.
export class Echoes {
  events: Echo[] = []
  knocks: number[] = []
  start = 0
  capture(id: Noise, t: number) {
    if (this.events.length < 64) this.events.push({ id, at: t })
  }
  knock(t: number) {
    if (!this.knocks.length) this.start = t
    this.knocks.push(t - this.start, t - this.start + 0.197, t - this.start + 1.28)
    this.knocks.sort((a, b) => a - b)
  }
  get rhythm() {
    return this.knocks.length ? this.knocks : [0, 0.197, 1.28]
  }
  get cassette() {
    const clips = this.events.length
      ? this.events
      : [
          { id: 'bell' as const, at: 0 },
          { id: 'canKick' as const, at: 2.3 },
        ]
    let time = 0
    return clips.map((v, i) => ({ id: v.id, at: (time += i ? Math.min(2.75, v.at - clips[i - 1].at) : 0.3) }))
  }
}
export class Listeners {
  level = 0
  last = 0
  peak = 0
  source = 0
  add(z: number, loud: number, t: number) {
    this.source = z
    this.last = t
    this.level = Math.min(3.4, this.level + loud)
    this.peak = Math.max(this.level, this.peak)
  }
  tick(t: number, dt: number) {
    if (t - this.last > 1.85) this.level = Math.max(0, this.level - dt * 0.57)
  }
  reaction(z: number, i: number, t: number) {
    if (this.peak >= 3 && i === 6 && t - this.last > 1) return 1
    const dist = Math.abs(this.source - z)
    if (t - this.last < dist * 0.072) return 0
    if (this.level >= 3) return 1
    return Math.min(1, Math.max(0, this.level - 0.18 * dist - 0.3) * 0.76)
  }
}
