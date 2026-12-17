// Keep a single index buffer and draw call for each material. Reorder only
// immutable street triangles. A bin's bounds include all three endpoints.
import type { Slice } from '../../src/level'
export function slices(pos: Float32Array, idx: Uint32Array) {
  const bins = new Map<number, { ids: number[]; box: number[] }>()
  for (let i = 0; i < idx.length; i += 3) {
    const z = Math.floor((pos[3 * idx[i] + 2] + pos[3 * idx[i + 1] + 2] + pos[3 * idx[i + 2] + 2]) / 3)
    let b = bins.get(z)
    if (!b) {
      b = { ids: [], box: [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity] }
      bins.set(z, b)
    }
    for (let j = i; j < i + 3; j++) {
      b.ids.push(idx[j])
      for (let a = 0; a < 3; a++) {
        const f = pos[3 * idx[j] + a]
        b.box[a] = Math.min(b.box[a], f)
        b.box[a + 3] = Math.max(b.box[a + 3], f)
      }
    }
  }
  const slices: Slice[] = []
  let start = 0
  for (const [, b] of [...bins].sort((a, b) => a[0] - b[0])) {
    idx.set(b.ids, start)
    slices.push({
      start,
      count: b.ids.length,
      bounds: b.box.map((v, i) => (i < 3 ? Math.floor(v * 100) - 1 : Math.ceil(v * 100) + 1) / 100),
    })
    start += b.ids.length
  }
  return slices
}
