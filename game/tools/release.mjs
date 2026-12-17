// Stage only the runtime build and the public readme. Never transfer source,
// system metadata, archived prototypes or private development caches.
import { mkdir, readdir, readFile, copyFile, stat, rename } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
import sharp from 'sharp'
const out = '.cache/01-R20-site'
const site = 'https://nailai-ai-dll.github.io/kowloon/'
const release = resolve('releases/01-R20')
const allowed =
  /^(?:index\.html|\.nojekyll|(?:ink|seal)\.svg|credits\.txt|wait-for-him\.jpg|assets\/[\w-]+\.(?:js|css)|(?:compact\/)?(?:materials|photographs|scene)\/[\w-]+\.webp|scene\/(?:alley\.json|(?:street|flats|bridge|loft)\.bin)|sound\/(?:intro|dateAir|missing|two|update|window|tempAir|congrats|cooker|mic|store|clutter|keys|claim|clock|rain|mist|notice|request|thanks|lights|tenants\/[a-zA-Z0-9]+)\.mp3)$/
const files = (await readdir('dist', { recursive: true })).filter(f => allowed.test(f)).sort()
for (const f of [
  '.nojekyll',
  'index.html',
  'scene/street.bin',
  'scene/flats.bin',
  'scene/bridge.bin',
  'scene/loft.bin',
  'photographs/letters.webp',
  'scene/alley.json',
  'credits.txt',
  'wait-for-him.jpg',
  'sound/thanks.mp3',
])
  assert.ok(files.includes(f), f)
assert.equal(files.filter(n => n.startsWith('sound/tenants/')).length, 158)
assert.equal(files.filter(n => n.endsWith('.mp3')).length, 179)
for (const atlas of ['wares','rooms', 'blessings', 'residence', 'wing', 'workshop', 'entry', 'ming']) {
  for (const prefix of ['', 'compact/']) {
    const path = prefix + 'photographs/' + atlas + '.webp'
    assert.ok(files.includes(path), path)
  }
}
for (const name of await readdir('public/sound/tenants'))
  if (name.endsWith('.mp3')) assert.ok(files.includes('sound/tenants/' + name))
const card = await sharp('dist/wait-for-him.jpg').metadata()
assert.deepEqual([card.width, card.height], [1200, 630])
await mkdir(release, { recursive: true })
let size = 0
for (const f of files) {
  const src = 'dist/' + f
  if (/\.(js|css|txt|html|svg|json)$/.test(f)) {
    const s = await readFile(src, 'utf8')
    assert.doesNotMatch(
      s,
      /\/Users\/|gh[pousr]_[a-zA-Z0-9]{24,}|github_pat_|\b127\.0\.0\.1\b|file:\/\/|sourceMappingURL=/,
    )
    if (f === 'index.html') {
      const title = '九龍寨城 ｜ KOWLOON — 唔好開門'
      assert.ok(s.includes('<title>' + title + '</title>'))
      for (const [, link] of s.matchAll(/(?:src|href)="\.\/([^"]+)"/g)) assert.ok(files.includes(link), link)
      for (const [field, expected] of [
        ['og:title', title],
        ['twitter:title', title],
        ['og:url', site],
        ['og:image', site + 'wait-for-him.jpg'],
        ['twitter:image', site + 'wait-for-him.jpg'],
      ]) {
        const tag = s.match(new RegExp('<meta\\s+(?:name|property)="' + field + '"\\s+content="([^"]+)"'))
        assert.equal(tag?.[1], expected, field)
      }
    }
  }
  await mkdir(dirname(out + '/' + f), { recursive: true })
  await copyFile(src, out + '/' + f)
  size += (await stat(src)).size
}
for (const doc of ['docs/github.md']) {
  const text = await readFile(doc, 'utf8')
  const urls = text.match(/https:\/\/[^\s)]+\.github\.io\/[^\s)]+/g) || []
  assert.ok(urls.length && urls.every(url => url.startsWith(site)), 'Verify public links in ' + doc)
}
await copyFile('docs/github.md', out + '/README.md')
files.push('README.md')
const existing = (await readdir(out, { recursive: true })).filter(
  f => !f.startsWith('.git/') && !files.includes(f),
)
for (const f of existing) {
  const s = await stat(out + '/' + f)
  // Keep older Vite hashes on Pages while cached HTML may reference them.
  // Only the current assets enter the ZIP.
  if (/^assets\/[\w-]+\.(js|css)$/.test(f)) continue
  assert.ok(s.isDirectory(), 'Review stale file before publishing: ' + f)
}
const temp = release + '/bundle-' + Date.now() + '.zip'
execFileSync('zip', ['-q', '-X', temp, ...files], { cwd: out })
await rename(temp, release + '/Kowloon-site.zip')
console.log('Verified release files', files.length, 'size in bytes', size)
