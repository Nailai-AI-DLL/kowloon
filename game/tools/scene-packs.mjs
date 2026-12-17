// Split the web build only. The single-file edition keeps the original archive.
import fs from 'node:fs'
import { gzipSync, gunzipSync } from 'node:zlib'
const path = 'dist/scene/'
const manifest = JSON.parse(fs.readFileSync(path + 'alley.json'))
const bytes = gunzipSync(fs.readFileSync(path + 'alley.bin'))
const groups = [[], [], [], []]
let offset = 0
for (const b of manifest.batches) {
  const n = b.vertices * 39 + (b.vertices % 4) + b.indices * 4
  b.pack = b.zone < 6 ? 0 : b.zone < 8 ? 1 : b.zone < 11 ? 2 : 3
  groups[b.pack].push(bytes.subarray(offset, offset + n))
  offset += n
}
if (offset !== bytes.length) throw Error('Invalid batch offsets')
manifest.packs = groups.map((chunks, i) => {
  const name = ['street', 'flats', 'bridge', 'loft'][i] + '.bin'
  fs.writeFileSync(path + name, gzipSync(Buffer.concat(chunks)))
  return name
})
fs.writeFileSync(path + 'alley.json', JSON.stringify(manifest))
