import { traceLetters } from './raised'
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { gzipSync } from 'node:zlib'
import sharp from 'sharp'
import { batches, charts, lights, solids } from './geometry'
import type { Layout } from '../../src/level'
import { slices } from './slices'
import { build } from './alley'

await traceLetters()
build()
mkdirSync('public/scene', { recursive: true })
const target = 'public/scene/'
charts.sort((a, b) => b.h - a.h)
function pack(size: number) {
  let x = 1,
    y = 1,
    dy = 0
  for (const c of charts) {
    if (x + c.w + 1 > size) {
      x = 1
      y += dy
      dy = 0
    }
    if (y + c.h + 1 > size) return false
    c.x = x
    c.y = y
    const u = (x + 0.5) / size,
      v = (y + 0.5) / size,
      du = (c.w - 1) / size,
      dv = (c.h - 1) / size
    c.pts.forEach((pt, i) => {
      pt.lightU = u + (i === 1 || i === 2 ? du : 0)
      pt.lightV = v + (i > 1 ? dv : 0)
    })
    x += c.w + 2
    dy = Math.max(dy, c.h + 2)
  }
  return true
}
const size = [1536, 2048, 2560, 3072, 3584, 4096].find(pack)!
if (!size) throw Error('Light atlas overflow')
const all = Array.from(batches.values())
const vertices = all.flatMap(b => b.verts)
const triangles: number[] = []
for (const { verts, inds } of all) {
  for (let i = 0; i < inds.length; i += 3) {
    const m = verts[inds[i]].m
    if (m.shadow === false || m.glow) continue
    for (let j = 0; j < 3; j++) {
      const p = verts[inds[i + j]].p
      triangles.push(p.x, p.y, p.z)
    }
  }
}
const header = new Uint32Array([size, triangles.length / 9, lights.length, vertices.length, charts.length])
console.log('Atlas, casters, lights, vertices, islands:', header, 'batches', all.length)
const samples = new Float32Array(vertices.length * 6)
vertices.forEach((pt, i) => {
  if (pt.lightU > 0 || (pt.m.glow ?? 0) >= 1) return
  pt.p.toArray(samples, i * 6)
  pt.n.toArray(samples, i * 6 + 3)
})
const engineInput = [
  header,
  new Float32Array(triangles),
  new Float32Array(lights.flatMap(l => [...l.pos, ...l.color, ...l.extent, l.radius, l.circuit || 0])),
  samples,
  new Float32Array(
    charts.flatMap(c => [...c.a.toArray(), ...c.b.toArray(), ...c.c.toArray(), c.w, c.h, c.x, c.y]),
  ),
]
writeFileSync('.cache/bake.bin', Buffer.concat(engineInput.map(arr => Buffer.from(arr.buffer))))
execFileSync('.cache/bake', [process.env.SAMPLES || '8'], { stdio: 'inherit' })
const lit = readFileSync('.cache/samples.bin')
const switched = readFileSync('.cache/switched.bin')
const info: Layout = { batches: [], solids, fixtures: lights }
const chunks: Buffer[] = []
let idx = 0
for (const { tex, zone, motion, verts, inds } of all) {
  const count = verts.length
  info.batches.push({ material: tex, zone, motion, vertices: count, indices: inds.length })
  const pos = new Float32Array(count * 3),
    uv = new Float32Array(count * 2),
    lm = new Uint16Array(count * 2)
  const spill = new Uint8Array(count * 4)
  const normal = new Int8Array(count * 3),
    light = new Uint8Array(count * 4),
    color = new Uint8Array(count * 4)
  for (const [i, pt] of verts.entries()) {
    const { m, p, n } = pt
    p.toArray(pos, i * 3)
    uv.set([pt.u, pt.t], i * 2)
    lm.set([Math.round(pt.lightU * 65535), Math.round(pt.lightV * 65535)], i * 2)
    normal.set([Math.round(n.x * 127), Math.round(n.y * 127), Math.round(n.z * 127)], i * 3)
    spill.set([switched[idx], switched[idx + 1], switched[idx + 2], 0], i * 4)
    light.set([lit[idx++], lit[idx++], lit[idx++], Math.round((m.spec ?? 0) * 255)], i * 4)
    color.set([m.color >> 16, m.color >> 8, m.color, Math.round((m.glow ?? 0) * 16)], i * 4)
  }
  chunks.push(...[pos, uv, lm, normal, light, color, spill].map(a => Buffer.from(a.buffer)))
  const ids = new Uint32Array(inds)
  if (zone < 6 && !motion && ids.length >= 3000)
    info.batches[info.batches.length - 1].slices = slices(pos, ids)
  chunks.push(Buffer.alloc(count % 4), Buffer.from(ids.buffer))
}
const raw = Buffer.concat(chunks)
const buf = gzipSync(raw, { level: 7 })
writeFileSync(target + 'alley.bin', buf)
writeFileSync(target + 'alley.json', JSON.stringify(info))
console.log('Geometry:', (raw.length / 1e6).toFixed(1), 'MB / gzip:', (buf.length / 1e6).toFixed(1), 'MB')
await sharp(readFileSync('.cache/atlas.bin'), { raw: { channels: 3, width: size, height: size } })
  .webp({ quality: 96, smartSubsample: true })
  .toFile(target + 'lightmap.webp')
await sharp(readFileSync('.cache/second.bin'), { raw: { channels: 3, width: size, height: size } })
  .webp({ quality: 96, smartSubsample: true })
  .toFile(target + 'market-light.webp')
