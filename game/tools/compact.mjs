// Prepare smaller GPU textures for touch devices. Keep the UVs and lettered
// atlases intact. Only one set is fetched on a given visit.
import { readdir, mkdir, stat } from 'node:fs/promises'
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
const scriptTime = (await stat(fileURLToPath(import.meta.url))).mtimeMs
const budget = {
  rooms: 1024,
  blessings: 768,
  workshop: 1024,
  entry: 1024,
  ming: 1408,
  residence: 1344,
  signs: 1280,
  wing: 1280,
  paper: 1024,
  shelves: 896,
  road: 896,
  stucco: 704,
  ceramic: 896,
}
let full = 0,
  small = 0,
  base = 0,
  compact = 0
for (const folder of ['materials', 'photographs', 'scene']) {
  const dir = 'public/' + folder + '/'
  const out = 'public/compact/' + folder + '/'
  await mkdir(out, { recursive: true })
  for (const f of (await readdir(dir)).sort()) {
    if (!f.endsWith('.webp') || f === 'title.webp') continue
    const name = f.split('.')[0].replace(/-nr$/, '')
    const size = budget[name] ?? (folder === 'scene' ? 1536 : folder === 'materials' ? 640 : 832)
    const prev = await stat(out + f).catch(() => null)
    const file = await stat(dir + f)
    const photo = sharp(dir + f)
    if (!prev || prev.mtimeMs < Math.max(scriptTime, file.mtimeMs)) {
      const quality =
        folder === 'scene' ? 96 : folder === 'photographs' ? 90 : f.endsWith('-nr.webp') ? 88 : 84
      await photo
        .resize({ width: size, withoutEnlargement: true })
        .webp({ quality, smartSubsample: true })
        .toFile(out + f)
    }
    full += file.size
    small += (await stat(out + f)).size
    const mem = ({ width, height }) => width * height * 4 * (folder === 'scene' ? 1 : 4 / 3)
    base += mem(await sharp(dir + f).metadata())
    compact += mem(await sharp(out + f).metadata())
  }
}
console.log('Texture transfer, MB:', (full / 1e6).toFixed(2), '→', (small / 1e6).toFixed(2))
console.log(
  'RGBA8 including mipmaps, MiB estimate:',
  (base / 1048576).toFixed(1),
  '→',
  (compact / 1048576).toFixed(1),
)
