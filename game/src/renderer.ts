import { NightEye, proxy, textureLimit } from './street-lighting'
import { streetCan } from './street-can'
import { Vermin } from './vermin'
import { inflate } from './decode'
import { Optics } from './optics'
import { Slosh } from './slosh'
import { Broadcast } from './broadcast'
import { projectResidents } from './figure/projection'
import { feast } from './feast'
import { Loft } from './tailor-render'
import { stairwellOutage } from './hall-lights'
import { BridgeWeather } from './bridge-render'
import { LandingRender } from './landing-render'
import { storey } from './plan'
import { MarketRender } from './market-render'
import { loadAsset, pool } from './assets'
import { Atmosphere } from './atmosphere'
import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { vertex, fragment, finish, fullscreenVertex } from './surfaces'
import type { Layout } from './level'

const photos = new Set([
  'wares',
  'sundries',
  'rooms',
  'blessings',
  'ming',
  'workshop',
  'entry',
  'family',
  'oilcloth',
  'quilt',
  'terrazzo',
  'residence',
  'signs',
  'paper',
  'flats',
  'shelves',
  'street',
  'roadend',
  'market',
  'ceramic',
  'wing',
])
const porous = new Set(['cement', 'jade', 'stucco', 'metal', 'rust', 'flake', 'shutter', 'porcelain'])
const strengths: Record<string, number> = {
  wet: 1.1,
  stucco: 1.03,
  metal: 1.04,
  wood: 0.7,
  cement: 1.6,
  jade: 1.06,
  shutter: 0.628,
}
const mirrorY = new T.Matrix4().makeScale(1, -1, 1)

