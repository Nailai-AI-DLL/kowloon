import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import fs from 'node:fs/promises'
const run = promisify(execFile)
export const scans = {
  stucco: ['worn_mossy_plasterwall', 2],
  cement: ['concrete_wall_003', 2],
  floor: ['damaged_concrete_floor_02', 2],
  jade: ['painted_concrete', 2],
  flake: ['peeling_painted_wall', 2],
  metal: ['rusty_metal_02', 1],
  sheet: ['green_metal_rust', 1],
  wood: ['wood_table_worn', 1],
  rust: ['rusty_metal_04', 1],
  shutter: ['rusty_metal_shutter', 2],
  asphalt: ['asphalt_02', 1],
  porcelain: ['long_white_tiles', 1],
  road: ['concrete_floor_damaged_01', 2],
}
async function fetchFile(url, path) {
  if (
    await fs
      .stat(path)
      .then(s => s.size > 128)
      .catch(() => false)
  )
    return
  await run('curl', [
    '-A',
    'Kowloon-web-prototype/0.1.0',
    '-sSfL',
    '--retry',
    '2',
    '--max-time',
    '60',
    url,
    '-o',
    path,
  ])
}
async function download([id, [name, size]]) {
  const meta = '.cache/' + name + '.json'
  await fetchFile('https://api.polyhaven.com/files/' + name, meta)
  const maps = JSON.parse(await fs.readFile(meta))
  for (let [file, type] of [
    ['diff', 'Diffuse'],
    ['norm', 'nor_gl'],
    ['rough', 'Rough'],
  ]) {
    const url = maps[type]?.[size + 'k']?.jpg?.url
    if (!url || !url.startsWith('https://dl.polyhaven.org/')) {
      console.log(id, type, url, Object.keys(maps))
      continue
    }
    await fetchFile(url, '.cache/' + id + '-' + file + '.jpg')
  }
  console.log(id, name)
}
if (process.argv.includes('--download')) {
  const queue = Object.entries(scans)
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      while (queue.length) await download(queue.shift()).catch(e => console.error(e.message))
    }),
  )
}
