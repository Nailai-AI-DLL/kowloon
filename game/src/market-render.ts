import { residentGLSL } from './figure/projection'
import * as T from 'three'
import { curtainWidth, railY, railZ, rack, wing, type XYZ } from './plan'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export function initialPose() {
  return { power: 1, flow: 1, needle: 0, open: 0, pull: 0, glimpse: 0 }
}
export type MarketPose = ReturnType<typeof initialPose>

const plasticVertex = /*glsl*/ `
  attribute float strip;
  varying vec2 vUv;
  varying float vIndex;
  varying vec3 vWorld;
  uniform float t,open;
  void main(){
    vec3 p=position;
    float h=1.-uv.y;
    float dir=sign(strip);
    float sweep=1.-abs(strip)/6.;
    float sway=sin(t*2.72+strip*.82+h*4.)*.035+cos(t*1.54+strip)*.017;
    float arch=smoothstep(0.,.47,h);
    p.x+=dir*open*arch*(.072+.475*sweep)+sway*h*h*.337;
    p.y+=open*arch*.083*sweep;
    p.z+=.008*sin(uv.x*9.+strip*7.2)+.016*cos(strip*4.4)+h*h*sway+
         open*arch*dir*(.077*sin(strip*2.+h*4.)+.062);
    vWorld=p;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    vUv=uv;
    vIndex=strip;
  }
`
const plasticFragment = /*glsl*/ `
  varying vec2 vUv;
  varying float vIndex;
  varying vec3 vWorld;
  uniform vec2 size;
  uniform sampler2D backdrop,stain;
  ${residentGLSL}
  uniform float power,torch,glimpse;
  float sq(float a){return a*a;}
  void main(){
    vec2 uv=gl_FragCoord.xy/size;
    vec2 q=vUv;
    float k=vIndex;
    float grain=texture2D(stain,vec2(q.x*.212+k*.61,q.y*2.37)).r;
    float film=texture2D(stain,vec2(q.x*.61+k*.347,q.y*.4)).g;
    float scratch=texture2D(stain,vec2(q.x*1.32+k*.147,q.y*.057)).r;
    vec2 edge=abs(q-.5);
    float rim=smoothstep(.444,.5,edge.x);
    float wrinkle=sin(9.27*q.x-1.87*q.y+k*.477);
    vec2 distortion=vec2(wrinkle*.006+(film-.3)*.011+sin(k*8.74)*.003,
                       .001+grain*.009+sin(k*7.21)*.007);
    float fog=1.-smoothstep(3.,8.,distance(vWorld,cameraPosition));
    vec3 bg=textureLod(backdrop,clamp(uv+distortion,vec2(.002),vec2(.998)),.54+1.95*abs(grain-.35)+.62*rim).rgb;
    vec3 through=bg*mix(vec3(.196,.143,.096),vec3(.912,.752,.402),smoothstep(.016,.48,film));
    // Behind the dirty vinyl, a shape recedes along the aisle.
    vec3 eyeRay=vWorld-cameraPosition;
    vec2 behind=vWorld.xy+eyeRay.xy*.31/max(.17,-eyeRay.z);
    float x=behind.x-1.77+(1.-glimpse)*.537+(grain-.24)*.087+wrinkle*.016;
    float y=behind.y;
    float shade=resident(vec2(x*.89,y),0.,-1.,.014)*glimpse*
                smoothstep(.01,.16,-eyeRay.z)*(.13+.87*smoothstep(.035,1.31,y));
    float glare=pow(max(.01,wrinkle),6.)*.164+rim*.11+.016;
    vec3 sheen=vec3(.017,.038,.036)+vec3(.34,.074,.025)*power;
    float ray=length(uv-.5);
    float spot=torch*exp(-sq(ray*5.45))*smoothstep(-3.,1.,3.86-distance(cameraPosition,vWorld));
    vec3 filmColor=through+
       (sheen+vec3(1.,.82,.48)*spot)*(glare+scratch*.17+grain*.062)
       +vec3(.028,.018,.008)*(1.-q.y+.13)+rim*vec3(.032,.043,.027);
    // Backlight through vinyl scatters, with only the wet ridges retaining glare.
    float spill=exp(-sq((y-1.52)*1.84)-sq(x*1.36))*glimpse;
    filmColor+=vec3(.026,.064,.042)*spill;
    filmColor*=1.-shade*(1.-.18*rim-.12*spot);
    gl_FragColor=vec4(mix(vec3(.08,.043,.025),filmColor,.22+.78*fog),.944);
  }
`
const streamVertex = /*glsl*/ `
  varying vec2 vUv;
  uniform float t,flow;
  void main(){
    vec3 p=position;
    float f=1.-uv.y;
    p.xz*=max(.014,flow)*(.84+.106*sin(f*25.-t*23.)+.085*sin(t*34.+f*69.));
    p.x+=f*.002*sin(f*22.-t*14.);
    p.y-=(1.-flow)*.38;
    vUv=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }
`
const streamFragment = /*glsl*/ `
  varying vec2 vUv;
  uniform float t,flow,power,torch;
  void main(){
    float beam=pow(.5+.5*sin(vUv.x*24.+sin(vUv.y*32.+t*31.)),4.);
    float sheen=.3+.38*sin(vUv.y*66.+t*53.)+.28*sin(vUv.y*84.+t*63.);
    gl_FragColor=vec4(vec3(.131,.216,.245)*(beam+.23)+vec3(1.,.548,.218)*power*(beam+.251*sheen)+vec3(torch*.23),flow*.641);
  }
`
const bowlFragment = /*glsl*/ `
  varying vec2 vUv;
  uniform float t,flow,power,torch;
  void main(){
    vec2 pos=vUv-.5;
    float d=length(pos);
    float s=sin(pos.x*57.-sin(t*6.)+pos.y*25.)*sin(pos.y*39.+t*3.);
    float wave=sin(68.*d-17.*t+s)*exp(-d*6.)*flow;
    float caustic=pow(.5+.5*sin(pos.x*15.+wave*13.+.2*sin(t*3.12)),8.);
    float foam=exp(-35.*d)*flow*(.9+.3*sin(81.*t));
    vec3 surface=vec3(.038,.086,.081)*(.75+caustic)+vec3(.55,.129,.06)*power*(.146+caustic*.48)+vec3(.055*wave+.26*foam+.096*torch+.012*s);
    gl_FragColor=vec4(max(surface,vec3(.001)),1.);
  }
`
export class MarketRender {
  pose = initialPose()
  screen: T.WebGLRenderTarget
  private focus = new T.Vector3(...wing.curtain)
  private curtainBox = new T.Box3(new T.Vector3(1.1, 0, -18.5), new T.Vector3(2.59, 2.25, -18.112))
  private visible = new T.Frustum()
  private glass: T.Mesh
  private group = new T.Group()
  private stream: T.Mesh
  private flies: T.Points
  private waterDrops: T.Points
  private items = new Map<string, T.Mesh[]>()
  assignResidents(texture: T.Texture) {
    this.u.uResidents.value = texture
  }
  private u = {
    uResidents: { value: null as T.Texture | null },
    backdrop: { value: null as T.Texture | null },
    stain: { value: null as T.Texture | null },
    size: { value: new T.Vector2() },
    t: { value: 0 },
    open: { value: 0 },
    flow: { value: 1 },
    power: { value: 1 },
    torch: { value: 0 },
    glimpse: { value: 0 },
  }
  private shift = new T.Matrix4()
  private quat = new T.Quaternion()
  private pivot = new T.Vector3()
  private euler = new T.Euler()
  private transform = new T.Matrix4()
  private unit = new T.Vector3(1, 1, 1)
  constructor(scene: T.Scene, type: T.TextureDataType) {
    this.screen = new T.WebGLRenderTarget(1, 1, {
      type,
      generateMipmaps: true,
      minFilter: T.LinearMipmapLinearFilter,
    })
    this.u.backdrop.value = this.screen.texture
    const strips: T.BufferGeometry[] = []
    for (let i = 0; i < 10; i++) {
      const strip = i - 4.5
      const h = 2.143 - 0.013 * Math.sin(i * 1.8)
      const g = new T.PlaneGeometry(curtainWidth / 10 + 0.008, h, 7, 18)
      g.translate(wing.curtain[0] + (strip * curtainWidth) / 10, 2.213 - h * 0.5, wing.curtain[2])
      g.setAttribute(
        'strip',
        new T.Float32BufferAttribute(new Float32Array(g.getAttribute('position').count).fill(strip), 1),
      )
      strips.push(g)
    }
    this.glass = new T.Mesh(
      mergeGeometries(strips),
      new T.ShaderMaterial({
        vertexShader: plasticVertex,
        fragmentShader: plasticFragment,
        side: T.DoubleSide,
        uniforms: this.u,
        transparent: true,
        depthWrite: true,
        forceSinglePass: true,
      }),
    )
    this.glass.frustumCulled = false
    strips.forEach(g => g.dispose())
    this.stream = new T.Mesh(
      new T.CylinderGeometry(0.014, 0.009, 0.33, 11, 39, true),
      new T.ShaderMaterial({
        uniforms: this.u,
        vertexShader: streamVertex,
        fragmentShader: streamFragment,
        transparent: true,
        depthWrite: false,
      }),
    )
    this.stream.position.set(wing.water[0], 0.901, wing.water[2])
    const pool = new T.Mesh(
      new T.CircleGeometry(0.225, 40),
      new T.ShaderMaterial({
        uniforms: this.u,
        vertexShader:
          'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: bowlFragment,
      }),
    )
    pool.position.set(1.287, 0.752, -15.56)
    pool.rotation.x = -Math.PI / 2
    const dots = (n: number, color: number, size: number) => {
      const g = new T.BufferGeometry()
      g.setAttribute(
        'position',
        new T.Float32BufferAttribute(new Float32Array(n * 3), 3).setUsage(T.DynamicDrawUsage),
      )
      const points = new T.Points(g, new T.PointsMaterial({ color, size, sizeAttenuation: true }))
      points.frustumCulled = false
      return points
    }
    this.flies = dots(11, 0x190d0a, 0.008)
    this.waterDrops = dots(18, 0xdabaaa, 0.005)
    this.group.add(this.stream, pool, this.flies, this.waterDrops)
    scene.add(this.group, this.glass)
    this.glass.visible = false
  }
  assignDust(t: T.Texture) {
    this.u.stain.value = t
  }
  bind(name: string, mesh: T.Mesh) {
    if (!this.items.has(name)) this.items.set(name, [])
    this.items.get(name)!.push(mesh)
  }
  resize(w: number, h: number) {
    this.screen.setSize(Math.max(2, Math.floor(w * 0.41)), Math.max(2, Math.floor(h * 0.41)))
    this.u.size.value.set(w, h)
  }
  private move(name: string, p: XYZ, rx = 0, ry = 0, rz = 0, lift = 0) {
    this.pivot.set(p[0], p[1] + lift, p[2])
    this.quat.setFromEuler(this.euler.set(rx, ry, rz))
    this.transform.compose(this.pivot, this.quat, this.unit)
    this.transform.multiply(this.shift.makeTranslation(-p[0], -p[1], -p[2]))
    const parts = this.items.get(name)
    if (!parts) return
    for (const m of parts) {
      m.matrix.copy(this.transform)
      m.matrixWorldNeedsUpdate = true
    }
  }
  update(t: number, torch: number, depth: number) {
    this.glass.visible = false
    this.group.visible = depth > 5 && depth < 26
    if (!this.group.visible) return
    const { power, flow, needle, open, pull, glimpse } = this.pose
    this.u.t.value = t
    this.u.open.value = open
    this.u.flow.value = flow
    this.u.power.value = power
    this.u.torch.value = torch
    this.u.glimpse.value = glimpse
    this.stream.visible = flow > 0.019
    this.waterDrops.visible = flow > 0.065
    this.move(
      'bigLamp',
      wing.bigLamp,
      0.024 * Math.sin(3.27 * t),
      0,
      0.065 * Math.sin(3.44 * t) + 0.032 * pull,
    )
    this.move(
      'littleLamp',
      wing.littleLamp,
      0.043 * Math.sin(3.41 * t + 0.27),
      0,
      0.036 * Math.sin(3.64 * t) + 0.108 * pull,
    )
    this.move('lever', wing.tap, 0, (1 - flow) * 2.516, 0)
    this.move('needle', wing.scale, 0, 0, -needle * 3.476 + 0.01 * Math.sin(t * 4))
    this.move('pan', wing.scale, 0, 0, 0.02 * Math.sin(t * 2.36), -needle * 0.043)
    this.move(
      'string',
      [wing.cord[0], 2.18, wing.cord[2]],
      0.026 * Math.cos(t * 3.1),
      0,
      0.043 * Math.sin(t * 3.86) - 0.102 * pull,
      -pull * 0.093,
    )
    this.move('fan', wing.fan, 0, 0, t * -6.37 + 0.15 * Math.sin(6.271 * t))
    for (let i = 0; i < rack.length; i++)
      this.move(
        'hang' + i,
        [rack[i], railY, railZ],
        0.051 * Math.sin(3.6 * t + i * 0.53),
        0.076 * Math.sin(t * 1.312 + 2 * i),
        0.036 * Math.cos(t * 4.09 + i * 0.9),
      )
    const p = this.flies.geometry.getAttribute('position')
    for (let i = 0; i < p.count; i++)
      p.setXYZ(
        i,
        0.179 + 0.497 * Math.sin(4 * i + 3.2 * t) + 0.041 * Math.sin(23 * t + i),
        1.326 + 0.205 * Math.sin(2.121 * t + i * 2.834) + 0.048 * Math.cos(t * 15 + i),
        -15.882 + 0.285 * Math.sin(2 * t + i * 7.3) + 0.12 * Math.cos(t * 4.3 + i * 3.11),
      )
    p.needsUpdate = true
    const b = this.waterDrops.geometry.getAttribute('position')
    for (let i = 0; i < b.count; i++) {
      const f = (t * 6.3 + i * 0.141) % 1
      b.setXYZ(
        i,
        1.28 + 0.095 * f * Math.sin(i * 3.64),
        0.754 + flow * 0.287 * f * (1 - f),
        -15.553 + 0.115 * f * Math.cos(i * 3.64),
      )
    }
    b.needsUpdate = true
  }
  // Render the shop behind the strips before adding the refractive surface.
  transmit(gl: T.WebGLRenderer, scene: T.Scene, camera: T.Camera) {
    if (!this.group.visible || camera.position.distanceToSquared(this.focus) > 93) return
    this.visible.setFromProjectionMatrix(
      this.transform.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    )
    if (!this.visible.intersectsBox(this.curtainBox)) return
    gl.setRenderTarget(this.screen)
    gl.render(scene, camera)
    this.glass.visible = true
  }
}