async function load<T>(path: string, mode: 'json' | 'gzip'): Promise<T> {
  return loadAsset('scene/' + path, async url => {
    const res = await fetch(url)
    if (!res.ok) throw new Error(path + ' ' + res.status)
    if (mode === 'json') return await res.json()
    return (await inflate(res)) as T
  })
}
export class AlleyRenderer {
  dinner!: ReturnType<typeof feast>
  landing = new LandingRender()
  market: MarketRender
  gl: T.WebGLRenderer
  scene = new T.Scene()
  private can = streetCan()
  vermin = new Vermin()
  eye = new T.PerspectiveCamera(68, 1, 0.035, 340)
  reflection = new T.PerspectiveCamera()
  flash = new T.PerspectiveCamera(55, 1, 0.056, 13)
  color: T.WebGLRenderTarget
  water: T.WebGLRenderTarget
  shadow: T.WebGLRenderTarget
  depthMaterial = new T.MeshBasicMaterial({ colorWrite: false, side: T.DoubleSide })
  private interiors = new T.Color(0.05, 0.061, 0.045)
  private sky = new T.Color(0.408, 0.578, 0.674)
  private unlit = new T.Color(0.00029, 0.00055, 0.00068)
  private backdrop = new T.Color()
  private screen: FullScreenQuad
  cut = 0
  private broadcast = new Broadcast()
  programme = ''
  slosh = new Slosh()
  room = new T.Vector4(1, 1, 1, 0)
  haunting = new T.Vector4()
  contacts = Array.from({ length: 12 }, () => new T.Vector4(0, 0, 0, 0))
  dress(root: T.Group) {
    root.traverse(o => {
      if (!(o instanceof T.Mesh)) return
      const old = o.material as T.MeshBasicMaterial
      o.material = new T.ShaderMaterial({
        uniforms: { ...this.common, uPigment: { value: old.color } },
        defines: { FLAT: 1, LOOSE: 1 },
        side: old.side,
        vertexShader: vertex,
        fragmentShader: fragment,
      })
      old.dispose()
    })
  }
  optics = new Optics()
  private nightEye = new NightEye()
  private gaze = new T.Vector3()
  grade = 0.3
  private common = {
    uNight: { value: new T.Vector4() },
    uWatch: { value: 0 },
    uStep: { value: new T.Vector4(0, 0, -10, 0) },
    uProbe: { value: [new T.Vector3(), new T.Vector3()] },
    uEffects: { value: this.optics.effects },
    uCameraMode: { value: new T.Vector4() },
    uDepthView: { value: null as T.DepthTexture | null },
    uContact: { value: this.contacts },
    uWater: { value: this.slosh.value },
    uRoom: { value: this.room },
    uHaunt: { value: this.haunting },
    uProgramme: { value: this.broadcast.texture },
    uBridge: { value: new T.Vector4() },
    uPeek: { value: 0 },
    uFanAngle: { value: 0 },
    uCloth: { value: new T.Vector3() },
    uFoot: { value: new T.Vector4() },
    uCross: { value: new T.Vector4() },
    uOutage: { value: new T.Vector3(-100, 1, 0) },
    uDoor: { value: 0 },
    uDiningTV: { value: 1 },
    uHouse: { value: new T.Vector4() },
    uMarketMap: { value: null as T.Texture | null },
    uCircuit: { value: 1 },
    uLightmap: { value: null as T.Texture | null },
    uReflection: { value: null as T.Texture | null },
    uShadow: { value: null as T.Texture | null },
    uGrime: { value: null as T.Texture | null },
    uScreen: { value: null as T.Texture | null },
    uTime: { value: 0 },
    uSize: { value: new T.Vector2() },
    uLamp: { value: 0 },
    uFlicker: { value: 1 },
    uTv: { value: 1 },
    uChannel: { value: 1 },
    uResidents: { value: null as T.Texture | null },
    uVisitor: { value: 0 },
    uCut: { value: 0 },
    uBeamMatrix: { value: new T.Matrix4() },
    uFlash: { value: new T.Vector3() },
    uLens: { value: 0 },
    uExposure: { value: 0.89 },
    uSource: { value: Array.from({ length: 7 }, () => new T.Vector4()) },
    uPower: { value: Array.from({ length: 7 }, () => new T.Vector3()) },
  }
  private lights: { p: T.Vector3; r2: number; c: T.Vector3; d2: number; switched: boolean }[] = []
  private proxies: { mesh: T.Mesh; full: T.BufferGeometry; reduced: T.BufferGeometry }[] = []
  private secondary(on: boolean) {
    for (const b of this.proxies) b.mesh.geometry = on ? b.reduced : b.full
  }
  private sections: {
    secondary?: boolean
    geometry: T.BufferGeometry
    segments: { start: number; count: number; box: T.Box3 }[]
  }[] = []
  private clipping = new T.Frustum()
  private clipMatrix = new T.Matrix4()
  private trim(camera: T.Camera, secondary = false) {
    camera.updateMatrixWorld()
    this.clipping.setFromProjectionMatrix(
      this.clipMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    )
    for (const item of this.sections) {
      if (item.secondary !== undefined && item.secondary !== secondary) continue
      const { geometry, segments } = item
      let start = -1,
        end = 0
      for (const s of segments) {
        if (!this.clipping.intersectsBox(s.box)) continue
        if (start < 0) start = s.start
        end = s.start + s.count
      }
      geometry.setDrawRange(Math.max(0, start), start < 0 ? 0 : end - start)
    }
  }
  private batches: { motion?: string; zone: number; material: string; mesh: T.Mesh }[] = []
  channel = 1
  visitor = -10
  reducedFlicker = false
  private loft = new Loft(this.scene)
  private weather = new BridgeWeather(this.scene)
  private atmosphere = new Atmosphere(this.scene)
  fly = 10
  layout!: Layout
  quality = 1
  constructor(canvas: HTMLCanvasElement) {
    this.gl = new T.WebGLRenderer({
      canvas,
      alpha: false,
      powerPreference: 'high-performance',
      antialias: false,
    })
    const half = this.gl.extensions.has('EXT_color_buffer_float')
    this.gl.info.autoReset = false
    const type = half ? T.HalfFloatType : T.UnsignedByteType
    this.market = new MarketRender(this.scene, type)
    this.color = new T.WebGLRenderTarget(1, 1, {
      type,
      generateMipmaps: true,
      minFilter: T.LinearMipmapLinearFilter,
    })
    this.water = new T.WebGLRenderTarget(1, 1, { type })
    this.shadow = new T.WebGLRenderTarget(768, 768, {
      depthTexture: new T.DepthTexture(768, 768, T.UnsignedIntType),
    })
    this.color.depthTexture = new T.DepthTexture(1, 1, T.UnsignedIntType)
    this.common.uDepthView.value = this.color.depthTexture
    this.common.uShadow.value = this.shadow.depthTexture
    this.common.uReflection.value = this.water.texture
    this.common.uScreen.value = this.color.texture
    this.scene.background = this.sky
    this.eye.rotation.order = 'YXZ'
    this.screen = new FullScreenQuad(
      new T.ShaderMaterial({
        uniforms: this.common,
        vertexShader: fullscreenVertex,
        fragmentShader: finish,
        depthTest: false,
        depthWrite: false,
      }),
    )
    this.resize()
  }
  resize() {
    const w = window.innerWidth,
      h = window.innerHeight
    const density =
      Math.min(window.devicePixelRatio || 1, Math.sqrt(2250000 / (w * h)), 1.65) *
      Math.min(1, this.quality) *
      this.optics.scale
    const a = Math.max(2, Math.round(w * density)),
      b = Math.max(2, Math.round(h * density))
    this.gl.setSize(a, b, false)
    this.eye.aspect = w / h
    this.eye.updateProjectionMatrix()
    const samples = this.quality === 1 ? Math.min(this.gl.capabilities.maxSamples, 2) : 0
    if (this.color.samples !== samples) this.color.dispose()
    this.color.samples = samples
    this.color.setSize(a, b)
    const res = this.quality < 0.8 ? 0.28 : this.quality < 1 ? 0.35 : this.quality === 1 ? 0.42 : 0.55
    this.water.setSize(Math.max(2, Math.floor(a * res)), Math.max(2, Math.floor(b * res)))
    this.market.resize(a, b, this.quality)
    this.common.uSize.value.set(a, b)
  }
  async init(progress: (fraction: number) => void) {
    this.layout = await load<Layout>('alley.json', 'json')
    // Street and flats have network priority. Start the later packs as soon as the
    // first pair is ready, retaining the atomic ready state for direct chapter links.
    const files = this.layout.packs ?? ['alley.bin']
    const readPack = (path: string) => load<ArrayBuffer>(path, 'gzip')
    const geometry = Promise.all(files.slice(0, 2).map(readPack))
    const loader = new T.TextureLoader()
    const mobile = matchMedia('(pointer: coarse)').matches
    const prefix = mobile && !window.kowloonFiles ? 'compact/' : ''
    const library = this.library
    const materials = new Map<string, T.ShaderMaterial>()
    const paths = new Set(['scene/lightmap', 'scene/market-light', 'materials/stucco'])
    for (const part of this.layout.batches) {
      if (['plain', 'glass', 'crt'].includes(part.material)) continue
      if (photos.has(part.material)) paths.add('photographs/' + part.material)
      else {
        const name = part.material === 'wet' ? 'road' : part.material
        paths.add('materials/' + name)
        paths.add('materials/' + name + '-nr')
      }
    }
    const later = geometry.then(() => Promise.all(files.slice(2).map(readPack)))
    void later.catch(() => {}) // error is rethrown when joining the second stage
    const [archives] = await Promise.all([
      geometry,
      pool(paths, mobile ? 7 : 10, async path => {
        const tex = await loadAsset(prefix + path + '.webp', url => loader.loadAsync(url))
        // Keep shop lettering intact and cap distant scenery and packed normals.
        const limit = textureLimit(path)
        if (limit && tex.image.width > limit) {
          const buf = document.createElement('canvas')
          buf.width = limit
          buf.height = Math.round((limit * tex.image.height) / tex.image.width)
          const ctx = buf.getContext('2d')
          if (ctx) {
            ctx.imageSmoothingQuality = 'high'
            ctx.drawImage(tex.image, 0, 0, buf.width, buf.height)
            ;(tex as T.Texture).image = buf
          }
        }
        if (path.startsWith('scene/')) {
          tex.flipY = false
          tex.minFilter = T.LinearFilter
          tex.generateMipmaps = false
        } else {
          if (path.startsWith('materials/') || /^photographs\/(ceramic|oilcloth|quilt|terrazzo)$/.test(path))
            tex.wrapS = tex.wrapT = T.RepeatWrapping
          if (!path.endsWith('-nr')) tex.colorSpace = T.SRGBColorSpace
          tex.anisotropy = mobile ? 2 : 4
        }
        library.set(path.split('/')[1], tex)
        progress((library.size / paths.size) * 0.77)
      }),
    ])
    this.common.uLightmap.value = library.get('lightmap')!
    this.common.uMarketMap.value = library.get('market-light')!
    this.common.uResidents.value = projectResidents(this.gl)
    this.market.assignResidents(this.common.uResidents.value)
    this.market.assignDust(library.get('stucco')!)
    this.common.uGrime.value = library.get('stucco')!
    const offsets = files.map(() => 0)
    const ordered = [...this.layout.batches].sort((a, b) => (a.pack ?? 0) - (b.pack ?? 0))
    for (const b of ordered) {
      if ((b.pack ?? 0) >= archives.length) {
        const warming = this.gl.compileAsync(this.scene, this.eye)
        archives.push(...(await later))
        await warming
        progress(0.84)
      }
      const pack = b.pack ?? 0,
        raw = archives[pack]
      let offset = offsets[pack]
      const geom = new T.BufferGeometry(),
        n = b.vertices
      const floats = (name: string, s: number) => {
        geom.setAttribute(name, new T.BufferAttribute(new Float32Array(raw, offset, n * s), s))
        offset += n * s * 4
      }
      floats('position', 3)
      floats('uv', 2)
      geom.setAttribute('atlas', new T.BufferAttribute(new Uint16Array(raw, offset, n * 2), 2, true))
      offset += n * 4
      geom.setAttribute('normal', new T.BufferAttribute(new Int8Array(raw, offset, n * 3), 3, true))
      offset += n * 3
      for (let name of ['baked', 'tint', 'spill']) {
        geom.setAttribute(name, new T.BufferAttribute(new Uint8Array(raw, offset, n * 4), 4, true))
        offset += n * 4
      }
      offset += n % 4
      geom.setIndex(new T.BufferAttribute(new Uint32Array(raw, offset, b.indices), 1))
      offset += b.indices * 4
      offsets[pack] = offset
      const key = b.material
      const pendant = b.motion?.endsWith('Lamp')
      const special = b.motion?.startsWith('linen')
        ? 'cuttings'
        : b.motion === 'pail' ||
            b.motion === 'sag' ||
            b.motion === 'rails' ||
            b.motion === 'planks' ||
            b.motion === 'laundry' ||
            b.motion === 'redBulb' ||
            b.motion === 'flatTV'
          ? b.motion
          : ''
      const yard = b.zone >= 8 && b.zone <= 10
      const deck =
        yard &&
        (b.material === 'floor' ||
          (b.zone === 10 && key === 'cement' && !b.motion) ||
          (b.motion === 'planks' && key === 'wood'))
      const dry = b.zone === 12 && key === 'floor'
      const matID =
        key +
        (dry ? '-dry' : '') +
        (yard ? (deck ? '-deck' : '-shaft') : '') +
        (pendant ? '-bulb' : '') +
        special
      if (!materials.has(matID)) {
        const name = key === 'wet' ? 'road' : key
        const defs: Record<string, number> = {}
        if (['plain', 'glass', 'crt'].includes(key)) defs.FLAT = 1
        else if (!photos.has(key)) defs.SCAN = 1
        if (dry) defs.WORKFLOOR = 1
        if (!dry && (key === 'wet' || key === 'asphalt' || key === 'floor')) defs.WET = 1
        if (!dry && key === 'floor' && !yard) defs.HALL = 1
        if (yard) defs.SHAFT = 1
        if (deck) {
          defs.WET = 1
          defs.DECK = 1
        }
        if (special === 'cuttings') defs.CUTTINGS = 1
        if (special === 'pail') defs.PAIL = 1
        if (special === 'sag') defs.SAG = 1
        if (special === 'planks') defs.PLANK = 1
        if (special === 'rails') defs.RAIL = 1
        if (special === 'flatTV') defs.DINING = 1
        if (special === 'laundry') defs.LINEN = 1
        if (special === 'redBulb') defs.RED = 1
        if (pendant) defs.PENDANT = 1
        if (key === 'wares') defs.WARES = 1
        if (key === 'sheet') defs.FILM = 1
        if (key === 'sundries') defs.LITTER = 1
        if (key === 'rooms') defs.ROOM_WINDOW = 1
        if (key === 'ceramic') defs.TILES = 1
        if (key === 'market') defs.PORK = 1
        if (key === 'roadend') defs.HORIZON = 1
        if (key === 'glass') defs.GLASS = 1
        if (key === 'crt') defs.CRT = 1
        if (['metal', 'shutter', 'rust'].includes(key)) defs.ALLOY = 1
        if (porous.has(key)) defs.WEATHER = 1
        if (['cement', 'stucco', 'jade', 'flake'].includes(key)) defs.MASONRY = 1
        if (key === 'street' || key === 'flats' || key === 'roadend') defs.OUTSIDE = 1
        const uniforms = {
          ...this.common,
          uMap: { value: library.get(name) ?? null },
          uBump: { value: library.get(name + '-nr') ?? null },
          uBumpScale: { value: strengths[key] ?? 1 },
        }
        materials.set(
          matID,
          new T.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms, defines: defs }),
        )
      }
      const low =
        b.zone < 6 &&
        !b.motion &&
        b.indices > 2400 &&
        ['plain', 'metal', 'rust', 'sheet', 'wood', 'flake'].includes(key)
          ? proxy(geom, b.slices, key === 'plain' ? 0.035 : 0.042)
          : null
      if (b.slices)
        this.sections.push({
          secondary: low ? false : undefined,
          geometry: geom,
          segments: b.slices.map(s => ({
            start: s.start,
            count: s.count,
            box: new T.Box3(new T.Vector3().fromArray(s.bounds), new T.Vector3().fromArray(s.bounds, 3)),
          })),
        })
      const mesh = new T.Mesh(geom, materials.get(matID))
      if (b.motion) (b.zone >= 6 ? this.landing : this.market).bind(b.motion, mesh)
      if (low) {
        this.proxies.push({ mesh, full: geom, reduced: low.reduced })
        if (b.slices)
          this.sections.push({
            secondary: true,
            geometry: low.reduced,
            segments: low.spans.map(s => ({
              start: s.start,
              count: s.count,
              box: new T.Box3(new T.Vector3().fromArray(s.bounds), new T.Vector3().fromArray(s.bounds, 3)),
            })),
          })
      }
      mesh.name = key + '/' + b.zone
      mesh.matrixAutoUpdate = false
      this.batches.push({ mesh, motion: b.motion, zone: b.zone, material: key })
      this.scene.add(mesh)
    }
    if (archives.some((raw, i) => offsets[i] !== raw.byteLength))
      throw new Error('Level binary length mismatch')
    this.lights = this.layout.fixtures.map(l => ({
      p: new T.Vector3().fromArray(l.pos),
      c: new T.Vector3().fromArray(l.color),
      r2: l.radius * l.radius,
      d2: 0,
      switched: !!l.circuit,
    }))
    this.dinner = feast(this.scene, library)
    this.gl.shadowMap.enabled = true
    this.gl.shadowMap.type = T.PCFShadowMap
    progress(0.89)
    await this.gl.compileAsync(this.scene, this.eye)
    progress(1)
  }
  private resident = -1
  private warm: T.Texture[] = []
  private manageMaps(zone: number) {
    if (this.resident !== zone) {
      this.resident = zone
      this.warm = []
      const keep = new Set<string>()
      const candidates = new Set<string>()
      for (const b of this.batches) {
        if (!photos.has(b.material)) continue
        const group = b.zone < 6 ? 0 : b.zone < 8 ? 1 : b.zone < 11 ? 2 : 3
        candidates.add(b.material)
        if (Math.abs(group - zone) <= 1) keep.add(b.material)
      }
      for (const name of candidates) {
        const tex = this.library.get(name)!
        if (keep.has(name)) this.warm.push(tex)
        else tex.dispose()
      }
    }
    const tex = this.warm.pop()
    if (tex) this.gl.initTexture(tex)
  }
  library = new Map<string, T.Texture>()
  peephole(time: number, exposure: number) {
    // The circular lens samples a square, independent of viewport orientation.
    const aspect = this.eye.aspect
    this.eye.aspect = 1
    this.eye.updateProjectionMatrix()
    this.common.uLens.value = 1
    try {
      this.draw(time, 0, exposure)
    } finally {
      this.eye.aspect = aspect
      this.eye.updateProjectionMatrix()
      this.common.uLens.value = 0
    }
  }
  drawShop(scene: T.Scene, time: number, exposure: number, fade: number) {
    this.common.uBridge.value.set(0, 0, 0, fade)
    this.common.uNight.value.x = 0
    this.common.uExposure.value = exposure
    this.common.uTime.value = time
    this.gl.setRenderTarget(this.color)
    this.gl.render(scene, this.eye)
    this.common.uScreen.value = this.color.texture
    this.present()
  }
  draw(time: number, light: number, exposure = 1, flashDirection?: T.Quaternion) {
    const { gl, scene, eye, common: u, reflection, flash } = this
    gl.info.reset()
    this.dinner.root.visible = false
    const power = this.landing.pose
    const stairs = stairwellOutage(-eye.position.z, power.arrival, power.restore)
    u.uOutage.value.set(power.arrival, power.restore, stairs)
    u.uDoor.value = power.door
    u.uDiningTV.value = power.tv ? 1 : 0
    const bway = power.bridge
    u.uCloth.value.set(power.sewing.part[0], power.sewing.part[1], power.sewing.air)
    u.uBridge.value.set(bway.gust, bway.dark, bway.seep, bway.fade)
    u.uFoot.value.set(bway.last, time - bway.stamp, bway.leg, bway.footprints)
    u.uCross.value.set(bway.guest, bway.open, time - bway.player, bway.flight)
    this.atmosphere.room.value = this.room
    this.atmosphere.haunt.value = this.haunting
    this.atmosphere.tier.value = this.quality
    this.atmosphere.update(time, this.fly, u.uOutage.value, bway.flight)
    this.atmosphere.mainPass = false
    eye.updateMatrixWorld()
    const pos = eye.position,
      d = -pos.z
    const step = u.uStep.value
    const travel = Math.hypot(step.x - pos.x, step.y - pos.z)
    if (travel > 0.53) step.set(pos.x, pos.z, travel > 1.4 ? time - 5 : time, 0)
    u.uWatch.value = this.market.street.watch
    this.market.update(time, light, d)
    const hall = this.landing.pose
    this.slosh.update(time, pos.x, pos.z, eye.rotation.y, hall.bucket === 'carried', bway.gust, bway.guest)
    if (d > 18) this.landing.update(time, eye)
    u.uHouse.value.set(hall.wet, hall.red, hall.visitor, hall.arrival)
    u.uCircuit.value = this.market.pose.power
    const street = d < 30 && pos.x < 4 && !bway.supper
    u.uNight.value.set(
      street ? 1 - T.MathUtils.smoothstep(d, 26, 30) : 0,
      this.grade,
      this.quality,
      this.reducedFlicker ? 0 : 1,
    )
    u.uExposure.value =
      exposure *
      this.nightEye.update(
        time,
        pos.x,
        pos.z,
        eye.getWorldDirection(this.gaze),
        light,
        u.uCircuit.value,
        !street || this.cut > 0 || stairs > 0 || power.arrival > 0 || this.reducedFlicker,
      )
    u.uTime.value = time
    const phase = this.reducedFlicker ? 1 : time % 8.697
    u.uChannel.value = this.channel
    if (d < 13) this.broadcast.draw(this.channel, time, this.programme)
    u.uVisitor.value = this.visitor
    u.uCut.value = this.cut
    u.uFlicker.value =
      phase < 0.063 || (phase > 0.147 && phase < 0.195) || (phase > 0.359 && phase < 0.411)
        ? 0.084
        : 0.992 + 0.008 * Math.cos(214 * time)
    u.uTv.value = this.reducedFlicker ? 1 : 1.125 + 0.293 * Math.sin(31 * time) * Math.cos(3.23 * time)
    for (const s of this.lights) s.d2 = s.p.distanceToSquared(pos)
    this.lights.sort((a, b) => a.d2 - b.d2)
    for (let i = 0; i < 7; i++) {
      const { p, c, r2, switched } = this.lights[i]
      u.uSource.value[i].set(p.x, p.y, p.z, r2)
      u.uPower.value[i].copy(c)
      if (switched) u.uPower.value[i].multiplyScalar(u.uCircuit.value)
    }
    // Two local irradiance probes at floor and head height.
    u.uProbe.value.forEach((probe, i) => {
      probe.setScalar(0)
      for (const l of this.lights) {
        if (l.d2 > 81) break
        const d2 =
          (pos.x - l.p.x) ** 2 + (pos.z - l.p.z) ** 2 + ((d > 32 ? 2 : 0) + 0.35 + i * 2.1 - l.p.y) ** 2
        probe.addScaledVector(
          l.c,
          ((0.105 * Math.max(0, 1 - d2 / 64) ** 2) / (1 + d2)) * (l.switched ? u.uCircuit.value : 1),
        )
      }
      probe.clampScalar(0, 0.23)
    })
    const yard = pos.x > 1.48 && d > 36 && power.door > 0.95
    this.loft.group.visible = false
    u.uPeek.value = power.sewing.peek
    u.uFanAngle.value = power.sewing.blade
    this.weather.group.visible = false
    const inHouse = pos.x > 24 && (power.sewing.closed > 0.999 || pos.x > 26.95)
    this.manageMaps(inHouse || bway.supper ? 3 : yard ? 2 : d > 27 ? 1 : 0)
    const exterior = yard && !inHouse
    if (exterior) this.weather.update(time, bway, u.uSize.value.y, u.uGrime.value!)
    // Keep the timber leaf in the exterior draw list until the latch
    // closes. Avoid drawing the whole workshop through the closed door.
    const further = inHouse || (power.sewing.leaf > 0.002 && pos.x > 18.1)
    const nearDoor = pos.x < 27.08
    const showZones = () => {
      for (const b of this.batches) {
        b.mesh.visible = bway.supper
          ? (b.zone === 14 || (pos.x < 41.2 && b.zone >= 11 && b.zone < 14)) &&
            pos.x < 47.54 &&
            pos.z < -38.63
          : b.zone >= 11
            ? further
            : inHouse
              ? ((b.motion === 'pail' || b.motion === 'farLeaf') && pos.x < 36) || (b.zone === 10 && nearDoor)
              : b.zone >= 8
                ? exterior
                : b.zone < 6 && yard
                  ? false
                  : b.zone === 7
                    ? hall.door > 0.001 && d > 32 && (pos.x > 1.19 || Math.abs(d - 41.97) < 5.95)
                    : b.zone === 6
                      ? d > 19.9
                      : b.zone === 5
                        ? d < 35.1
                        : b.zone === 4
                          ? d > 20 || d < 3 || eye.rotation.x > 0.38
                          : b.zone === 3
                            ? d > 12.7
                            : b.zone === 0 || b.zone === 1
                              ? d < 20.3
                              : b.zone === 2
                                ? d < 23.2
                                : true
      }
    }
    this.secondary(street)
    showZones()
    u.uLamp.value = light
    if (light > 0.001 && !bway.supper) {
      flash.position.set(0.148, -0.136, -0.061).applyQuaternion(eye.quaternion).add(pos)
      flash.quaternion.copy(flashDirection ?? eye.quaternion)
      flash.updateMatrixWorld()
      u.uFlash.value.copy(flash.position)
      u.uBeamMatrix.value.multiplyMatrices(flash.projectionMatrix, flash.matrixWorldInverse)
      // Flat transfers and the water itself cannot cast visible beam shadows.
      for (const b of this.batches)
        if (
          (street &&
            ((d < 3 && b.zone === 5 && !['cement', 'plain', 'metal'].includes(b.material)) ||
              (d > 14 && b.zone === 0))) ||
          (street && b.material === 'glass') ||
          [
            'wares',
            'sundries',
            'rooms',
            'blessings',
            'paper',
            'residence',
            'floor',
            'signs',
            'wet',
            'asphalt',
            'street',
            'roadend',
            'flats',
            'shelves',
            'crt',
          ].includes(b.material) ||
          (b.motion && ['fixedHooks', 'spare', 'needle', 'lever', 'string', 'fan'].includes(b.motion)) ||
          (b.motion?.startsWith('hang') && b.material === 'metal')
        )
          b.mesh.visible = false
      scene.overrideMaterial = this.depthMaterial
      gl.setRenderTarget(this.shadow)
      this.trim(flash, street)
      gl.render(scene, flash)
      scene.overrideMaterial = null
      showZones()
    }
    if (!inHouse) {
      reflection.copy(eye, false)
      reflection.matrixWorld.multiplyMatrices(mirrorY, eye.matrixWorld).multiply(mirrorY)
      if (d > 31.93) reflection.matrixWorld.elements[13] += 2 * storey
      reflection.matrixWorld.decompose(reflection.position, reflection.quaternion, reflection.scale)
      // Keep only objects above the water in the reflection pass.
      for (const b of this.batches)
        if (
          (street &&
            ((b.zone === 5 &&
              d < 6 &&
              !['cement', 'signs', 'plain', 'wing', 'market'].includes(b.material)) ||
              (b.zone === 0 && d > 9) ||
              (b.zone === 1 && d > 17.5))) ||
          (street &&
            b.zone < 6 &&
            ['crt', 'rooms', 'residence', 'shelves', 'glass', 'porcelain'].includes(b.material)) ||
          (b.zone < 6 &&
            (['wares', 'sundries', 'blessings', 'paper'].includes(b.material) ||
              b.motion === 'fan' ||
              (b.motion?.startsWith('hang') && b.material === 'metal'))) ||
          (b.motion && ['fixedHooks', 'spare', 'needle', 'lever', 'string'].includes(b.motion)) ||
          b.material === 'wet' ||
          b.material === 'asphalt' ||
          b.material === 'floor' ||
          (d > 31.93 && b.zone < 6) ||
          (b.zone === 10 && (b.material === 'cement' || b.motion === 'planks')) ||
          b.motion === 'pail' ||
          (b.zone === 9 && pos.x < 7.91)
        )
          b.mesh.visible = false
      this.scene.background = this.backdrop
        .copy(d > 31.93 ? this.interiors : this.sky)
        .lerp(this.unlit, stairs)
      gl.setRenderTarget(this.water)
      this.trim(reflection, street)
      gl.render(scene, reflection)
      this.scene.background = this.backdrop.copy(this.sky).lerp(this.unlit, stairs)
      showZones()
      this.trim(eye, street)
      // Small decals and moving hardware are subpixel behind the ribbed PVC and running tap.
      if (d > 9 && d < 28) {
        for (const b of this.batches)
          if (
            b.zone < 6 &&
            ((b.zone !== 5 &&
              (b.zone !== (pos.z < -18 ? 2 : 3) ||
                !['cement', 'plain', 'stucco', 'metal', 'signs', 'rust'].includes(b.material))) ||
              b.material === 'glass' ||
              ['wares', 'sundries', 'paper', 'blessings'].includes(b.material) ||
              ['fan', 'lever', 'string', 'needle', 'fixedHooks', 'spare'].includes(b.motion ?? '') ||
              (b.motion?.startsWith('hang') && b.material === 'metal'))
          )
            b.mesh.visible = false
        this.market.transmit(gl, scene, eye, time)
        showZones()
      } else this.market.transmit(gl, scene, eye, time)
      this.secondary(false)
      this.trim(eye)
    } else {
      this.scene.background = this.interiors
      this.trim(eye)
    }
    // Draw a genuinely different point of view behind the boards. Hide
    // the aperture during this pass and restore the outage on the far side.
    if (!bway.supper && power.sewing.peek > 0 && pos.x > 39.35 && Math.sin(eye.rotation.y) < 0.57) {
      const dark = u.uBridge.value.y
      u.uBridge.value.y = 0
      u.uLamp.value = 0
      for (const b of this.batches) b.mesh.visible = b.zone === 7 && b.motion !== 'pail'
      this.loft.render204(gl, scene, eye, power.sewing)
      u.uBridge.value.y = dark
      u.uLamp.value = light
      showZones()
    }
    this.loft.update(eye, power.sewing, time)
    this.weather.group.visible = exterior
    this.atmosphere.mainPass = pos.x < 7.86
    if (bway.supper) {
      this.loft.group.visible = pos.x < 44.71 && pos.z < -38.63
      this.dinner.update(gl, eye, power.meal, time, light)
    }
    this.optics.begin(
      eye,
      this.color,
      this.quality > 1 && !u.uLens.value && !bway.supper && !this.reducedFlicker,
    )
    gl.setRenderTarget(this.color)
    if (!this.vermin.mesh.parent) scene.add(this.vermin.mesh)
    if (d < 30) this.vermin.update(eye, time, light)
    if (!this.can.parent) scene.add(this.can)
    this.can.visible = Math.abs(pos.z + 8.63) < 4.2 && Math.abs(pos.x) < 2
    const roll = this.market.street.roll
    this.can.position.set(
      -0.21 - roll * 0.21,
      0.036 + 0.014 * Math.abs(Math.sin(roll * 13)) * (1 - roll),
      -8.63 - roll * 0.72,
    )
    this.can.rotation.set(-roll * 22, 0.28, Math.PI / 2, 'YXZ')
    gl.render(scene, eye)
    this.can.visible = false
    this.vermin.mesh.visible = false
    this.market.lastWorker(gl, eye, time)
    if (bway.supper) this.dinner.drawHand(gl, eye)
    else this.loft.drawHand(gl, eye, power.sewing)
    u.uScreen.value = this.optics.end(gl, eye, this.color)
    this.present()
  }
  private present() {
    this.common.uCameraMode.value.set(
      this.optics.body ? 1 : 0,
      this.quality === 1 ? 0 : 1,
      this.reducedFlicker ? 0 : 1,
      this.quality >= 0.8 ? 1 : 0,
    )
    this.gl.setRenderTarget(null)
    this.screen.render(this.gl)
    this.optics.save(this.gl)
  }
}
