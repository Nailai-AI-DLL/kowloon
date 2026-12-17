import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { fullscreenVertex } from './surfaces'

// Accumulate only during a locked view. Reject changed pixels, including moving actors.
export class Optics {
  effects = new T.Vector2(1, 1)
  body = false
  auto = false
  scale = 1
  photo = false
  private ema = 17
  private frames = 0
  private last = new T.Matrix4()
  private index = 0
  private phase = 0
  private history: T.WebGLRenderTarget[] = []
  private params = {
    current: { value: null as T.Texture | null },
    previous: { value: null as T.Texture | null },
    blend: { value: 0 },
  }
  private resolve = new FullScreenQuad(
    new T.ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      uniforms: this.params,
      vertexShader: fullscreenVertex,
      fragmentShader: `
    varying vec2 vUv;
    uniform sampler2D current,previous;
    uniform float blend;
    void main(){
      vec3 now=texture2D(current,vUv).rgb;
      vec3 past=texture2D(previous,vUv).rgb;
      float trust=1.-smoothstep(.04,.32,length(now-past));
      gl_FragColor=vec4(mix(now,past,trust*blend),1.);
    }`,
    }),
  )
  adapt(dt: number) {
    if (!this.auto) return false
    this.ema += 0.055 * (dt * 1000 - this.ema)
    if (++this.frames < 150) return false
    this.frames = 0
    const next = T.MathUtils.clamp(this.scale + (this.ema > 26 ? -0.1 : this.ema < 18 ? 0.05 : 0), 0.7, 1)
    if (next === this.scale) return false
    this.scale = next
    return true
  }
  begin(eye: T.PerspectiveCamera, target: T.WebGLRenderTarget, enabled: boolean) {
    if (!enabled) {
      this.phase = 0
      for (const t of this.history) t.dispose()
      this.history = []
      return
    }
    if (!this.history.length)
      this.history = [0, 1].map(
        () =>
          new T.WebGLRenderTarget(target.width, target.height, {
            type: target.texture.type,
            depthBuffer: false,
            generateMipmaps: true,
            minFilter: T.LinearMipmapLinearFilter,
          }),
      )
    for (const t of this.history) {
      if (t.width !== target.width || t.height !== target.height) this.phase = 0
      t.setSize(target.width, target.height)
    }
    const vp = new T.Matrix4().multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse)
    if (!this.last.equals(vp)) this.phase = 0
    this.last.copy(vp)
    const j = this.phase % 4
    this.params.blend.value = Math.min(0.72, this.phase / (1 + this.phase))
    if (this.phase++ > 0) {
      eye.projectionMatrix.elements[8] += [-0.25, 0.75, -0.75, 0.25][j] / target.width
      eye.projectionMatrix.elements[9] += [-0.75, -0.25, 0.25, 0.75][j] / target.height
      eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert()
    }
  }
  end(gl: T.WebGLRenderer, eye: T.PerspectiveCamera, target: T.WebGLRenderTarget) {
    if (!this.phase) return target.texture
    eye.updateProjectionMatrix()
    this.params.current.value = target.texture
    this.params.previous.value = this.history[this.index].texture
    this.index = 1 - this.index
    gl.setRenderTarget(this.history[this.index])
    this.resolve.render(gl)
    return this.history[this.index].texture
  }
  save(gl: T.WebGLRenderer) {
    if (!this.photo) return
    this.photo = false
    const a = document.createElement('a')
    a.download = 'Kowloon-' + Date.now() + '.png'
    a.href = gl.domElement.toDataURL()
    a.click()
  }
}
