import * as T from 'three'
import { barberSet } from './barber-set'
import { barberTakes, shopUI } from './barber-text'
import type { Walker, Settings } from './walk'
import type { AlleyRenderer } from './renderer'
import type { Soundscape } from './audio'
import { pickLanguage } from './i18n'
import type { V } from './props'
const { sin, cos, PI } = Math,
  { smoothstep: e, clamp, lerp } = T.MathUtils
type Stage =
  | 'wake'
  | 'wash'
  | 'prints'
  | 'wait'
  | 'echo'
  | 'mirror'
  | 'point'
  | 'gone'
  | 'open'
  | 'shop'
  | 'sit'
  | 'cut'
  | 'album'
  | 'read'
  | 'rise'
  | 'turn'
  | 'end'
type UI = keyof typeof shopUI
type Line = keyof typeof barberTakes
const $ = (id: string) => document.getElementById(id)!
const angle = (a: number) => Math.atan2(sin(a), cos(a))
const chairZ = -17.73
export class Barber {
  set: ReturnType<typeof barberSet>
  stage: Stage = 'wake'
  t = 0
  clock = 0
  stride = 0
  rest = 0
  fade = 1
  page = 0
  knock = false
  turned = false
  lost = false
  from = new T.Vector3()
  yaw = 0
  pitch = 0
  wait = 0
  line?: Line
  until = 0
  prompt?: UI
  hint?: UI
  history: { at: number; x: number; z: number; yaw: number; pitch: number; height: number }[] = []
  photo = document.createElement('canvas')
  constructor(
    private view: AlleyRenderer,
    private w: Walker,
    private sound: Soundscape,
    private prefs: Settings,
    small: boolean,
  ) {
    this.set = barberSet(view.library, small)
    this.photo.width = 720
    this.photo.height = 600
    this.photo.style.cssText =
      'position:absolute;left:50%;top:44%;transform:translate(-50%,-50%) rotate(-2deg);width:min(81vw,72vh,730px);height:auto;box-shadow:0 0 0 12px #36251b,0 0 0 15px #66503a,0 18px 95px 40px #000c;z-index:1;pointer-events:none'
    this.photo.hidden = true
    $('hud').prepend(this.photo)
  }
  go(stage: Stage) {
    this.stage = stage
    this.t = 0
    this.prompt = undefined
    this.from.copy(this.w.eye.position)
    this.yaw = this.w.yaw
    this.pitch = this.w.pitch
  }
  start(where: string) {
    const { w, set: a } = this
    this.sound.shop()
    w.stop()
    w.duck = w.torch = false
    w.bridge.done = false
    this.clock = this.rest = this.stride = this.wait = this.page = this.until = 0
    this.history = []
    this.line = undefined
    this.knock = this.turned = this.lost = false
    w.eye.position.set(0, 1.56, 2.17)
    w.yaw = 0
    w.pitch = -0.07
    this.go('wake')
    if (where === 'mirror') {
      w.eye.position.set(-0.54, 1.56, -8)
      w.yaw = PI / 2
      this.go('mirror')
    }
    if (where === 'barber' || where === 'album') {
      w.eye.position.set(-1.15, 1.56, -13)
      w.yaw = -0.21
      this.go('shop')
      if (where === 'album') {
        w.eye.position.set(0, 1.26, chairZ)
        w.yaw = 0
        this.go('album')
      }
    }
    for (const actor of [a.self, a.mother, a.gran]) actor.root.visible = false
    $('help').classList.remove('reading')
    $('speaker').textContent = ''
  }
  act() {
    if (!this.prompt || this.clock < this.wait) return
    this.wait = this.clock + 0.29
    switch (this.stage) {
      case 'wait':
        this.knock = true
        this.go('echo')
        break
      case 'sit':
        this.go('cut')
        break
      case 'album':
        this.go('read')
        this.page = 0
        this.capture()
        break
      case 'read':
        if (++this.page === 4) {
          this.photo.hidden = true
          this.go('rise')
        } else this.capture()
        break
      case 'rise':
        this.go('turn')
        break
    }
  }
  say(id: Line, p: V) {
    this.sound.neighbour(id, p, true)
    this.line = id
    this.until = this.clock + barberTakes[id].duration + 0.21
  }
  private capture() {
    const {
      view: { gl },
      set: a,
      page: i,
      photo,
    } = this
    const live = i === 3,
      cam = new T.PerspectiveCamera(live ? 51 : 45, 1.4, 0.05, 25)
    cam.position.set(live ? 0.87 : 0, live ? 2.296 : 1.23, live ? -16.477 : -19.51)
    cam.lookAt(0, live ? 1.11 : 1.09, chairZ)
    const target = new T.WebGLRenderTarget(672, 480)
    target.texture.colorSpace = T.SRGBColorSpace
    const buffer = new Uint8Array(672 * 480 * 4)
    const elder = i === 0 ? a.mother : a.gran
    elder.root.position.set(-0.58, 0, chairZ + 0.17)
    elder.pose('stand', 0)
    elder.root.visible = i < 2
    a.barber.root.visible = false
    a.self.root.visible = live
    a.book.visible = live
    a.cape.visible = live
    a.kid.root.visible = !live
    a.kid.root.position.set(0, 0.225, chairZ - 0.064)
    a.kid.root.scale.setScalar(0.54 + i * 0.087)
    a.kid.pose('sit', 0, true)
    a.booster.visible = !live
    a.booster.position.set(0, 0.601, chairZ)
    const prev = gl.getRenderTarget()
    try {
      gl.setRenderTarget(target)
      gl.render(a.scene, cam)
      gl.readRenderTargetPixels(target, 0, 0, 672, 480, buffer)
    } finally {
      gl.setRenderTarget(prev)
      target.dispose()
      a.self.root.visible = elder.root.visible = a.kid.root.visible = false
      a.kid.root.scale.setScalar(a.kid.scale)
    }
    const c = photo.getContext('2d')!,
      image = c.createImageData(672, 480)
    for (let y = 0; y < 480; y++)
      image.data.set(buffer.subarray((479 - y) * 2688, (480 - y) * 2688), y * 2688)
    c.fillStyle = '#d6c6a0'
    c.fillRect(0, 0, 720, 600)
    c.putImageData(image, 24, 24)
    if (!live) {
      c.filter = 'sepia(.82) contrast(.91) brightness(1.22)'
      c.drawImage(photo, 0, 0)
      c.filter = 'none'
    }
    for (let j = 0; j < 24000; j++) {
      c.fillStyle = j % 2 ? '#34180e22' : '#fffcd522'
      c.fillRect(Math.random() * 720, Math.random() * 600, 1.8, 1.6)
    }
    c.fillStyle = '#413328'
    c.font = '32px "Kaiti TC",serif'
    c.fillText(
      ['一九八二年　阿媽陪我剪頭髮', '一九八五年　婆婆接放學', '一九八九年三月十四日　阿明', ''][i],
      44,
      562,
    )
    c.font = '22px Georgia'
    c.fillText('0' + (i + 1) + ' / 04', 608, 563)
    photo.hidden = false
    photo.style.filter = live ? 'none' : 'sepia(.22)'
    this.sound.domestic('rustle', [0, 1, -18])
  }
  move(dt: number) {
    const { w, stage } = this,
      p = w.eye.position,
      down = (k: string) => +w.held.has(k)
    w.yaw += 1.91 * dt * (down('ArrowLeft') - down('ArrowRight'))
    if (['cut', 'album', 'read', 'rise', 'turn', 'end'].includes(stage)) return
    const crouch = w.duck || down('ControlLeft') || down('ControlRight') || down('KeyC')
    const f = down('KeyW') - down('KeyS') + down('ArrowUp') - down('ArrowDown') + w.movingY,
      s = down('KeyD') - down('KeyA') + w.movingX
    const speed = (dt * (crouch ? 0.91 : down('ShiftLeft') ? 2.48 : 1.65)) / Math.max(1, Math.hypot(f, s))
    const dx = (s * cos(w.yaw) - f * sin(w.yaw)) * speed,
      dz = (-f * cos(w.yaw) - s * sin(w.yaw)) * speed
    const ok = (x: number, z: number) => {
      if (z > 2.47 || z < -19.01 || Math.abs(x) > 1.68) return false
      if (z > -4.33) return Math.abs(x) < 0.518
      if (z > -11.63)
        return (
          x > (z < -6 && z > -10 ? -1.15 : z < -10.99 ? -1.44 : -1.082) &&
          x < 0.36 &&
          (z >= -9.32 || stage === 'open')
        )
      if (z > -12.42) return stage === 'open' && this.t > 1.16 && x > -1.51 && x < -0.871
      return Math.abs(x) < 1.29 && Math.hypot(x, z - chairZ) > 0.731
    }
    const old = p.clone()
    if ((stage !== 'wake' || this.t > 3.3) && (stage !== 'point' || this.t < 4)) {
      if (ok(p.x + dx, p.z)) p.x += dx
      if (ok(p.x, p.z + dz)) p.z += dz
    }
    const dist = old.distanceTo(p),
      before = this.stride
    this.stride += dist
    this.rest = dist < 0.001 ? this.rest + dt : 0
    if (Math.floor(this.stride / 0.61) > Math.floor(before / 0.61))
      this.sound.domestic(p.z < -4 && p.z > -12 ? 'wetStep' : 'step', [p.x, 0.04, p.z])
    p.y = T.MathUtils.damp(
      p.y,
      (crouch ? 1.141 : 1.56) + (this.prefs.sway ? 0.018 * sin(this.stride * 10.3) : 0),
      13,
      dt,
    )
  }
  tick(dt: number) {
    const { w, set: a, stage: s, sound: b, prefs } = this,
      p = w.eye.position
    this.clock += dt
    const time = this.clock,
      t = (this.t += dt)
    const at = (v: number) => t >= v && t - dt < v
    this.prompt = this.hint = undefined
    this.fade = 0
    let bars = 0
    this.move(dt)
    const { x, z } = p
    const look = sin(w.yaw),
      near = z < -6.65 && z > -9.34
    const fx = (v: number, k: Parameters<Soundscape['domestic']>[0], q: V) => {
      if (at(v)) b.domestic(k, q)
    }
    const say = (v: number, id: Line, q: V) => {
      if (at(v)) this.say(id, q)
    }
    const later = (name: Stage) => order.indexOf(s) >= order.indexOf(name)
    const driver = a.visitor.root
    driver.visible = s === 'wake'
    if (s === 'wake') {
      this.fade = 1 - e(t, 2.51, 3.4)
      fx(0.05, 'scrape', [0, 0.65, 2.54])
      fx(0.68, 'china', [-0.81, 0.71, 2.37])
      fx(1.98, 'chain', [0, 1.42, 2.8])
      fx(2.57, 'breaker', [0, 2, 0])
      const u = e(t, 4.94, 6.12)
      driver.position.set(-1.55 * u, 0, 1.32 - t * 1.227 + u * 1.019)
      driver.rotation.y = 1.52 * u
      a.visitor.pose('walk', t * 0.91)
      for (let i = 0; i < 10; i++) fx(1.24 + i * 0.49, 'step', [driver.position.x, 0.07, driver.position.z])
      say(3.43, 'noAnswer', [-0.45, 1.49, 2.4])
      if (t > 6.12) this.go('wash')
    }
    if (s === 'wash' && z < -6.17 && (this.rest > 0.18 || z < -7.29) && time > 7.71) this.go('prints')
    a.drop.position.y = 0.84 - 0.18 * ((time * 1.4) % 1) ** 2
    if (Math.floor(time * 1.4) !== Math.floor((time - dt) * 1.4) && z > -12 && z < -4)
      b.domestic('drop', [-1.75, 0.66, -8])
    a.prints.forEach((v, i) => {
      const delay = 0.38 + i * 0.49
      v.visible = later('wait') || (s === 'prints' && t >= delay)
      if (s === 'prints') fx(delay, 'wetStep', v.position.toArray())
    })
    a.feet.visible = s === 'wait' || s === 'prints' || (s === 'echo' && t < 1.79)
    a.doors[2].rotation.y = -1.33 * (later('mirror') ? 1 : s === 'echo' ? e(t, 1.79, 2.66) : 0)
    if (s === 'prints') {
      say(1.96, 'whoThere', [0.93, 1.1, -8])
      if (t > 3.03) this.go('wait')
    }
    if (s === 'wait') {
      if (near && look < -0.44) this.prompt = 'knock'
      else this.hint = 'steps'
      if (t > 6.3) this.go('echo')
    }
    if (s === 'echo') {
      if (this.knock)
        for (const j of [0.08, 0.33, 0.679]) {
          fx(j, 'knuckle', [0.64, 1, -8])
          fx(j + 1.04, 'knuckle', [0.65, 1, -5.4])
        }
      else say(0.24, 'knowYou', [x + 0.5 * sin(w.yaw), 1.41, z + 0.5 * cos(w.yaw)])
      fx(1.8, 'creak', [0.54, 0.76, -8])
      if (t > 2.85) this.go('mirror')
    }
    if (s === 'mirror') {
      if (near && look > 0.74 && Math.abs(w.pitch) < 0.62) this.go('point')
      else this.hint = 'mirror'
    }
    // Sample by game time so the delay remains the same on slow phones.
    this.history.push({ at: time, x, z, yaw: w.yaw, pitch: w.pitch, height: p.y })
    const delay = s === 'point' ? 0.2 * e(t, 1, 1.72) + 0.6 * e(t, 2.54, 3.72) : 0
    while (this.history.length > 1 && this.history[1].at <= time - 1) this.history.shift()
    const h = this.history.find(v => v.at >= time - delay) ?? this.history.at(-1)!
    let step = 0,
      point = 0
    if (s === 'point') {
      if (t < 4 && !near) this.go('mirror')
      step = e(t, 4.1, 5.24)
      point = e(t, 5.3, 6.36)
      say(6.41, 'behindYou', [x + 0.62, 1.49, z + 0.4])
      if (t > 6.43 && look < -0.16) {
        this.turned = true
        this.lost = true
        this.go('gone')
      } else if (t > 9.44) this.go('gone')
    }
    if (s === 'gone') {
      step = 1
      point = 1 - e(t, 0.42, 1.06)
      if (!this.turned) {
        say(0.1, 'mirrorSeeMe', [-1.91, 1.5, -8])
        fx(1.68, 'wetStep', [-1.46, 0.04, -8.44])
        fx(2.1, 'wetStep', [-1.46, 0.04, -9.11])
        if (t > 2.94) this.lost = true
      }
      if (t > 3.2) {
        this.go('open')
        b.domestic('chain', [-1.18, 1.42, -12])
      }
    }
    a.gate.scale.x = 1 - 0.966 * (s === 'open' ? e(t, 0, 1.5) : Number(later('shop')))
    a.gate.position.x = -1.205 - 0.55 * (1 - a.gate.scale.x)
    if (s === 'open') {
      this.hint = t < 2 && this.turned ? 'empty' : 'enter'
      if (z < -12.48) {
        this.go('shop')
        b.domestic('bell', [-1, 2, -12])
      }
    }
    const seated = later('cut') && !later('turn')
    const leaving = s === 'turn'
    const body = a.self.root
    a.reflect((!this.lost || later('shop')) && (!leaving || t < 2.36) && s !== 'end')
    body.position.set(
      seated || leaving ? 0 : lerp(h.x, -1.34, step),
      seated || leaving ? 0.097 : 0,
      seated || leaving ? chairZ : lerp(h.z, -8, step) - (s === 'gone' ? 2.63 * e(t, 1.38, 2.88) : 0),
    )
    body.rotation.y = seated || leaving ? 0 : angle(h.yaw) + angle(PI / 2 - h.yaw) * step
    a.self.pose(
      seated || leaving ? 'sit' : s === 'gone' ? 'walk' : 'stand',
      time * 0.68,
      true,
      {
        look: { yaw: seated ? angle(w.yaw) : 0, pitch: h.pitch * (1 - step) },
        duck: seated || leaving ? 0 : clamp((1.56 - h.height) * 2.34, 0, 1) * (1 - step),
      },
      point,
    )
    const phase = (time + 3.7) % 17.63
    const falter = !prefs.steady && z < -4 && z > -12 && !['point', 'gone'].includes(s)
    const dim = falter && (phase < 0.07 || (phase > 0.116 && phase < 0.22))
    a.washLight.intensity = dim ? 0.46 : 2.45
    a.coldTube.color.setHex(0xc2fff7).multiplyScalar(dim ? 0.09 : 4)
    if (falter && phase < dt) b.domestic('tube', [0, 2.55, -9])
    a.fan.rotation.z = time * 7
    a.pole.rotation.y = time * 1.76
    a.mirrors[0].visible = z > -12
    a.mirrors[1].visible = z <= -12
    const man = a.barber.root
    man.visible = !later('rise')
    man.position.set(0.71, 0, -17.28)
    man.rotation.y = -2.73
    a.chair.rotation.y = 0
    a.booster.visible = a.book.visible = a.cape.visible = a.shears.visible = false
    a.kid.root.visible = false
    a.curtain.position.x = 0.716
    a.nail.position.set(0.72, 1.69, -12.267)
    a.nail.rotation.x = 0
    if (s === 'shop') {
      say(0.49, 'helloChair', [0.71, 1.54, -17.28])
      if (t > 2.56) this.go('sit')
    }
    if (s === 'sit' && Math.hypot(x, z - chairZ) < 2.31) this.prompt = 'sit'
    const retreat = s === 'cut' ? e(t, 12.76, 16.59) - e(t, 30.91, 34.62) : 0
    if (seated) {
      const u = s === 'cut' ? e(t, 0, 1.113) : 1
      if (u < 1) {
        p.lerpVectors(this.from, new T.Vector3(0, 1.309, chairZ), u)
        w.yaw = angle(this.yaw) * (1 - u)
        w.pitch = lerp(this.pitch, -0.084, u)
      } else p.set(0, 1.309, chairZ)
      w.yaw = clamp(angle(w.yaw), -2.99, 2.99)
      a.cape.visible = u === 1
      man.position.set(0.438 + 0.33 * retreat, 0, -17.24 + 5.43 * retreat)
      man.visible = retreat < 0.963
      man.rotation.y = s === 'cut' && t > 12.61 && t < 30.73 ? PI : 0
      a.curtain.position.x += 0.93 * Math.sin(PI * e(retreat, 0.68, 1))
      a.shears.visible = s === 'cut' && t > 3.72
      a.shears.position.set(0.264, 0.844, -19.396)
      a.shears.rotation.y = 1.24
      if (s === 'cut') {
        fx(0.16, 'creak', [0, 0.52, chairZ])
        fx(1.1, 'rustle', [0, 1, -18])
        say(1.43, 'shortCut', [0.48, 1.5, -17.24])
        fx(3.69, 'hiss', [-0.28, 1.35, -17.79])
        fx(4.24, 'rustle', [0.24, 1.34, -17.64])
        const arc = e(t, 4.61, 9.89) * PI
        if (t > 4 && t < 11.26) {
          man.position.x = 0.539 * cos(arc)
          man.position.z = -17.42 + 0.31 * sin(arc)
          man.rotation.y = 1.13 * cos(arc)
          a.shears.position.set(0.231 * cos(arc), 1.304, -17.71 + 0.194 * sin(arc))
          a.shears.rotation.y = arc
          a.shears.children.forEach((blade, i) => {
            blade.rotation.y = (i ? 1 : -1) * (0.14 + 0.114 * Math.sin(t * 24))
          })
        }
        for (const v of [
          4.66, 4.91, 5.74, 6.26, 6.55, 7.34, 8.14, 8.43, 9.24, 9.54, 10.27, 16.96, 17.31, 18.11, 18.47,
          19.09, 20.28, 22.41, 24.54, 26.69, 29.14,
        ]) {
          if (at(v))
            b.scissors(
              v < 11 ? a.shears.position.toArray() : [0.204 * cos(v * 2.2), 1.24, -17.65 + 0.091 * sin(v)],
            )
        }
        fx(9.92, 'buzz', [-0.258, 1.22, -17.6])
        say(11.28, 'fetchIt', [-0.36, 1.48, -17.32])
        fx(11.45, 'click', [0.264, 0.844, -19.396])
        for (let i = 0; i < 8; i++) {
          fx(12.99 + i * 0.46, 'step', man.position.toArray())
          fx(31.06 + i * 0.46, 'step', man.position.toArray())
        }
        if (t > 17 && t < 19.5) this.hint = 'cut'
        const radio: V = [1.63, 1.06, -19.47]
        say(19.81, 'searchBoy', radio)
        say(24.57, 'lastSeenShop', radio)
        say(30.46, 'boyHeight', radio)
        fx(32.26, 'hiss', radio)
        fx(32.49, 'click', radio)
        say(34.79, 'tooTall', [0.47, 1.58, -17.16])
        fx(37.62, 'timber', [0.61, 0.67, -17.78])
        say(38.43, 'lastVisit', [0.47, 1.58, -17.16])
        if (t > 41.56) this.go('album')
      }
      a.booster.rotation.y = 0
      a.booster.visible = s !== 'cut' || t > 37.54
      a.booster.position.set(0.647, s === 'cut' ? lerp(0.84, 0.602, e(t, 37.54, 38.1)) : 0.602, -17.86)
      a.book.visible = s === 'read' || s === 'album'
      if (s === 'album') this.prompt = 'album'
      if (s === 'read') this.prompt = this.page === 3 ? 'close' : 'next'
      if (s === 'rise') this.prompt = 'rise'
    }
    const grip = s === 'cut' && t > 4 && t < 11.26 ? man.worldToLocal(a.shears.position.clone()) : undefined
    a.barber.pose(retreat > 0 ? 'walk' : 'stand', time * 0.91, false, {
      grip,
      look: { yaw: 0, pitch: -0.31 },
    })
    a.hair.forEach((v, i) => {
      const age = t - 4.76 - i * 0.313
      v.visible = s === 'cut' && age > 0 && age < 1.15
      const d = clamp(age, 0, 1)
      v.position.set(0.182 * sin(i * 17) * (1 + d), 1.36 - 0.83 * d * d, -17.85 - 0.436 * d)
      v.rotation.y = age * 6
    })
    if (leaving) {
      const up = e(t, 0, 1.12),
        spin = e(t, 2.37, 4.87),
        pan = e(t, 8.23, 10.51)
      p.set(-0.636 * up, 1.309 + 0.301 * up, chairZ + 1.79 * up)
      w.yaw = lerp(angle(this.yaw), -0.274, up) - 2.517 * pan
      w.pitch = lerp(this.pitch, -0.286, up) + 0.275 * pan - 0.34 * e(t, 12.91, 13.73)
      a.chair.rotation.y = spin * PI
      a.kid.root.visible = t >= 2.36
      a.kid.root.position.set(0, 0.177, chairZ)
      a.kid.root.rotation.y = spin * PI
      a.kid.pose('sit', time * 0.44, true, {}, 0, sin(t * 4.87))
      a.booster.visible = t >= 2.36
      a.booster.position.set(0, 0.612, chairZ)
      a.booster.rotation.y = spin * PI
      fx(0.1, 'creak', [0, 0.62, chairZ])
      fx(2.36, 'scrape', [0, 0.46, chairZ])
      say(5.51, 'myBody', [0, 1.14, chairZ])
      bars = e(t, 7.83, 8.48)
      a.curtain.position.x = 0.716 + 1.86 * e(t, 10, 11.61)
      const fall = e(t, 12.88, 13.56)
      a.nail.position.z -= 0.161 * e(t, 11.52, 12.88) + fall * 0.47
      a.nail.position.y -= 1.663 * fall ** 2
      a.nail.rotation.x = fall * PI
      fx(11.55, 'nail', [0.72, 1.69, -12.27])
      fx(13.54, 'nailDrop', [0.72, 0.02, -12.93])
      this.fade = e(t, 14, 15)
      say(15.05, 'oneLeft', [p.x - 0.41, 1.45, p.z - 0.11])
      if (t > 16.94) this.go('end')
    }
    if (s === 'end') {
      this.fade = 1
      this.prompt = 'end'
    }
    w.eye.rotation.set(w.pitch, w.yaw, 0, 'YXZ')
    w.eye.fov = lerp(
      Math.max(prefs.fov, w.eye.aspect < 0.85 ? 81 : 0),
      w.eye.aspect < 0.85 ? 45 : 30,
      bars * e(t, 10, 11.65),
    )
    w.eye.updateProjectionMatrix()
    a.torch.position.copy(p)
    a.torch.target.position.copy(p).add(w.eye.getWorldDirection(new T.Vector3()))
    a.torch.intensity = w.torch ? 4 : 0
    b.tick(w.eye, time, -20)
    const radio = this.line === 'searchBoy' || this.line === 'lastSeenShop' || this.line === 'boyHeight'
    b.acoustics(radio ? 0.89 : 1, radio ? 2750 : this.line === 'whoThere' ? 1720 : 9800, false, 0, 1)
    const hud = $('hud')
    hud.classList.toggle('turn', bars > 0)
    hud.style.setProperty('--matte', String(bars))
    const caption =
      prefs.subtitles && this.line && time < this.until ? pickLanguage(barberTakes[this.line].lines) : ''
    $('line').textContent = caption
    $('speech').classList.toggle('show', !!caption)
    $('prompt').querySelector('span')!.textContent = this.prompt ? pickLanguage(shopUI[this.prompt]) : ''
    $('prompt').classList.toggle('show', !!this.prompt)
    $('help').textContent = this.hint ? pickLanguage(shopUI[this.hint]) : ''
    $('help').classList.toggle('show', !!this.hint && !caption && (prefs.subtitles || this.hint !== 'cut'))
  }
  draw() {
    this.view.drawShop(this.set.scene, this.clock, this.prefs.exp / 100, this.fade)
  }
}
const order: Stage[] = [
  'wake',
  'wash',
  'prints',
  'wait',
  'echo',
  'mirror',
  'point',
  'gone',
  'open',
  'shop',
  'sit',
  'cut',
  'album',
  'read',
  'rise',
  'turn',
  'end',
]
