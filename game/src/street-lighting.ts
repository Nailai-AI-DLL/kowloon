import * as T from 'three'
import type { Slice } from './level'

// Street colour and response. No gain correction during scripted blackouts.
export class NightEye {
  private t = -1
  private gain = 1
  update(t: number, x: number, z: number, forward: T.Vector3, lamp: number, circuit: number, lock: boolean) {
    const dt = t - this.t
    this.t = t
    if (lock || z < -29 || z > 2 || Math.abs(x) > 4) {
      this.gain = 1
      return 1
    }
    const shop = Math.max(0, -forward.x) * Math.exp(-0.34 * (z + 3.84) ** 2)
    const market = Math.max(0, -forward.z) * Math.exp(-0.12 * (z + 14.2) ** 2) * circuit
    const target = 1.036 - 0.112 * shop - 0.127 * market - 0.061 * lamp
    if (dt < 0 || dt > 0.25) this.gain = target
    else this.gain += (target - this.gain) * (1 - Math.exp(-dt * (target < this.gain ? 4.3 : 1.62)))
    return this.gain
  }
}

export const leaks = [
  [0.37, -3.03, 0.05],
  [-0.54, -6.384, 0.57],
  [0.49, -10.55, 0.31],
  [-0.43, -24.048, 0.02],
  [0.409, -27.86, 0.84],
  [0.693, -14.182, 0.39],
  [-2.464, -18.7, 0.68],
] as const
export const dripRate = (p: number) => 0.64 + 0.41 * ((p * 59) % 1)

export function textureLimit(path: string) {
  if (path === 'scene/market-light') return 1536
  if (path.endsWith('-nr')) return 512
  if (/^materials\/(jade|stucco|cement|road)$/.test(path)) return 1024
  if (/^photographs\/(flats|roadend)$/.test(path)) return 896
  if (path === 'photographs/ming') return 1536
  if (path === 'photographs/wing') return 1792
  return 0
}

// Collapse tiny features only in secondary passes. Reuse the same vertex buffers.
// Each slice keeps its own representatives so frustum trimming remains valid.
export function proxy(g: T.BufferGeometry, slices: Slice[] | undefined, cell: number) {
  const idx = g.index!,
    v = g.attributes.position
  const out: number[] = [],
    spans: Slice[] = []
  const lookup = new Map<number, number>()
  const remap = new Int32Array(v.count).fill(-1)
  function vertex(i: number) {
    if (remap[i] !== -1) return remap[i]
    const key =
      Math.round(v.getX(i) / cell) * 1e8 + Math.round(v.getY(i) / cell) * 1e4 + Math.round(v.getZ(i) / cell)
    const first = lookup.get(key)
    if (first === undefined) lookup.set(key, i)
    return (remap[i] = first ?? i)
  }
  for (const s of slices ?? [{ start: 0, count: idx.count, bounds: [] }]) {
    lookup.clear()
    const start = out.length
    for (let j = s.start; j < s.start + s.count; j += 3) {
      const a = vertex(idx.getX(j)),
        b = vertex(idx.getX(j + 1)),
        c = vertex(idx.getX(j + 2))
      if (a !== b && b !== c && a !== c) out.push(a, b, c)
    }
    spans.push({ ...s, start, count: out.length - start })
  }
  const reduced = new T.BufferGeometry()
  for (const [k, a] of Object.entries(g.attributes)) reduced.setAttribute(k, a)
  reduced.setIndex(out)
  if (!g.boundingSphere) g.computeBoundingSphere()
  reduced.boundingSphere = g.boundingSphere
  return { reduced, spans }
}
