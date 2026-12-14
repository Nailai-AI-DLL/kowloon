// The review room has its own entrypoint. Never replace the 04A release.
import { build } from 'vite'
import fs from 'node:fs/promises'
const dir = 'releases/04A.1'
const buildResult = await build({
  configFile: false,
  base: './',
  build: {
    write: false,
    modulePreload: false,
    rolldownOptions: { input: 'figure.html', output: { codeSplitting: false } },
  },
})
const outputs = (Array.isArray(buildResult) ? buildResult[0] : buildResult).output
const files = {}
for (const [folder, keys] of Object.entries({
  materials: ['stucco', 'wood', 'jade', 'metal'].flatMap(k => [k, k + '-nr']),
  photographs: ['oilcloth', 'family', 'terrazzo', 'quilt', 'wing', 'ceramic'],
})) {
  for (const k of keys) {
    const path = 'compact/' + folder + '/' + k + '.webp'
    files[path] = 'data:image/webp;base64,' + (await fs.readFile('public/' + path)).toString('base64')
  }
}
const js = outputs.find(f => f.type === 'chunk' && f.isEntry).code.replaceAll('</script', '<\\/script')
const css = outputs.find(f => f.fileName.endsWith('.css')).source.toString()
const credits = await fs.readFile('public/credits.txt', 'utf8')
const html = outputs
  .find(f => f.fileName === 'figure.html')
  .source.toString()
  .replace(/<script[^>]+src="[^"]+"[^>]*><\/script>/, '')
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
  .replace('</head>', () => '<!-- 04A source credits\n' + credits + '-->\n</head>')
  .replace(
    '</body>',
    () =>
      '<script>window.kowloonFiles=' +
      JSON.stringify(files) +
      '</script><script type="module">' +
      js +
      '</script></body>',
  )
await fs.mkdir(dir, { recursive: true })
await fs.writeFile(dir + '/Figure.html', html)
console.log(dir + '/Figure.html', Buffer.byteLength(html))
