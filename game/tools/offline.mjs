// Build a self-contained game for file:// without installing a service worker,
// opening any port, or requiring a network connection.
import { build } from 'vite'
import fs from 'node:fs/promises'
import path from 'node:path'
const buildResult = await build({
  configFile: false,
  base: './',
  build: { write: false, rolldownOptions: { output: { codeSplitting: false } }, modulePreload: false },
})
const outputs = (Array.isArray(buildResult) ? buildResult[0] : buildResult).output
let html = outputs.find(f => f.fileName === 'index.html').source.toString()
const js = outputs.find(f => f.type === 'chunk' && f.isEntry).code.replaceAll('</script', '<\\/script')
const ext = {
  '.json': 'application/json',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.bin': 'application/octet-stream',
}
const files = {}
for (const name of await fs.readdir('public', { recursive: true })) {
  const mime = ext[path.extname(name)]
  if (!mime || name.replaceAll('\\', '/').startsWith('compact/')) continue
  const data = await fs.readFile(path.join('public', name))
  files[name.replaceAll('\\', '/')] = 'data:' + mime + ';base64,' + data.toString('base64')
}
let css = outputs.find(f => f.fileName.endsWith('.css')).source.toString()
css = css.replace(/url\(["']?(?:\.\.\/|\.\/|\/)ink\.svg["']?\)/g, () => 'url(' + files['ink.svg'] + ')')
html = html
  .replace(/<script[^>]+src="[^"]+"[^>]*><\/script>/, '')
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
  .replaceAll('./seal.svg', files['seal.svg'])
  .replaceAll('./photographs/title.webp', files['photographs/title.webp'])
  .replace(
    '</body>',
    () =>
      '<script>window.kowloonFiles=' +
      JSON.stringify(files) +
      '</script>\n<script type="module">' +
      js +
      '</script>\n</body>',
  )
const license = await fs.readFile('public/credits.txt', 'utf8')
html = html.replace('</head>', () => '<!--\n' + license + '-->\n</head>')
const dir = 'releases/01-R9.5'
await fs.mkdir(dir, { recursive: true })
await fs.writeFile(dir + '/Kowloon.html', html)
console.log('Offline single-file build:', (Buffer.byteLength(html) / 1e6).toFixed(1), 'MB')
