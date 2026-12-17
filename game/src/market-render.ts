import { StreetEvents } from './street-events'
import { silhouette, puppet } from './figure/actor'
import { residentGLSL } from './figure/projection'
import * as T from 'three'
import { curtainWidth, cutLengths, railY, railZ, rack, wing, type XYZ } from './plan'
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
    float glare=pow(max(.01,wrinkle),6.)*.135+rim*.16+.011+.035*smoothstep(.32,.5,film);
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
 varying vec3 ray,n;
 uniform float t,flow;
 void main(){
   float h=1.-uv.y;
   vec3 p=position;
   float pulse=sin(h*42.-t*32.)+.4*sin(h*82.-t*55.);
   p.xz*=sqrt(flow)*(.66+.042*pulse+.03*sin(uv.x*31.4+t*17.));
   p.x+=h*h*.0028*pulse;
   p.y-=pow(1.-flow,4.)*.34;
   vUv=uv;
   vec4 w=modelMatrix*vec4(p,1.);
   ray=cameraPosition-w.xyz;
   n=mat3(modelMatrix)*normal;
   gl_Position=projectionMatrix*viewMatrix*w;
 }
`
const streamFragment = /*glsl*/ `
 varying vec2 vUv;
 varying vec3 ray,n;
 uniform float t,flow,power,torch;
 uniform sampler2D backdrop;
 uniform vec2 size;
 void main(){
   float s=sin(73.*vUv.y+t*62.+vUv.x*9.);
   vec3 N=normalize(n+vec3(.07*s,.22*s,.11*cos(38.*vUv.y+t*32.)));
   vec3 r=reflect(-normalize(ray),N);
   float edge=pow(1.-abs(dot(normalize(ray),N)),3.);
   float glint=pow(max(0.,1.-abs(r.x+.33)),14.);
   vec3 c=vec3(.036,.068,.075)+vec3(.38,.52,.55)*(edge+glint)+vec3(1.,.33,.095)*power*pow(max(r.z,0.),8.)+torch*.16;
   vec2 screen=gl_FragCoord.xy/size;
   vec3 behind=texture2D(backdrop,screen+vec2(r.x*.012,N.y*.009)).rgb;
   c=mix(behind*vec3(.76,.92,.96),c,.13+.44*edge+.31*glint);
   gl_FragColor=vec4(c,sqrt(flow)*.94);
 }
`
const bowlFragment = /*glsl*/ `
 varying vec2 vUv;
 varying vec3 ray;
 uniform float t,flow,power,torch,age;
 uniform sampler2D stain;
 void main(){
   vec2 q=vUv-.5;
   vec2 impact=q+vec2(.023,-.023);
   float d=length(impact);
   float radius=length(q);
   float edge=smoothstep(.476,.502,radius);
   vec2 slope=vec2(0.);
   for(int i=0;i<4;i++){
     float j=float(i);
     vec2 center=impact+.041*vec2(sin(8.*j+t*3.1),cos(13.*j-t*4.7));
     float l=length(center);
     float phase=l*(64.+19.*j)-t*(16.+j*3.7);
     slope+=flow*normalize(center+.0001)*(.082*sin(phase)+.033*sin(phase*1.67))*exp(-l*5.);
   }
   float front=age-d*1.15;
   if(front>0.)slope+=normalize(impact+.0001)*.18*exp(-front*8.-d*3.)*sin(front*42.);
   slope-=normalize(q+.0001)*edge*.21;
   vec3 N=normalize(vec3(slope.x,1.,-slope.y));
   vec3 V=normalize(ray),r=reflect(-V,N);
   float fres=.035+.965*pow(1.-max(0.,dot(N,V)),4.);
   float strip=exp(-abs(r.x+.29+r.z*.21)*49.);
   vec3 sky=vec3(.18,.29,.32)*(.42+strip*3.1)+vec3(2.6,.54,.12)*power*pow(max(0.,r.y),15.);
   vec2 floorUV=q+.13*refract(-V,N,.75).xz*vec2(1.,-1.)+.48*slope;
   float mottling=texture2D(stain,floorUV*.71+.5).g*2.-.38;
   // Submerged drain, seen through the same moving normals as the basin.
   vec2 drain=floorUV-vec2(.044,-.022);
   float ring=length(drain);
   vec2 holes=mod(drain+.025,.05)-.025;
   float perforated=(1.-smoothstep(.009,.016,length(holes)))*(1.-smoothstep(.083,.09,ring));
   float wall=smoothstep(.32,.53,length(floorUV));
   vec3 bed=mix(vec3(.012,.021,.018),vec3(.078,.049,.025),wall)*(.76+.16*mottling);
   bed+=power*vec3(.048,.009,.003)*(.55+q.x);
   bed=mix(bed,vec3(.068,.061,.045)*(.71+mottling),1.-smoothstep(.105,.113,ring));
   bed*=1.-.94*perforated;
   bed+=.036*exp(-abs(ring-.111)*280.);
   bed*=.5+.5*smoothstep(.0,.146,.5-radius);
   vec2 spray=impact*1.29+slope*.043;
   float bubbles=texture2D(stain,spray+vec2(t*.12,.28)).g+texture2D(stain,spray*1.63-vec2(.1,t*.09)).r;
   float foam=flow*exp(-37.*d)*(.11+.59*smoothstep(.4,.86,bubbles));
   gl_FragColor=vec4((mix(bed,sky,fres)+foam+edge*.019)*(.26+.74*power)+torch*(.017+.073*strip),.97);
 }
