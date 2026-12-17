import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
// One dented tin, rendered only near the drain. The trigger is owned by StreetEvents.
export function streetCan() {
  const pieces: T.BufferGeometry[] = []
  function section(r: number, h: number, y: number, color: number) {
    const g = new T.CylinderGeometry(r, r, h, 14, 1, true).translate(0, y, 0)
    const v = g.attributes.position
    for (let i = 0; i < v.count; i++) {
      const x = v.getX(i),
        z = v.getZ(i)
      if (z > 0.01 && Math.abs(y) < 0.05) v.setZ(i, z * 0.73 + 0.003 * Math.sin(127 * x))
    }
    const c = new T.Color(color),
      rgb = []
    for (let j = 0; j < v.count; j++) rgb.push(c.r, c.g, c.b)
    g.setAttribute('color', new T.Float32BufferAttribute(rgb, 3))
    pieces.push(g)
  }
  section(0.033, 0.113, 0, 0x8d301a)
  for (const s of [-1, 1]) {
    section(0.034, 0.006, 0.055 * s, 0xb59d77)
    section(0.0335, 0.009, 0.031 * s, 0xba8743)
    const cap = new T.CircleGeometry(0.034, 14).rotateX((-s * Math.PI) / 2).translate(0, s * 0.058, 0)
    const rgb = []
    for (let i = 0; i < cap.attributes.position.count; i++) rgb.push(0.21, 0.17, 0.126)
    cap.setAttribute('color', new T.Float32BufferAttribute(rgb, 3))
    pieces.push(cap)
  }
  const mesh = new T.Mesh(mergeGeometries(pieces), new T.MeshBasicMaterial({ vertexColors: true }))
  mesh.visible = false
  return mesh
}
