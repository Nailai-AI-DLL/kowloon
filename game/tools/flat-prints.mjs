// Repeating block prints for Mrs Fung's home. Vectors are authored in one
// repeat, with deterministic flecks and woven threads at the texel scale.
import sharp from 'sharp'
let seed = 19790314
const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
const rect = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`
const petals = (count, r, w, h, fill) =>
  repeat(
    count,
    i =>
      `<ellipse cx="0" cy="-${r}" rx="${w}" ry="${h}" fill="${fill}" transform="rotate(${(i * 360) / count})"/>`,
  )
function peony(color) {
  return (
    petals(8, 21, 13, 14, color) +
    petals(8, 15, 10, 12, '#f0b0a0') +
    petals(6, 11, 8, 9, color) +
    petals(5, 6, 5, 6, '#ffd9b3') +
    petals(6, 4, 2, 2, '#b5503b')
  )
}
function bouquet(a) {
  return (
    '<g transform="rotate(' +
    a +
    ')">' +
    repeat(
      5,
      i =>
        '<g transform="rotate(' +
        i * 72 +
        ')"><path fill="#668374" d="M0 -9Q-19 -38 -4 -63 Q17 -44 0 -9"/><path d="M-4 -62L0 -27" stroke="#efe6ba" fill="none"/><path fill="#448180" d="M2 -21Q34 -26 29 -45 Q6 -48 2 -21"/></g>',
    ) +
    '<g transform="translate(22 -21) scale(.54)">' +
    peony('#ab4550') +
    '</g><g transform="translate(-15 6) scale(.84)">' +
    peony('#bd3c52') +
    '</g><g transform="translate(25 13) scale(.44)">' +
    peony('#e19542') +
    '</g></g>'
  )
}
async function weave(name, pattern, size, grain) {
  const svg =
    '<svg width="1024" height="1024" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="p" patternUnits="userSpaceOnUse" width="' +
    size +
    '" height="' +
    size +
    '">' +
    pattern +
    '</pattern></defs>' +
    rect(0, 0, 1024, 1024, 'url(#p)') +
    '</svg>'
  const pixels = await sharp(Buffer.from(svg)).removeAlpha().raw().toBuffer()
  for (let y = 0; y < 1024; y++)
    for (let x = 0; x < 1024; x++) {
      const s =
        (rand() - 0.51) * grain +
        Math.sin(y * 2.0944) * 3 +
        Math.cos(x * 2.0944) * 3 +
        (Math.sin(x * 0.072 + y * 0.015) + Math.cos(y * 0.047 + x * 0.012)) * 3
      const i = (y * 1024 + x) * 3
      for (let c = i; c < i + 3; c++) pixels[c] = Math.max(0, Math.min(255, pixels[c] + s))
    }
  await sharp(pixels, { raw: { width: 1024, height: 1024, channels: 3 } })
    .webp({ quality: 91 })
    .toFile('public/photographs/' + name + '.webp')
}
await weave(
  'oilcloth',
  rect(0, 0, 256, 256, '#e0d3aa') +
    repeat(
      2,
      i =>
        '<g transform="rotate(' +
        i * 90 +
        ' 128 128)" opacity=".64">' +
        rect(0, 0, 256, 11, '#82988c') +
        rect(0, 14, 256, 2, '#a35c46') +
        rect(0, 121, 256, 1, '#be8653') +
        rect(0, 239, 256, 1, '#a35c46') +
        '</g>',
    ) +
    '<g transform="translate(72 72) scale(.76)">' +
    bouquet(0) +
    '</g><g transform="translate(186 188) scale(.69)">' +
    bouquet(175) +
    '</g>',
  256,
  22,
)
await weave(
  'quilt',
  rect(0, 0, 512, 512, '#88313b') +
    repeat(
      16,
      i =>
        '<g transform="translate(' +
        (64 + (i % 4) * 128) +
        ' ' +
        (64 + Math.floor(i / 4) * 128) +
        ') scale(.92)">' +
        bouquet(135 * i) +
        '</g>',
    ) +
    '<path stroke="#f9dcc7" stroke-dasharray="5 5" opacity=".58" d="M0 0L512 512M0 512L512 0"/>',
  512,
  43,
)
const tile =
  rect(0, 0, 256, 256, '#615846') +
  rect(3, 3, 251, 251, '#d4c4a3') +
  repeat(
    4,
    i =>
      '<g transform="rotate(' +
      90 * i +
      ' 128 128)"><path d="M3 3H96Q73 32 42 32Q32 73 3 96Z" fill="#466960"/><path d="M3 38L3 3H38Z" fill="#964f37"/><path d="M128 5Q195 83 128 111Q61 83 128 5" fill="#598177"/><path d="M128 22Q171 76 128 91Q85 76 128 22" fill="#cdbb93"/><path d="M128 38L139 62L128 79L117 62Z" fill="#9d5039"/><path d="M85 82Q48 86 52 52Q86 49 85 82" fill="#93503e"/></g>',
  ) +
  '<g transform="translate(128 128) rotate(45)">' +
  petals(4, 32, 11, 22, '#976147') +
  petals(4, 15, 12, 14, '#476a61') +
  '<circle r="11" fill="#e4c483"/></g>'
await weave('terrazzo', tile, 256, 44)