`
export class MarketRender {
  street = new StreetEvents()
  resetStreet() {
    this.street = new StreetEvents()
  }
  private pass = silhouette()
  private butcher = puppet(this.pass.layer, this.pass.ink, 0)
  lastWorker(gl: T.WebGLRenderer, cam: T.PerspectiveCamera, t: number) {
    if (!this.street.owner || cam.position.z < -26) return
    this.butcher.root.position.set(this.street.rear ? 1.85 : 0.76, 0, this.street.rear ? -18.02 : -16.38)
    this.butcher.root.rotation.y = this.street.rear ? Math.PI : -0.37
    this.butcher.pose('serve', (t * 0.19) % 1)
    this.pass.draw(gl, cam, 0.74 * this.street.owner)
  }
  pose = initialPose()
  screen: T.WebGLRenderTarget
  private focus = new T.Vector3(...wing.curtain)
  private curtainBox = new T.Box3(new T.Vector3(1.1, 0, -18.5), new T.Vector3(2.59, 2.25, -18.112))
  private visible = new T.Frustum()
  private glass: T.Mesh
  private group = new T.Group()
  private mask = new T.Box3()
  private tapBox = new T.Box3()
  private tapBounds = new T.Sphere(new T.Vector3(1.28, 0.9, -15.55), 0.36)
  private rimMaterial = new T.MeshBasicMaterial({ color: 0x574436 })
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
    age: { value: 10 },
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
      new T.CylinderGeometry(0.014, 0.009, 0.33, 24, 64, true),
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
      new T.CircleGeometry(0.216, 64),
      new T.ShaderMaterial({
        uniforms: this.u,
        vertexShader:
          'varying vec2 vUv; varying vec3 ray; void main(){vUv=uv;ray=cameraPosition-(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: bowlFragment,
        transparent: true,
        depthWrite: false,
      }),
    )
    pool.position.set(1.29, 0.752, -15.543)
    pool.rotation.x = -Math.PI / 2
    const rim = new T.Mesh(new T.TorusGeometry(0.217, 0.003, 8, 64), this.rimMaterial)
    rim.position.set(1.29, 0.754, -15.543)
    rim.rotation.x = -Math.PI / 2
    this.group.add(rim)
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
    this.waterDrops = dots(42, 0x9baaa6, 0.0026)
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
  resize(w: number, h: number, quality = 1) {
    const scale = quality < 0.8 ? 0.22 : quality < 1 ? 0.28 : quality === 1 ? 0.36 : 0.48
    this.screen.setSize(Math.max(2, Math.floor(w * scale)), Math.max(2, Math.floor(h * scale)))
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
    this.rimMaterial.color.setHex(0x574436).multiplyScalar(0.21 + 0.79 * power + 0.41 * torch)
    this.u.power.value = power
    this.u.torch.value = torch
    this.u.glimpse.value = glimpse
    this.stream.visible = flow > 0.019
    const age = this.u.age.value
    this.waterDrops.visible = flow > 0.065 || age < 0.22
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
    const a = Math.max(0, t - this.street.hook)
    this.move('spare', [-0.81, railY, railZ], 0, 0, 0.49 * Math.exp(-a * 0.86) * Math.sin(a * 8.5))
    this.move(
      'needle',
      wing.scale,
      0,
      0,
      -Math.max(needle, this.street.weight) * 3.476 + 0.01 * Math.sin(t * 4),
    )
    this.move(
      'pan',
      wing.scale,
      0,
      0,
      0.02 * Math.sin(t * 2.36),
      -Math.max(needle, this.street.weight) * 0.043,
    )
    this.move(
      'string',
      [wing.cord[0], 2.18, wing.cord[2]],
      0.026 * Math.cos(t * 3.1),
      0,
      0.043 * Math.sin(t * 3.86) - 0.102 * pull,
      -pull * 0.093,
    )
    this.move('fan', wing.fan, 0, 0, t * -6.37 + 0.15 * Math.sin(6.271 * t))
    for (let i = 0; i < rack.length; i++) {
      // Different centres of mass on a common rail, with a faint draft from the fan.
      const omega = Math.sqrt(9.81 / (0.114 + cutLengths[i] * 0.54))
      const elapsed = Math.max(0, t - this.street.nudge)
      const kick =
        (this.street.nearest === i ? 0.163 : 0.019) * Math.sin(omega * elapsed) * Math.exp(-elapsed * 1.55)
      const phase = omega * t + 1.73 * i
      const air = 0.72 + 0.28 * Math.cos(0.93 * t + i)
      this.move(
        'hang' + i,
        [rack[i], railY, railZ],
        kick + 0.009 * air * Math.sin(phase),
        0.054 * Math.sin(0.34 * phase + i),
        0.027 * air * Math.cos(phase + 0.45),
      )
    }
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
      if (flow < 0.065) {
        const f = Math.max(0, age) / 0.21
        if (age < 0)
          b.setXYZ(i, 1.28, 1.066 - 0.312 * Math.pow(Math.max(0, 1 + age / 0.254), 2) + i * 0.00016, -15.553)
        else
          b.setXYZ(
            i,
            1.28 + 0.049 * f * Math.sin(i * 4),
            0.754 + (0.14 * f * (1 - f) * (i % 7)) / 7,
            -15.553 + 0.049 * f * Math.cos(i * 4),
          )
        continue
      }
      const f = (t * (4.3 + (i % 4)) + i * 0.141) % 1
      b.setXYZ(
        i,
        1.28 + 0.064 * f * Math.sin(i * 3.64),
        0.754 + flow * (0.056 + 0.019 * (i % 9)) * f * (1 - f),
        -15.553 + 0.064 * f * Math.cos(i * 3.64),
      )
    }
    b.needsUpdate = true
  }
  // Render the shop behind the strips before adding the refractive surface.
  impact(age: number) {
    this.u.age.value = age
  }
  transmit(gl: T.WebGLRenderer, scene: T.Scene, camera: T.PerspectiveCamera, time: number) {
    if (!this.group.visible || camera.position.distanceToSquared(this.focus) > 93) return
    this.visible.setFromProjectionMatrix(
      this.transform.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    )
    if (
      !this.visible.intersectsBox(this.curtainBox) &&
      !(this.stream.visible && this.visible.intersectsSphere(this.tapBounds))
    )
      return
    // Limit the backdrop pass to the screen footprint, padded for distorted taps.
    // Near-plane crossings require the full viewport.
    const mask = this.mask.makeEmpty()
    if (this.visible.intersectsBox(this.curtainBox)) mask.union(this.curtainBox)
    if (this.stream.visible && this.visible.intersectsSphere(this.tapBounds))
      mask.union(this.tapBounds.getBoundingBox(this.tapBox))
    mask.expandByScalar(0.24).applyMatrix4(this.transform)
    const { width: w, height: h } = this.screen
    const left = Math.max(0, Math.floor((mask.min.x * 0.5 + 0.43) * w)),
      bottom = Math.max(0, Math.floor((mask.min.y * 0.5 + 0.43) * h))
    this.screen.scissorTest = mask.max.z < 1 && mask.min.z > -1 && left < w && bottom < h
    this.screen.scissor.set(
      left,
      bottom,
      Math.max(1, Math.ceil((mask.max.x * 0.5 + 0.57) * w) - left),
      Math.max(1, Math.ceil((mask.max.y * 0.5 + 0.57) * h) - bottom),
    )
    const flowing = this.stream.visible
    this.stream.visible = false
    gl.setRenderTarget(this.screen)
    gl.render(scene, camera)
    if (this.street.rear) this.lastWorker(gl, camera, time)
    this.stream.visible = flowing
    this.glass.visible = true
  }
}
