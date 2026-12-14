// Runtime texture preparation. Base color in sRGB, tangent X/Y + surface roughness in linear RGB.
import sharp from 'sharp'
import { scans } from './fetch-scans.mjs'
import { existsSync } from 'node:fs'
const path = 'public/materials/'
if (!process.argv.includes('--art')) {
  for (const [name] of Object.entries(scans)) {
    const size =
      {
        road: 2048,
        cement: 1536,
        stucco: 1536,
        jade: 1536,
        shutter: 1024,
        floor: 1024,
        asphalt: 768,
        wood: 768,
        sheet: 640,
      }[name] ?? 1024
    const read = key => sharp('.cache/' + name + '-' + key + '.jpg').resize(size, size, { fit: 'fill' })
    await read('diff')
      .webp({ quality: name === 'road' ? 89 : 83 })
      .toFile(path + name + '.webp')
    const n = await read('norm').removeAlpha().raw().toBuffer(),
      r = await read('rough').greyscale().raw().toBuffer()
    for (let i = 0; i < r.length; i++) n[3 * i + 2] = r[i]
    await sharp(n, { raw: { width: size, height: size, channels: 3 } })
      .webp({ quality: 87 })
      .toFile(path + name + '-nr.webp')
  }
}
for (const name of ['shelves', 'street', 'flats', 'paper', 'title', 'roadend']) {
  if (!existsSync('.cache/' + name + '.png')) continue
  let texture = sharp('.cache/' + name + '.png')
  if (name === 'title') texture = texture.resize(1420).grayscale()
  await texture.webp({ quality: 92 }).toFile('public/photographs/' + name + '.webp')
}
