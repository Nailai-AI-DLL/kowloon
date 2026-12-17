import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
// Draw only in the main street pass. Local +X is the direction of travel.
export class Vermin {
  private sites = [
    [-0.54, -6.384],
    [0.55, -8.15],
    [-0.49, -24.048],
    [-0.58, -24.17],
  ]
  private startled = this.sites.map(() => Infinity)
  private dir = new T.Vector3()
  private v = new T.Vector3()
  private pose = new T.Object3D()
  readonly mesh: T.InstancedMesh
  constructor() {
    const pieces: T.BufferGeometry[] = [new T.SphereGeometry(0.5, 8, 5).scale(0.05, 0.014, 0.023)]
    for (const side of [-1, 1]) {
      for (const i of [-1, 0, 1, 2]) {
        const feeler = i === 2
        pieces.push(
          new T.BoxGeometry(0.0018, 0.0018, feeler ? 0.036 : 0.024)
            .rotateY(side * (feeler ? 1.1 : i * 0.65))
            .translate(feeler ? 0.036 : i * 0.015, -0.004, side * 0.012),
        )
      }
    }
    this.mesh = new T.InstancedMesh(
      mergeGeometries(pieces),
      new T.MeshBasicMaterial({ color: 0x251609 }),
      this.sites.length,
    )
    this.mesh.frustumCulled = false
    this.mesh.visible = false
  }
  reset() {
    this.startled.fill(Infinity)
  }
  update(camera: T.PerspectiveCamera, t: number, light: number) {
    const p = camera.position,
      m = this.mesh
    m.count = 0
    camera.getWorldDirection(this.dir)
    this.sites.forEach(([x, z], i) => {
      if (Math.abs(p.z - z) > 4 || Math.abs(p.x) > 2) return
      const d = this.v.set(x, 0.012, z).sub(p)
      if (
        light > 0.25 &&
        d.lengthSq() < 10 &&
        d.normalize().dot(this.dir) > 0.94 &&
        this.startled[i] === Infinity
      )
        this.startled[i] = t + 0.09 + i * 0.05
      const a = Math.max(0, t - this.startled[i])
      if (a > 0.67) return
      const s = Math.sign(x)
      this.pose.position.set(x + s * a * 0.92, 0.011, z - 0.28 * a + 0.017 * Math.sin(a * 44))
      this.pose.rotation.y = (s < 0 ? Math.PI : 0) + s * (0.29 + 0.21 * Math.sin(a * 34))
      this.pose.updateMatrix()
      m.setMatrixAt(m.count++, this.pose.matrix)
    })
    m.visible = m.count > 0
    if (m.visible) m.instanceMatrix.needsUpdate = true
  }
}
