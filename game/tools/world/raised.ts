// Trace the existing sign masters at build time. No extra runtime textures or fonts.
import sharp from 'sharp'
import { ShapePath, ExtrudeGeometry, Vector2 } from 'three'
import { detail, box, mesh, plain, sides, rod, mat, panel, rand } from './geometry'
type Name = 'grocer' | 'wing' | 'dentist'
const templates = new Map<Name, ExtrudeGeometry>()
function simplify(p: Vector2[], eps: number): Vector2[] {
  const a = p[0],
    b = p[p.length - 1],
    d = b.clone().sub(a)
  let max = eps,
    k = 0
  for (let i = 1; i < p.length - 1; i++) {
    const diff = p[i].clone().sub(a)
    const len = diff.addScaledVector(d, -Math.min(1, Math.max(0, d.dot(diff) / (d.lengthSq() || 1)))).length()
    if (len > max) {
      max = len
      k = i
    }
  }
  return k ? [...simplify(p.slice(0, k + 1), eps).slice(0, -1), ...simplify(p.slice(k), eps)] : [a, b]
}
export async function traceLetters() {
  for (const name of ['grocer', 'dentist', 'wing'] as const) {
    const wing = name === 'wing',
      cream = name === 'dentist'
    const left = wing ? 2 : 1140,
      top = cream ? 240 : 2,
      width = wing ? 2044 : 906,
      height = wing ? 344 : cream ? 228 : 234
    const data = await sharp('public/photographs/' + (wing ? 'wing' : 'signs') + '.webp')
      .extract({ left, top, width, height })
      .removeAlpha()
      .raw()
      .toBuffer()
    const stride = width + 1,
      edges = new Map<number, number[]>()
    function edge(a: number, b: number) {
      const rev = edges.get(b),
        i = rev?.indexOf(a) ?? -1
      if (rev && i >= 0) {
        rev.splice(i, 1)
        if (!rev.length) edges.delete(b)
        return
      }
      if (!edges.has(a)) edges.set(a, [])
      edges.get(a)!.push(b)
    }
    for (let y = 24; y < (wing ? 260 : 156); y++)
      for (let x = wing ? 358 : 30; x < (wing ? 1760 : width - 30); x++) {
        const i = (y * width + x) * 3
        if (cream ? data[i] < 165 : data[i] - data[i + 1] < 108) continue
        const a = y * stride + x
        edge(a, a + 1)
        edge(a + 1, a + 1 + stride)
        edge(a + 1 + stride, a + stride)
        edge(a + stride, a)
      }
    const path = new ShapePath()
    for (const start of edges.keys()) {
      while (edges.has(start)) {
        const ring: Vector2[] = []
        let a = start
        do {
          ring.push(new Vector2(a % stride, Math.floor(a / stride)))
          const next = edges.get(a)!
          const b = next.pop()!
          if (!next.length) edges.delete(a)
          a = b
        } while (a !== start)
        if (ring.length < 12) continue
        const loop = simplify([...ring, ring[0]], wing ? 2.4 : 1.2)
        if (loop.length < 4) continue
        for (const [i, p] of loop.entries())
          path[i ? 'lineTo' : 'moveTo'](p.x / width - 0.5, 0.5 - p.y / height)
      }
    }
    const shapes = path.toShapes()
    if (!shapes.length) throw Error(name)
    templates.set(name, new ExtrudeGeometry(shapes, { depth: 1, bevelEnabled: false }))
  }
}
const trim = mat('metal', 0xbeb5a2, 0.68, 0.68),
  dark = plain(0x2c241c),
  rust = mat('rust', 0x825133, 0.4)
export function raised(name: Name, w: number, h: number, z: number) {
  detail(873, () => {
    const g = templates.get(name)!.clone()
    g.scale(w, h, name === 'wing' ? 0.011 : 0.006)
    mesh(
      { ...plain(name === 'dentist' ? 0xffe1a8 : 0xc52b16, 0.61), glow: name === 'dentist' ? 0.21 : 0.1 },
      g,
      [0, 0, z],
    )
    // Brittle adhesive left where an old sticker peeled off below the lettering.
    const glue = plain(name === 'dentist' ? 0x584f39 : 0xaa8553, 0.03)
    for (let j = 0; j < 17; j++) {
      const x = (name === 'wing' ? -0.38 : 0.39) * w + rand(-0.055, 0.055)
      panel(glue, [x, -h * 0.322 + rand(-0.024, 0.024), z + 0.002], rand(0.004, 0.022), rand(0.003, 0.009))
    }
    for (const s of sides) {
      box(trim, [0, s * (h / 2 - 0.004), z + 0.008], w + 0.025, 0.024, 0.029)
      box(dark, [0, s * (h / 2 - 0.019), z + 0.002], w, 0.005, 0.004)
      box(trim, [s * (w / 2 - 0.005), 0, z + 0.008], 0.024, h, 0.027)
      for (const t of sides) {
        const x = s * (w / 2 - 0.06),
          y = t * (h / 2 - 0.016)
        box(rust, [x, y, z + 0.023], 0.098, 0.031, 0.006)
        for (const dx of [-0.028, 0.028]) {
          rod(trim, [x + dx, y, z + 0.026], [x + dx, y, z + 0.031], 0.009, 0.008, 8)
          box(dark, [x + dx, y, z + 0.032], 0.011, 0.002, 0.001)
        }
      }
      for (const x of [-0.28, 0.22]) {
        box(dark, [x * w, (s * h) / 2, z + 0.012], 0.006, 0.026, 0.026)
        box(trim, [x * w + 0.009, (s * h) / 2, z + 0.013], 0.01, 0.027, 0.026)
      }
    }
  })
}
