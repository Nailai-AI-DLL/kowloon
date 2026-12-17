import { MathUtils, Vector3, type PerspectiveCamera } from 'three'
import type { Soundscape } from './audio'
import type { Episode } from './episode'
import { rack, railZ, wing } from './plan'
const ease = MathUtils.smoothstep
export class StreetEvents {
  private bagStage = 0
  private bagAt = Infinity
  private kick = Infinity
  roll = 0
  private gaze = 0
  private faced = Infinity
  private spoken = false
  private pulled = false
  private drip = false
  private weighed = false
  private lightOff = Infinity
  private lastLit = true
  private revealed = Infinity
  private gone = false
  private arm = false
  private brush = false
  private next = 11
  private hush = Infinity
  private breathed = false
  private played = false
  private direction = new Vector3()
  private delta = new Vector3()
  private previous = new Vector3()
  private crossing = 0
  watch = 0
  hook = -100
  nudge = -100
  nearest = 0
  weight = 0
  rear = false
  owner = 0
  talking = false
  constructor(private random = Math.random) {}
  tick(t: number, dt: number, cam: PerspectiveCamera, e: Episode, sound: Soundscape, busy: boolean) {
    const p = cam.position,
      { x, z } = p
    const speed = Math.min(1, p.distanceTo(this.previous) / Math.max(0.001, dt))
    this.previous.copy(p)
    if (z < -31) {
      this.owner = 0
      this.talking = false
      sound.streetQuiet(0, 0)
      return
    }
    const dir = cam.getWorldDirection(this.direction)
    const aimed = (a: number, b: number, c: number) => this.delta.set(a, b, c).sub(p).normalize().dot(dir)
    // First lit barred window directly opposite the store. Never trigger in passing.
    if (this.faced === Infinity) {
      const focus = x > 0.025 && Math.abs(z + 3.023) < 0.78 && aimed(1.2, 1.46, -3.023) > 0.895
      this.gaze = focus ? this.gaze + dt : 0
      if (this.gaze >= 4) this.faced = t
    }
    if (!busy && speed > 0.12 && this.bagStage === 0 && Math.hypot(x - 0.84, z + 6.27) < 1.05) {
      sound.domestic('rustle', [0.84, 0.21, -6.27])
      this.bagStage = 1
      this.bagAt = t
    }
    if (this.bagStage === 1 && z < -7.58 && t - this.bagAt > 0.86) {
      this.bagStage = 2
      if (!busy && z > -9.1) sound.domestic('rustle', [x + 0.22, 0.23, z + 0.54])
    }
    if (this.kick === Infinity && speed > 0.1 && Math.hypot(x + 0.21, z + 8.63) < 0.32) {
      this.kick = t
      sound.domestic('canKick', [-0.21, 0.06, -8.63])
    }
    this.roll = 1 - Math.exp(-Math.max(0, t - this.kick) * 3.7)
    const wait = t - this.faced
    this.watch = Math.max(0, wait + 0.01)
    if (wait > 2.66 && !this.spoken) {
      this.spoken = true
      if (x > -0.23 && Math.abs(z + 3.023) < 1.4) {
        e.pauseBroadcast(t)
        sound.windowLine()
      }
    }
    this.talking = this.spoken && wait < 4.24 && wait > 2.66 && Math.abs(z + 3.023) < 1.4
    if (wait > 4.22 && !this.pulled) {
      this.pulled = true
      sound.domestic('rustle', [1.21, 1.51, -3.023])
    }
    if (!e.running && !this.drip) {
      this.drip = true
      this.hook = t + 1.68
      sound.behindDrop([x - dir.x * 0.84, 1.05, z - dir.z * 0.84])
    }
    const near = Math.abs(z - railZ) < 1.16 && x > -0.99 && x < 0.96
    if (near && speed > 0.25 && !this.brush) {
      this.brush = true
      this.nudge = t
      this.nearest = rack.reduce((k, r, j) => (Math.abs(x - r) < Math.abs(x - rack[k]) ? j : k), 0)
      sound.domestic('chain', [rack[this.nearest], 2, railZ])
    } else if (!near) this.brush = false
    if (!e.powered && this.lastLit) this.lightOff = t
    if (!e.powered && !e.running && t - this.lightOff > 1.05 && !this.weighed) {
      this.weighed = true
      sound.domestic('china', wing.scale)
    }
    this.weight += (Number(!e.powered && this.weighed) * 0.47 - this.weight) * (1 - Math.exp(-dt * 2.7))
    if (!e.powered && !e.running) this.arm = true
    if (this.arm && e.powered && !this.lastLit && e.autoRelit) {
      this.revealed = t
      this.rear = z < -19
    }
    this.lastLit = e.powered
    const ax = this.rear ? 1.85 : 0.76,
      az = this.rear ? -18.02 : -16.38
    const dist = Math.hypot(x - ax, z - az)
    if (t > this.revealed && (dist < (this.rear ? 1.37 : 2.46) || t - this.revealed > 14)) this.gone = true
    const visible = !this.gone && t > this.revealed && aimed(ax, 1.35, az) > 0.48
    this.owner += ((visible ? 1 : 0) - this.owner) * (1 - Math.exp(-dt * 6))
    if (this.owner < 0.005) this.owner = 0
    if (!this.played && z < -22.15 && z > -24 && !busy) {
      this.played = true
      if (this.random() < 0.27) this.hush = t
    }
    if (busy || z > -20 || z < -30.85) this.hush = Infinity
    const age = t - this.hush
    const back = 1 - ease(age, 7.6, 8.8)
    sound.streetQuiet(back * ease(age, 0, 1.7), back * ease(age, 1.3, 4.1))
    if (age > 5.86 && !this.breathed) {
      sound.domestic('sigh', [x - dir.x * 0.52 - dir.z * 0.39, p.y, z - dir.z * 0.52 + dir.x * 0.39])
      this.breathed = true
    }
    if (t >= this.next && !busy && (age < 0 || age > 9) && (z > -10 || z < -21)) {
      const side = this.random() < 0.5 ? -1 : 1
      const what = ['scrape', 'tiles', 'china', 'slosh', 'lock', 'rustle', 'rattle', 'bell'] as const
      const k = (this.crossing++ + Math.floor(this.random() * what.length)) % what.length
      sound.domestic(what[k], [side * 1.62, k === 0 ? 3.35 : 1.44, z - 1.5 - this.random() * 3.9])
      this.next = t + 13 + this.random() * 16
    }
  }
}
