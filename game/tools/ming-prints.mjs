// Original lettering and textile for Ah Ming's room. Run with the same
// Traditional Chinese typefaces as tools/lettering.mjs.
import { chromium } from 'playwright'
import sharp from 'sharp'

const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const page = await browser.newPage()
  const image = await page.evaluate(() => {
    const sheet = document.createElement('canvas')
    sheet.width = sheet.height = 2048
    const c = sheet.getContext('2d')
    let seed = 19790314
    const r = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
    const paper = '#f7ead0',
      ink = '#2b2623',
      red = '#ad281d',
      blue = '#204357'
    const kai = '"BiauKai", "Kaiti TC", "STKaiti", serif',
      song = '"Songti TC","LiSong Pro",serif'
    function text(s, x, y, size, color = ink, font = kai, bold = 600) {
      c.font = bold + ' ' + size + 'px ' + font
      c.fillStyle = color
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillText(s, x, y)
    }
    function rect(x, y, w, h, col) {
      c.fillStyle = col
      c.fillRect(x, y, w, h)
    }
    function line(col, width, ...pts) {
      c.beginPath()
      for (let j = 0; j < pts.length; j += 2) c.lineTo(pts[j], pts[j + 1])
      c.lineWidth = width
      c.strokeStyle = col
      c.stroke()
    }
    function dot(col, x, y, w, h = w, rot = 0) {
      c.fillStyle = col
      c.beginPath()
      c.ellipse(x, y, w, h, rot, 0, Math.PI * 2)
      c.fill()
    }
    function tile(x, y, w, h, col, draw) {
      c.save()
      c.translate(x, y)
      c.beginPath()
      c.rect(0, 0, w, h)
      c.clip()
      rect(0, 0, w, h, col)
      draw()
      for (let i = 0; i < (w * h) / 3100; i++) dot('rgba(94,52,16,.043)', r() * w, r() * h, r() * 3)
      c.restore()
    }
    tile(0, 0, 1024, 1024, '#38688a', () => {
      for (let j = -1; j < 16; j++)
        for (let i = -1; i < 24; i++) {
          c.save()
          c.translate(i * 46 + (j & 1 ? 23 : 0), j * 72 + 13)
          c.scale(0.55, 1)
          c.rotate((i + j) * 2.39)
          for (let n = 0; n < 3; n++) {
            c.rotate((Math.PI * 2) / 3)
            line('#a4c8bf', 1.6, 0, 0, -5, -20, -2, -43)
            dot('#7da7a3', 3, -28, 4, 10, 0.86)
            dot('#bad0be', -8, -21, 3, 7, -0.65)
          }
          for (let n = 0; n < 6; n++) {
            c.rotate(Math.PI / 3)
            dot('#f4eacc', 0, -11, 4, 7)
          }
          dot('#df9655', 0, 0, 5)
          c.restore()
        }
      for (let i = 0; i < 1024; i += 3) {
        rect(i, 0, 1, 1024, '#bed7cc1b')
        rect(0, i, 1024, 1, '#062d4c20')
      }
    })
    tile(1024, 0, 512, 704, paper, () => {
      rect(0, 0, 512, 112, red)
      text('龍 津 大 藥 房', 256, 55, 56, paper, song)
      text('香 港 九 龍 龍 津 路', 256, 144, 23)
      line(red, 4, 24, 174, 488, 174)
      text('一九七九年　三月', 256, 219, 42, ink, song)
      text('14', 249, 397, 300, red, 'Georgia', 800)
      text('星  期  三', 256, 579, 46)
      line(red, 3, 24, 624, 488, 624)
      text('1979   ·   MARCH   ·   1979', 256, 661, 24, red, 'Georgia')
    })
    tile(1536, 0, 512, 512, '#efe6c9', () => {
      for (let i = 0; i < 60; i++) {
        const x = Math.sin((i * Math.PI) / 30),
          y = -Math.cos((i * Math.PI) / 30)
        line(ink, i % 5 ? 2 : 6, 256 + 230 * x, 256 + 230 * y, 256 + 246 * x, 256 + 246 * y)
        if (i % 5 === 0) text(String(i / 5 || 12), 256 + 182 * x, 259 + 182 * y, 68, ink, 'Georgia')
      }
      text('春  風', 256, 167, 21, ink, song)
      text('HONG KONG', 256, 329, 12, ink, 'Arial')
    })
    tile(1536, 512, 512, 192, '#323537', () => {
      text('PORTABLE   ·   2 TRACK', 256, 44, 29, paper, 'Arial')
      rect(18, 75, 476, 4, '#a99c7f')
      text('RECORD     PLAY     STOP     REW', 256, 127, 22, paper, 'Arial')
    })
    tile(1024, 704, 1024, 320, '#d5bd8e', () => {
      for (let i = 0; i < 4; i++) {
        const x = i * 256
        rect(x + 15, 8, 226, 307, [blue, '#485e42', '#874537', '#907452'][i])
        rect(x + 25, 28, 206, 7, paper)
        rect(x + 25, 278, 206, 5, paper)
        text(['國語', '算術', '常識', '圖畫'][i], x + 128, 133, 79, paper, song)
        text('小 學 課 本', x + 128, 221, 25, paper)
      }
    })
    tile(0, 1024, 1024, 768, paper, () => {
      for (let i = 0; i < 2; i++) {
        const x = 512 * i
        text('中 文 習 字 簿', x + 252, 61, 41, blue, song)
        for (let v = 0; v < 7; v++)
          for (let u = 0; u < 5; u++) {
            const a = x + 61 + u * 96,
              b = 159 + v * 89
            c.strokeStyle = '#bc765e'
            c.lineWidth = 2
            c.strokeRect(a - 43, b - 44, 86, 88)
            c.setLineDash([5, 4])
            line('#dcb997', 1, a, b - 44, a, b + 44)
            line('#dcb997', 1, a - 43, b, a + 43, b)
            c.setLineDash([])
            if (i === 1 && u < 2) continue
            if (v > 3 && i === 1 && u === 2) continue
            c.save()
            c.translate(a + 6 * r() - 3, b + 5 * r() - 2)
            c.rotate(0.18 * r() - 0.09)
            text(
              i === 0 ? '我有一個家'[4 - u] : '明',
              0,
              0,
              61 + 6 * r(),
              i === 1 && u === 2 ? red : '#655f53',
              kai,
              400,
            )
            c.restore()
          }
      }
      for (const n of [0, 1, 2])
        line('#b73c29b0', 5, 401, 156 + n * 150, 417, 173 + n * 150, 466, 123 + n * 150)
    })
    tile(1024, 1024, 1024, 768, '#f5e4bb', () => {
      // Wax crayon drawing pinned above the pillow.
      const crayon = (col, ...p) => {
        c.save()
        c.globalAlpha = 0.37
        for (let i = 0; i < 9; i++) line(col, 2 + r() * 3, ...p.map(n => n + r() * 10 - 5))
        c.restore()
      }
      for (let i = 0; i < 12; i++) crayon('#6d9cbc', 24, 80 + i * 9, 1005, 58 + i * 9)
      for (const x of [34, 756]) {
        crayon(ink, x, 765, x + 7, 257, x + 219, 240, x + 229, 754)
        for (let j = 0; j < 4; j++)
          for (let k = 0; k < 2; k++) {
            const a = x + 37 + 97 * k,
              b = 294 + 117 * j
            crayon(blue, a, b, a + 57, b - 6, a + 54, b + 77, a + 3, b + 74, a, b)
            crayon(blue, a + 26, b, a + 27, b + 74)
          }
      }
      crayon('#6d442b', 247, 570, 767, 589, 765, 610, 246, 602)
      crayon('#6d442b', 239, 503, 764, 521)
      for (let i = 0; i < 12; i++) crayon('#6d442b', 268 + i * 43, 510, 277 + i * 43, 597)
      crayon(
        red,
        273,
        207,
        309,
        253,
        654,
        245,
        738,
        204,
        659,
        199,
        465,
        199,
        352,
        124,
        320,
        126,
        372,
        203,
        280,
        176,
        260,
        184,
        273,
        207,
      )
      for (const x of [414, 567]) {
        c.beginPath()
        c.arc(x, 385, 46, 0, 2 * Math.PI)
        c.strokeStyle = ink
        c.lineWidth = 8
        c.stroke()
        crayon(ink, x, 429, x + 3, 508, x - 33, 569)
        crayon(ink, x + 3, 508, x + 31, 570)
        crayon(red, x - 67, 443, x + 2, 459, x + 82, 433)
        for (const s of [-1, 1]) dot(ink, x + s * 15, 381, 6, 9)
      }
      text('我 的 家', 510, 686, 78, red, kai, 400)
    })
    for (let i = 0; i < 8; i++)
      tile(i * 256, 1792, 256, 256, ['#b29150', '#345a65', '#8b3424', '#426860'][i % 4], () => {
        rect(19, 33, 218, 6, paper)
        rect(19, 203, 218, 5, paper)
        text(['上', '中', '下', '一', '二', '三', '四', '五'][i], 128, 122, 115, paper, song)
      })
    const data = c.getImageData(0, 0, 2048, 2048)
    for (let i = 0; i < data.data.length; i += 4) {
      const n = (r() - 0.5) * 19
      for (let j = i; j < i + 3; j++) data.data[j] += n
    }
    c.putImageData(data, 0, 0)
    return sheet.toDataURL().split(',')[1]
  })
  await sharp(Buffer.from(image, 'base64'))
    .webp({ quality: 90, smartSubsample: true })
    .toFile('public/photographs/ming.webp')
} finally {
  await browser.close()
}
