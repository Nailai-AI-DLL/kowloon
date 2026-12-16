import * as T from 'three'
import { nightSet } from './night-set'
import { nightTakes, nightUI } from './night-text'
import { takes } from './takes'
import { Listeners, Echoes } from './echoes'
import { pickLanguage } from './i18n'
import { breakers, strideTime } from './hall-lights'
import type { Walker, Settings } from './walk'
import type { AlleyRenderer } from './renderer'
import type { Barber } from './barber'
import type { Soundscape } from './audio'
import type { Noise } from './residents'
import type { V } from './props'
type Stage =
  | 'return'
  | 'corridor'
  | 'clinic'
  | 'exam'
  | 'follow'
  | 'beds'
  | 'room'
  | 'tape'
  | 'hall'
  | 'peek'
  | 'boy'
  | 'end'
type UI = keyof typeof nightUI
type Line = keyof typeof nightTakes | 'mimic'
const { sin, cos, PI, abs, min, max } = Math,
  { smoothstep: e, damp } = T.MathUtils
const $ = (s: string) => document.getElementById(s)!
export class Night {
  set: ReturnType<typeof nightSet>
  stage: Stage = 'return'
  memory = new Echoes()
  listeners = new Listeners()
  private hall: T.Group
  private adult
  private tall
  private power = new Map<T.Light, number>()
  private poleLight = new T.PointLight(0xfe2322, 3, 5)
  private page = document.createElement('canvas')
  t = 0
  clock = 0
  fade = 0
  stride = 0
  height = 1.56
  small = 0
  lock = 0
  prompt?: UI
  hint?: UI
  reading?: UI
  line?: Line
  until = 0
  tilt = 0
  lampOn = true
  drag = 0
  lastClick = 0
  noiseAt = 0
  freeze = 0
  first = true
  alarmed = false
  seen = new Set<UI>()
  constructor(
    private view: AlleyRenderer,
    private w: Walker,
    private audio: Soundscape,
    private prefs: Settings,
    private shop: Barber,
  ) {
    const a = (this.set = nightSet(view.library))
    this.hall = new T.Group()
    view.scene.add(this.hall)
    this.hall.visible = false
    this.adult = a.actor(0, this.hall)
    this.tall = a.actor(0, this.hall)
    this.tall.root.scale.set(0.71, 1.34, 0.77)
    this.page.width = 600
    this.page.height = 690
    this.page.hidden = true
    this.page.style.cssText =
      'position:absolute;left:50%;top:36%;transform:translate(-50%,-50%) rotate(-2deg);width:min(77vw,49vh);box-shadow:0 12px 80px #000;pointer-events:none'
    $('hud').prepend(this.page)
    shop.set.scene.traverse(o => {
      if (o instanceof T.Light) this.power.set(o, o.intensity)
    })
    shop.set.scene.add(a.rear, this.poleLight)
    a.rear.visible = false
    this.poleLight.visible = false
  }
  reset() {
    this.set.rear.visible = false
    $('hud').classList.remove('nightPage', 'lens')
    this.page.hidden = true
    this.hall.visible = this.poleLight.visible = false
    for (const [o, v] of this.power) o.intensity = v
    this.shop.set.reflect(true)
    $('help').classList.remove('reading')
  }
  go(stage: Stage) {
    this.stage = stage
    this.t = 0
    this.prompt = undefined
  }
  start(where: string, memory: Echoes) {
    this.reset()
    this.memory = memory
    this.listeners = new Listeners()
    this.clock =
      this.t =
      this.until =
      this.stride =
      this.small =
      this.lock =
      this.noiseAt =
      this.freeze =
      this.tilt =
      this.drag =
      this.lastClick =
        0
    this.reading = this.line = undefined
    this.first = this.lampOn = true
    this.alarmed = false
    this.seen.clear()
    const {
      w,
      set: a,
      shop: { set: b },
    } = this
    w.stop()
    w.duck = w.torch = false
    w.pitch = -0.084
    w.yaw = 0
    $('duckTouch').setAttribute('aria-pressed', 'false')
    this.audio.enterNight()
    $('speaker').textContent = ''
    for (const o of a.loose) o.at = Infinity
    for (const o of a.sleepers) o.wake = 0
    a.lightArm.rotation.y = 0
    this.go('return')
    w.eye.position.set(-0.49, 1.56, -15.3)
    w.yaw = PI
    for (const o of [b.kid, b.self, b.barber, b.visitor, b.gran, b.mother]) o.root.visible = false
    b.reflect(false)
    b.curtain.position.x = 2.58
    b.chair.rotation.y = PI
    b.cape.visible = b.book.visible = b.shears.visible = false
    b.booster.visible = true
    b.booster.position.set(0, 0.612, -17.73)
    b.nail.position.set(0.72, 0.024, -12.78)
    b.mirrors[0].visible = false
    b.mirrors[1].visible = true
    this.poleLight.position.set(-1.31, 1.6, -12.75)
    const starts: Record<string, [Stage, number, number]> = {
      clinic: ['clinic', 0, -8.17],
      beds: ['beds', 0.68, -17.69],
      ming: ['room', 0, -30.12],
      peephole: ['hall', 0, -36.97],
    }
    if (starts[where]) {
      const [s, x, z] = starts[where]
      this.go(s)
      this.small = 60
      this.height = 1.12
      w.yaw = 0
      w.eye.position.set(x, 1.12, z)
    }
  }
  say(id: Line, p: V) {
    this.line = id
    this.until = this.clock + takes[id].duration + 0.16
    this.audio.neighbour(id, p, true)
  }
  private paper(which: UI) {
    this.reading = which
    this.page.hidden = false
    const c = this.page.getContext('2d')!
    c.fillStyle = '#ddc79a'
    c.fillRect(0, 0, 600, 690)
    for (let i = 0; i < 27000; i++) {
      c.fillStyle = i % 2 ? '#621e1110' : '#fff9c813'
      c.fillRect(Math.random() * 600, Math.random() * 690, 2, 2)
    }
    c.strokeStyle = '#95492370'
    for (let y = 96; y <= 644; y += 42) for (let x = 46; x < 531; x += 42) c.strokeRect(x, y, 42, 42)
    c.fillStyle = '#593e32'
    c.font = '34px "Kaiti TC",serif'
    c.fillText('龍津樓　　中文作文　　阿明', 57, 66)
    const str =
      which === 'first'
        ? '我的家\n我同阿媽、婆婆住喺龍津樓。\n有個哥哥成日企喺門口，\n話佢都住喺度。\n阿媽話唔好開門。\n婆婆話佢以前都係細路仔。\n我唔鍾意佢，\n因為佢成日學我。'
        : '今日佢學識咗我把聲。'
    let i = 0,
      j = 0
    for (const ch of str) {
      if (ch === '\n' || i === 12) {
        i = 0
        j++
        if (ch === '\n') continue
      }
      c.fillText(ch, 49 + i++ * 42, 130 + j * 42)
    }
  }
  act() {
    if (this.clock < this.lock || !this.prompt) return
    this.lock = this.clock + 0.33
    const q = this.prompt,
      { audio: b } = this
    if (q === 'pass') {
      this.go('corridor')
      this.w.eye.position.set(0, 1.56, 2.32)
      this.w.yaw = 0
      this.w.pitch = -0.126
      b.domestic('rustle', [0, 1, 2])
    }
    if (q === 'curtain') {
      this.go('exam')
      b.domestic('skirt', [0, 1.6, -12])
    }
    if (q === 'lamp' || q === 'switch') {
      if (q === 'lamp') this.tilt += 1.62
      else this.lampOn = !this.lampOn
      b.domestic('click', [-0.39, 1.91, -14.61])
      this.seen.add(q)
      if (this.stage === 'exam') this.go('follow')
    }
    if (q === 'beads') {
      this.go('beds')
      this.listeners.add(-17, 0.56, this.clock)
      b.domestic('rattle', [1, 1, -16.92])
    }
    if (q === 'essay') {
      this.paper('first')
      b.domestic('rustle', [-1, 0.84, -32])
    }
    if (q === 'marks') {
      this.seen.add('marks')
      this.reading = 'heights'
    }
    if (q === 'page') {
      this.paper('last')
      b.domestic('rustle', [-1, 0.84, -32])
    }
    if (q === 'close') {
      if (this.reading === 'last') this.seen.add('essay')
      this.reading = undefined
      this.page.hidden = true
    }
    if (q === 'tape') {
      this.seen.add('tape')
      this.go('tape')
      b.domestic('recPlay', [-1.4, 0.88, -31.15])
    }
    if (q === 'look') {
      this.go('peek')
      this.w.stop()
      this.w.torch = false
    }
  }
  private move(dt: number) {
    const { w, stage: s } = this,
      p = w.eye.position,
      down = (key: string) => Number(w.held.has(key))
    if (this.reading || s === 'peek' || s === 'boy' || s === 'end') return
    w.yaw += (down('ArrowLeft') - down('ArrowRight')) * 1.98 * dt
    const crouch = w.duck || !!(down('ControlLeft') + down('ControlRight') + down('KeyC')),
      fast = !crouch && !!(down('ShiftLeft') + down('ShiftRight'))
    const f = down('KeyW') - down('KeyS') + down('ArrowUp') - down('ArrowDown') + w.movingY,
      d = down('KeyD') - down('KeyA') + w.movingX
    const speed =
      ((crouch ? 0.64 : fast ? 2.41 : 1.43) * dt * (this.height / 1.56)) / max(1, Math.hypot(f, d))
    const dx = (d * cos(w.yaw) - f * sin(w.yaw)) * speed,
      dz = (-d * sin(w.yaw) - f * cos(w.yaw)) * speed
    const ok = (x: number, z: number) => {
      if (s === 'return') return abs(x) < 1.26 && z > -19 && z < -12.47 && Math.hypot(x, z + 17.73) > 0.778
      if (z > 2.61 || z < -37.74) return false
      if (z > -7.37) return abs(x) < 0.468
      if (z > -11.69) return abs(x) < 1.14
      if (s === 'corridor' || s === 'clinic' || (s === 'exam' && this.t < 1.24)) return false
      if (z > -16.61)
        return (
          x > -1.43 &&
          x < 1.51 &&
          !(x < 0.464 && z < -13.17 && z > -15.91) &&
          Math.hypot(x - 1.61, z + 15.15) > 0.34
        )
      if (s === 'exam' || s === 'follow') return false
      if (z > -17.49) return abs(x - 1.02) < 0.398
      if (z > -18.52) return x > -0.81 && x < 1.36
      if (z > -28.52) return abs(x) < 0.81 && !(z < -19.76 && z > -21.37 && x < -0.28)
      if (s === 'beds' && this.listeners.level > 1.21) return false
      if (z > -29.36) return abs(x) < 0.4
      if (z > -33.36) return x > -0.84 && x < (z < -32.99 ? 1.24 : 0.763)
      if (s === 'room' || s === 'tape') return false
      if (z > -34.44) return x > 0.59 && x < 1.47
      return abs(x) < 1.21
    }
    const old = p.clone()
    if (ok(p.x + dx, p.z)) p.x += dx
    if (ok(p.x, p.z + dz)) p.z += dz
    const dist = old.distanceTo(p),
      last = this.stride
    this.stride += dist
    if (s === 'corridor' || s === 'clinic')
      this.small = min(60, max(this.small + dt, 26 * e(-p.z, 0, 7.3)) + (s === 'clinic' ? dt * 2 : 0))
    if (s === 'exam' || s === 'follow') this.small = min(60, this.small + dt * 4)
    this.height = 1.56 - 0.44 * e(this.small, 0, 60)
    const length = this.height * 0.389
    p.y = damp(
      p.y,
      this.height * (crouch ? 0.7 : 1) + (this.prefs.sway ? 0.012 * sin(this.stride * 12) : 0),
      13,
      dt,
    )
    if (Math.floor(last / length) !== Math.floor(this.stride / length)) {
      this.audio.domestic(this.height > 1.32 ? 'step' : 'wetStep', [p.x, 0.036, p.z], crouch ? 0.05 : 0.54)
      if (s === 'beds' && p.z < -17.62)
        this.listeners.add(p.z, crouch ? 0.018 : fast ? 0.847 : 0.219, this.clock)
    }
  }
  tick(dt: number) {
    const { set: a, w, stage: s, audio: b, view } = this
    const p = w.eye.position,
      t = (this.t += dt),
      time = (this.clock += dt)
    const hit = (n: number) => t >= n && t - dt < n
    const fx = (at: number, id: Noise, pt: V) => {
      if (hit(at)) b.domestic(id, pt)
    }
    const say = (at: number, id: Line, pt: V) => {
      if (hit(at)) this.say(id, pt)
    }
    this.prompt = this.hint = undefined
    this.fade = 0
    this.move(dt)
    const { x, z } = p
    let bars = 0,
      fov = w.eye.aspect < 0.85 ? 83 : this.prefs.fov,
      drill = 0
    const trigger = (q: UI) => {
      this.prompt = q
    }
    const shop = this.shop.set
    a.rear.visible = this.poleLight.visible = s === 'return'
    if (s === 'return') {
      this.fade = 1 - e(t, 0.24, 2.29)
      for (const [l, power] of this.power) l.intensity = power * 0.048
      this.poleLight.color.setHex([0xff2608, 0x1a53ff, 0xffedcf][Math.floor(t * 0.8) % 3])
      this.poleLight.intensity = 2.1 + 1.89 * cos(t * 5.0265)
      shop.pole.rotation.y = t * 1.77
      shop.fan.rotation.z = t * 7
      shop.torch.position.copy(p)
      shop.torch.intensity = w.torch ? 3 : 0
      shop.torch.target.position.set(x - sin(w.yaw), p.y + sin(w.pitch), z - cos(w.yaw))
      if (z > -14.3 && x < 0.21) trigger('pass')
      else if (t > 2.5) this.hint = 'follow'
    } else if (s === 'corridor') {
      this.fade = 1 - e(t, 0, 0.82)
      if (z < -7.27) this.go('clinic')
    }
    if (s === 'clinic' || s === 'corridor') {
      if (this.small > 46 && this.first) {
        this.first = false
        this.say('rightSize', [x, 1.57, z + 1])
      }
      if (s === 'clinic') {
        drill = t % 7 < 3 ? 0.8 : 0
        if (this.first && t > 1.67) {
          this.first = false
          this.say('rightSize', [x, 1.571, z + 1.06])
        }
        say(6.06, 'openWide', [-1.1, 1.42, -15])
        say(8.26, 'dentStill', [-1.1, 1.42, -15])
        if (z < -10.03 && t > 10.28) trigger('curtain')
      }
    }
    const reveal = s === 'exam' ? e(t, 0, 1.31) : Number(!['return', 'corridor', 'clinic'].includes(s))
    a.cuts.forEach((o, i) => {
      o.root.visible = reveal < 0.063
      o.pose(i ? 'sit' : 'stand', time * 0.4, true, { look: { yaw: 0, pitch: -0.27 } }, i ? 0 : 0.6)
    })
    a.curtain.scale.x = 1 - reveal * 0.91
    a.patient.root.visible = reveal < 0.063
    a.patient.pose('sit', time, true)
    const turn = s === 'exam' ? e(t, 2, 3.37) - e(t, 6.85, 7.57) : 0
    a.doc.root.rotation.x = -0.25 + 0.23 * turn
    a.doc.pose('stand', time * 0.38, false, {
      look: { yaw: -1.47 * turn, pitch: -0.44 + 0.16 * turn },
      grip: new T.Vector3(0.11, 1.28 + 0.05 * sin(time * 7), -0.55),
    })
    a.shadow.pose(
      'stand',
      time * 0.38,
      false,
      { look: { yaw: reveal ? -1.39 : 0, pitch: -0.3 } },
      reveal * 0.36,
    )
    a.shadow.root.visible = reveal > 0
    if (s === 'exam') {
      drill = t < 2 || t > 7.27 ? 0.92 : 0
      fx(1.19, 'china', [0.88, 0.983, -15.15])
      say(3.51, 'backAgain', [-1.14, 1.59, -15.3])
      say(5.46, 'lastOne', [-1.14, 1.58, -15.3])
      if (t > 7.48) {
        if (z < -12.77) trigger('lamp')
        else this.hint = 'lampHint'
      }
    }
    if (s === 'follow') {
      if (z < -15.5 && x > 0.17) trigger('beads')
      else if (z < -13.02 && z > -15.44)
        trigger(this.seen.has('switch') && sin(w.yaw) < 0.46 ? 'lamp' : 'switch')
      else this.hint = 'exit'
    }
    a.lightArm.rotation.y = damp(a.lightArm.rotation.y, this.tilt, 3, dt)
    a.lightArm.updateMatrixWorld(true)
    const origin = a.head.getWorldPosition(new T.Vector3()),
      dir = new T.Vector3(x, 0, z).sub(origin)
    const facing = -sin(w.yaw) * dir.x - cos(w.yaw) * dir.z < 0
    if (s === 'follow' && !facing && t > 1.6) {
      if (!this.lampOn && t > 3) {
        this.lampOn = true
        b.domestic('click', origin.toArray())
      }
      const target = new T.Object3D()
      target.position.copy(origin)
      target.lookAt(x, 0.046, z)
      a.head.quaternion.slerp(
        a.lightArm.getWorldQuaternion(new T.Quaternion()).invert().multiply(target.quaternion),
        min(1, dt * 2.14),
      )
      if (time > this.lastClick && dir.length() > 2) {
        b.domestic('click', origin.toArray())
        this.lastClick = time + 1.71
      }
      if (t < 4) this.hint = 'back'
    } else if (s !== 'follow') a.head.rotation.x = 0.978
    a.beam.intensity = this.lampOn ? 7.6 : 0
    a.lens.color.setHex(this.lampOn ? 0xfffdd5 : 0x4a504c)
    const openBeads = s === 'beds' ? e(t, 0, 0.65) : Number(z < -17)
    a.beads.children.forEach(
      (o, i) =>
        (o.rotation.z =
          (i < 10 ? -0.38 : 0.38) * openBeads + 0.08 * openBeads * sin(t * 5 + i) * Math.exp(-t * 0.5)),
    )
    const l = this.listeners
    if (s === 'beds') {
      say(0.62, 'sleepSoft', [0.86, 0.39, -18.86])
      say(4.73, 'lull', [-0.73, 1.07, -20.76])
      l.tick(time, dt)
      for (const [i, o] of a.loose.entries()) {
        const automatic = i === 2 && z < -24.77
        if (o.at === Infinity && (automatic || Math.hypot(o.x - x, o.z - z) < (i === 1 ? 0.42 : 0.294))) {
          o.at = time
          b.domestic(o.id, [o.x, 0.07, o.z], 1.1)
          l.add(o.z, automatic ? 3.23 : i === 1 ? 1.14 : 2.03, time)
          if (automatic) {
            this.say('wasHim', [x + 0.217, p.y, z + 0.16])
            this.noiseAt = time + 3
          }
        }
        const age = time - o.at
        o.a.rotation.x = age < 0 ? 0 : -1.55 * e(age, 0, 0.27)
        o.a.position.z = o.z - (age < 0 ? 0 : i === 3 ? 0 : 0.363 * e(age, 0, 0.71))
      }
      if (l.level >= 3 && !this.alarmed) {
        this.alarmed = true
        b.domestic('breaker', [0, 2.28, -23.28])
      }
      if (l.level >= 1.08 && time > this.noiseAt && time > this.until) {
        this.say(l.level >= 3 ? 'whoOutside' : l.level > 1.84 ? 'whoAwake' : 'softlyNow', [
          1.44,
          1.32,
          l.source,
        ])
        this.noiseAt = time + 9
      }
      if (l.level > 1.21) this.hint = 'wait'
      else if (t < 9) this.hint = 'quiet'
      if (z < -29.21) this.go('room')
    }
    this.freeze = damp(this.freeze, l.level >= 3 ? 1 : 0, 4, dt)
    if (s !== 'beds') l.tick(time, dt)
    a.fan.rotation.y += dt * 3.27 * (1 - this.freeze)
    a.cradle.rotation.z = sin(time * 1.76) * 0.14 * (1 - this.freeze)
    a.woman.pose('sit', time * 0.15, true, { look: { yaw: this.freeze, pitch: -0.487 } }, 0.58)
    a.girl.root.visible = z > -20 && s === 'beds' && t < 5.5
    a.girl.pose('sit', time * 0.2, true, { duck: 1 }, 0.73)
    a.screenGlow.intensity = (1 - this.freeze) * 1.7
    a.phosphor.color.setScalar(0.24 * (1 - this.freeze))
    for (const [i, o] of a.sleepers.entries()) {
      o.frame.visible = abs(z - o.z) < 10
      if (!o.frame.visible) continue
      const reaction = l.reaction(o.z, i, time),
        before = o.wake
      o.wake = damp(o.wake, reaction, reaction > before ? 3.48 : 1.26, dt)
      if (before < 0.3 && o.wake >= 0.3 && time > this.drag) {
        b.domestic('creak', [o.s * 1.48, o.y, o.z])
        this.drag = time + 0.38
      }
      const u = o.wake
      o.body.root.position.set(0.082 * (1 - u), o.y + 0.25 - 0.47 * u, 0.09 + 0.326 * u)
      o.body.root.rotation.set(-0.08, PI * u, 1.56 * (1 - u) + 0.017 * sin(time * 2 + i) * (1 - u), 'YXZ')
      o.body.pose('sit', time * 0.12, true, {
        rise: 1 - u,
        look: { yaw: Math.atan2((z - o.z) * o.s, 1.5) * u, pitch: -0.18 * u },
      })
      o.blanket.scale.y = 0.152 - 0.054 * u
    }
    if (s === 'room' || (s === 'hall' && z > -33.36)) {
      if (x < -0.19 && z < -30.34 && z > -32.61) trigger(z > -31.54 ? 'tape' : 'essay')
      else if (z < -32.39 && x < 0.43) trigger('marks')
      else this.hint = 'desk'
      if (this.reading) trigger(this.reading === 'first' ? 'page' : 'close')
    }
    if (s === 'tape') {
      const recorder: V = [-1.39, 0.91, -31.15]
      say(0.82, 'tapeKnock', recorder)
      say(3.82, 'tapeIgnore', recorder)
      say(5.47, 'sameVoice', recorder)
      say(8.32, 'neverOpen', recorder)
      fx(13.44, 'china', recorder)
      fx(14, 'drop', recorder)
      fx(14.7, 'chain', recorder)
      const cues = this.memory.cassette
      for (const v of cues) fx(15 + v.at, v.id, recorder)
      const base = 16.26 + cues[cues.length - 1].at
      for (const k of this.memory.rhythm) if (hit(base + k)) b.replayTap(recorder)
      const done = base + this.memory.rhythm.at(-1)! + 1.29
      fx(done, 'recStop', recorder)
      if (t > done + 0.45) this.go('hall')
    }
    if (s === 'hall') {
      say(0.46, 'goLook', [0.18, 1.58, -35.49])
      fx(4.13, 'knuckle', [0, 1.42, -38.14])
      fx(4.61, 'knuckle', [0, 1.42, -38.14])
      if (t > 3.43 && z < -36.43) trigger('look')
      else if (t > 4.11 && !this.reading) this.hint = 'knocks'
    }
    a.handle.rotation.z = 0
    a.door.rotation.y = 0
    a.hand.visible = a.boy.root.visible = a.nail.visible = false
    this.hall.visible = s === 'peek'
    if (s === 'peek') {
      const rhythm = this.memory.rhythm,
        age = t - rhythm.at(-1)! - 2.73
      const pose = view.landing.pose
      pose.bridge.supper = false
      pose.bridge.fade = 0
      pose.arrival = age
      pose.restore = e(age, 9.22, 9.58)
      pose.gate = 1
      pose.door = 0
      pose.visitor = -2
      view.fly = -20
      view.cut = 0
      p.set(0, 3.438, -47.129)
      w.yaw = PI
      w.pitch = -0.194
      fov = 111
      this.fade = 1 - e(t, 0, 0.605) + e(age, 14.48, 14.91)
      pose.bridge.fade = this.fade
      const body = this.adult.root,
        creep = this.tall.root
      body.position.set(
        -0.23 + 0.23 * e(age, 11.08, 13),
        1.983 - 0.17 * e(age, 12.47, 14.43),
        -46.51 + 0.542 * e(age, -1.68, -0.52) - 1.008 * e(age, 12.47, 14.43),
      )
      body.rotation.y = PI * (e(age, -1.29, 0.56) - e(age, 10.36, 11.72))
      let tap = 0
      for (const k of rhythm) {
        const v = t - k - 0.87
        tap = max(tap, e(v, -0.19, 0) - e(v, 0.014, 0.177))
        if (hit(k + 0.87)) b.replayTap([0, 3.34, -46.94])
      }
      this.adult.pose('stand', t * 0.24, false, {
        look: { yaw: 0.12, pitch: -0.12 },
        grip: age < -1.24 ? new T.Vector3(0.346, 1.36, -0.28 - 0.237 * tap) : undefined,
      })
      for (const [j, d] of breakers) fx(rhythm.at(-1)! + 2.73 + j * strideTime, 'breaker', [0, 4.31, -d])
      for (let i = 0; i < 22; i++)
        fx(rhythm.at(-1)! + 2.73 + i * strideTime, 'wetStep', [0.27, 2.035, -34.27 - i * 0.521])
      creep.visible = age > 0.08 && age < 9.29
      creep.position.set(0.392, 1.985, -34.27 - 11.036 * e(age, 0, 6.82))
      creep.rotation.x = -0.42 * e(age, 5.91, 7)
      this.tall.pose(age < 6.57 ? 'walk' : 'stand', age * 0.71, false, { look: { yaw: 0.41, pitch: -0.52 } })
      say(rhythm.at(-1)! + 9.71, 'mimic', [0.152, 3.46, -46.72])
      fx(rhythm.at(-1)! + 11.97, 'breaker', [0, 4.26, -46.32])
      say(rhythm.at(-1)! + 17.61, 'outsideMe', [0, 3.48, -46.84])
      if (age > 18.84) {
        this.go('boy')
        p.set(0, 1.12, -36.84)
        w.yaw = 0
        w.pitch = 0
        this.hall.visible = false
      }
    }
    if (s === 'boy') {
      this.fade = 1 - e(t, 0, 0.491) + e(t, 14.54, 14.84)
      bars = e(t, 0.1, 0.69)
      const back = e(t, 1.21, 3.19) - e(t, 8.27, 10.36)
      w.yaw = -PI * back - 0.17 * e(t, 10.8, 13.8)
      p.x = 0.276 * e(t, 10.8, 13.8)
      w.pitch = 0.21 * (1 - back) - 0.096 * back - 0.19 * e(t, 10.8, 13.8)
      a.handle.rotation.z = 0.46 * e(t, 10.81, 11.22)
      a.boy.root.visible = a.nail.visible = true
      a.boy.root.position.set(0, 0, -34.81)
      a.boy.pose('stand', t * 0.21, false, { grip: new T.Vector3(0.206, 1.246, -0.396) })
      a.nail.position.set(0.147, 0.896, -35.132)
      say(3.57, 'nowKnow', [0, 1.114, -34.79])
      fx(10.81, 'lock', [0.927, 0.942, -38.13])
      fx(11.67, 'creak', [0, 1.124, -38.13])
      a.door.rotation.y = -0.99 * e(t, 11.67, 13.52)
      a.hand.visible = t > 12.96
      a.hand.position.set(0.29 - 0.178 * e(t, 13.58, 14.47), 1.155, -38.363 + 1.05 * e(t, 12.96, 14.41))
      say(15.31, 'chooseNow', [0.16, 1.127, -36.65])
      if (t > 17.84) this.go('end')
    }
    if (s === 'end') {
      this.fade = 1
      trigger('end')
    }
    w.eye.rotation.set(w.pitch, w.yaw, 0, 'YXZ')
    w.eye.fov = fov
    w.eye.updateProjectionMatrix()
    a.torch.position.copy(p)
    a.torch.target.position.copy(p).add(w.eye.getWorldDirection(new T.Vector3()))
    a.torch.intensity = w.torch ? 3.2 : 0
    a.lights.sort((q, r) => q.position.distanceToSquared(p) - r.position.distanceToSquared(p))
    a.lights.forEach((v, i) => (v.visible = i < 5))
    b.tick(w.eye, time, -20)
    b.nightSound(time, 1 - this.freeze, drill, s === 'tape', s === 'peek' || s === 'boy' || s === 'end')
    b.acoustics(1, s === 'tape' ? 2160 : this.line === 'outsideMe' ? 1210 : 7900, false, 0, 1)
    const caption =
      this.line && time < this.until && this.prefs.subtitles ? pickLanguage(takes[this.line].lines) : ''
    $('line').textContent = caption
    $('speech').classList.toggle('show', !!caption)
    $('prompt').querySelector('span')!.textContent = this.prompt ? pickLanguage(nightUI[this.prompt]) : ''
    $('prompt').classList.toggle('show', !!this.prompt)
    $('hud').classList.toggle('nightPage', !!this.reading)
    $('hud').classList.toggle('lens', s === 'peek')
    const tip = this.reading ?? this.hint
    $('help').classList.toggle('reading', !!this.reading)
    $('help').textContent = tip ? pickLanguage(nightUI[tip]) : ''
    $('help').classList.toggle('show', !!tip && !caption && (!this.prompt || !!this.reading))
    $('hud').classList.toggle('turn', bars > 0)
    $('hud').style.setProperty('--matte', String(bars))
  }
  draw() {
    if (this.stage === 'peek') this.view.peephole(this.clock, this.prefs.exp / 100)
    else
      this.view.drawShop(
        this.stage === 'return' ? this.shop.set.scene : this.set.scene,
        this.clock,
        this.prefs.exp / 100,
        this.fade,
      )
  }
}
