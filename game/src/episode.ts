import type { Message } from './i18n'
import type { MarketPose } from './market-render'
import type { Hotspot } from './walk'
import { wing } from './plan'

export const clips = {
  clock: { speaker: 'television', url: 'clock', duration: 3.92 },
  rain: { speaker: 'television', url: 'rain', duration: 4.24 },
  mist: { speaker: 'television', url: 'mist', duration: 2.96 },
  announcement: { speaker: 'speaker', url: 'notice', duration: 3.84 },
  request: { speaker: 'behind', url: 'request', duration: 3.46 },
  thanks: { speaker: 'behind', url: 'thanks', duration: 2.62 },
  lights: { speaker: 'stranger', url: 'lights', duration: 3.04 },
} as const satisfies Partial<Record<Message, { speaker: Message; url: string; duration: number }>>
export type Voice = keyof typeof clips
export type Effect = 'stop' | 'dry' | 'switch' | 'reignite' | 'scale' | 'strip' | 'tune'
type Audio = {
  say: (id: Voice) => void
  quiet: () => void
  effect: (id: Effect) => void
}
const weather: Voice[] = ['clock', 'rain', 'mist']
const blend = (a: number, b: number, x: number) => {
  const f = Math.max(0, Math.min(1, (x - a) / (b - a)))
  return f * f * (3 - 2 * f)
}
const elapsed = 1e5

// Narrative events advance with game time. They continue with the sound muted,
// and pause along with the WebGL frame, without relying on real-time timeouts.
export class Episode {
  private nextTV = 0
  private bulletin = 0
  private broadcast = false
  private arrived?: number
  private asked = false
  private thanked = false
  private lastRequest = false
  private closed = -elapsed
  private pressed = -elapsed
  private switched = -elapsed
  private lit = true
  private relit = false
  private parted = false
  private until = 0
  private voice?: Voice
  constructor(
    readonly pose: MarketPose,
    private audio: Audio,
  ) {
    Object.assign(this.pose, { power: 1, flow: 1, needle: 0, open: 0, pull: 0, glimpse: 0 })
  }
  get passageOpen() {
    return this.pose.open > 0.65
  }
  get running() {
    return this.closed < 0
  }
  get caption() {
    return this.voice
  }
  get powered() {
    return this.lit
  }
  private speak(id: Voice, time: number) {
    this.voice = id
    this.until = time + clips[id].duration
    this.audio.say(id)
  }
  private cancel() {
    this.audio.quiet()
    this.voice = undefined
    this.until = 0
  }
  retune(time: number) {
    if (this.voice && clips[this.voice].speaker === 'television') this.cancel()
    this.nextTV = time + 0.35
    this.bulletin = 0
  }
  prompt(
    id: Exclude<Hotspot['id'], 'farDoor' | 'redMarks' | import('./tailor').TailorItem>,
    z: number,
  ): Message | undefined {
    switch (id) {
      case 'tap':
        return this.running ? 'tap' : 'checkTap'
      case 'cord':
        return this.lit ? 'lightsOut' : 'lightsOn'
      case 'curtain':
        return this.parted ? (Math.abs(wing.curtain[2] - z) < 0.53 ? undefined : 'shut') : 'curtain'
      case 'unit':
      case 'flat':
      case 'landing':
        return 'knock'
      default:
        return id
    }
  }
  private pull(t: number, auto = false) {
    this.lit = !this.lit
    this.switched = t
    this.audio.effect(auto ? 'reignite' : 'switch')
  }
  act(id: Hotspot['id'], time: number): Message | undefined {
    switch (id) {
      case 'tap':
        if (!this.running) {
          this.audio.effect('dry')
          return 'dry'
        }
        this.closed = time
        this.asked = true
        this.audio.effect('stop')
        if (this.voice) this.cancel()
        break
      case 'scale':
        this.pressed = time
        this.audio.effect('scale')
        break
      case 'cord':
        this.pull(time)
        break
      case 'curtain':
        this.parted = !this.parted
        this.audio.effect('strip')
        break
      case 'radio':
        this.audio.effect('tune')
        this.broadcast = true
        this.speak('announcement', time)
        break
      case 'date':
        return 'dateText'
      case 'note':
        return 'noteText'
      case 'notice':
        return 'noticeText'
      case 'clinic':
        return 'clinicText'
    }
  }
  tick(time: number, dt: number, x: number, z: number, channel: number) {
    const depth = -z
    const after = time - this.closed
    if (this.voice && time >= this.until) this.voice = undefined
    const nearTV = depth > 1.83 && depth < 8.481
    const inStall = depth >= 12.4 && depth < 18.467 && x > -1.42
    if (this.voice && clips[this.voice].speaker === 'television' && (!nearTV || channel !== 1)) this.cancel()
    if (channel === 1 && nearTV && !this.voice && time >= this.nextTV) {
      this.speak(weather[this.bulletin], time)
      this.bulletin = (this.bulletin + 1) % weather.length
      this.nextTV = this.until + (this.bulletin === 0 ? 6.44 : 0.366)
    }
    if (!this.broadcast && depth > 9.287 && depth < 15.2 && this.running) {
      this.speak('announcement', time)
      this.broadcast = true
    }
    if (inStall) this.arrived ??= time
    if (!this.asked && inStall && !this.voice && this.arrived !== undefined && time - this.arrived > 5.663) {
      this.asked = true
      this.speak('request', time)
    }
    if (!this.running && !this.thanked && after >= 1.31) {
      this.thanked = true
      this.speak('thanks', time)
    }
    if (!this.running && this.thanked && !this.lastRequest && after > 4.872 && !this.voice) {
      this.lastRequest = true
      if (this.lit && depth > 10 && depth < 20.45) this.speak('lights', time)
    }
    // The switch belongs to the player again after the one involuntary click.
    const away = depth > 19.984 || depth < 10.71 || (x < -1.47 && depth > 16.794)
    if (away && !this.lit && !this.relit && time - this.switched > 2.172) {
      this.relit = true
      this.pull(time, true)
    }
    const age = time - this.switched
    const bounce = time - this.pressed
    this.pose.power = this.lit ? blend(0.062, 0.235, age) : 1 - blend(0.049, 0.113, age)
    this.pose.pull = blend(0, 0.09, age) * (1 - blend(0.09, 0.362, age))
    this.pose.flow = this.running ? 1 : 1 - blend(0.07, 0.415, after)
    this.pose.open += ((this.parted ? 1 : 0) - this.pose.open) * (1 - Math.exp(-8.731 * dt))
    this.pose.needle =
      0.822 * blend(0, 0.162, bounce) * (1 - blend(0.196, 0.644, bounce)) +
      (bounce > 0.53 ? 0.068 * Math.exp(-4.4 * (bounce - 0.53)) * Math.sin(23 * (bounce - 0.53)) : 0)
    this.pose.glimpse =
      this.running || this.parted ? 0 : blend(0.12, 0.883, after) * (1 - blend(2.537, 3.931, after))
  }
}
