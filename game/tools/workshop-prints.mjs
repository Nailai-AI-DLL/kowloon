// Lettering and paper props for the garment workshop. Each cell has a
// four-pixel bleed. See the matching pixel rectangles in workshop.ts.
import { chromium } from 'playwright'
import sharp from 'sharp'

const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const page = await browser.newPage()
  const result = await page.evaluate(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1024
    const c = canvas.getContext('2d')
    const black = '#281e17',
      red = '#a9251c',
      paper = '#e7d5a4',
      gold = '#ecbe69',
      green = '#163933',
      blue = '#273664'
    const ming = '"Songti TC","Noto Serif CJK TC",serif',
      kai = '"BiauKai","Kaiti TC","STKaiti",serif'
    function text(s, x, y, size, col = black, face = ming, w = 1024) {
      c.fillStyle = col
      c.font = 'bold ' + size + 'px ' + face
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillText(s, x, y, w)
    }
    function rect(x, y, w, h, col) {
      c.fillStyle = col
      c.fillRect(x, y, w, h)
    }
    function frame(x, y, w, h, col, t = 2) {
      c.lineWidth = t
      c.strokeStyle = col
      c.strokeRect(x, y, w, h)
    }
    function path(d, col = black, t = 2) {
      c.lineWidth = t
      c.strokeStyle = col
      c.stroke(new Path2D(d))
    }
    function cell(x, y, w, h, color, draw) {
      c.save()
      c.translate(x, y)
      rect(0, 0, w, h, color)
      draw()
      c.restore()
    }
    cell(0, 0, 384, 512, paper, () => {
      frame(17, 17, 350, 478, red, 4)
      frame(23, 23, 338, 466, red, 1)
      text('永 興 製 衣', 192, 61, 42, red, kai)
      text('一九八九年三月份工價表', 192, 106, 23)
      frame(36, 136, 312, 290, black, 2)
      const rows = [
        ['車  工', '每  打'],
        ['上  領', '$  4.80'],
        ['埋  夾', '$  3.60'],
        ['冚  腳', '$  2.40'],
        ['鈒  骨', '$  3.00'],
        ['釘  鈕', '$  1.80'],
        ['剪線頭', '$  0.60'],
      ]
      rows.forEach(([job, cost], i) => {
        const y = 158 + i * 41
        if (i) rect(36, y - 21, 312, 1, black)
        text(job, 115, y, 26, i ? black : red, kai)
        text(cost, 272, y, 25, i ? blue : red, i ? 'Georgia' : kai)
      })
      rect(194, 136, 2, 290, black)
      text('交 貨 憑 單   逢 六 結 數', 192, 458, 19, red)
    })
    cell(384, 0, 384, 512, '#e5dcbf', () => {
      text('永興製衣　交收簿', 192, 45, 28, green)
      text('一九八九 年　三 月', 102, 81, 16, green)
      text('№ 00371', 310, 81, 18, red, 'Georgia')
      frame(18, 99, 348, 392, green)
      for (let i = 1; i < 13; i++) rect(18, 99 + i * 30, 348, 1, green)
      for (const x of [79, 143, 233, 303]) rect(x, 99, 1, 392, green)
      const cols = [47, 111, 188, 265, 333]
      ;['日期', '姓名', '款號', '打數', '實收'].forEach((v, i) => text(v, cols[i], 115, 17, green))
      const entries = [
        ['3/10', '阿珍', 'C–147', '12', '43.2'],
        ['〃', '金姨', 'C–147', '18', '64.8'],
        ['3/11', '芬姐', 'B–25', '16', '76.8'],
        ['〃', '阿玲', 'C–148', '21', '75.6'],
        ['3/13', '金姨', 'C–150', '14', '50.4'],
        ['3/14', '阿珍', 'B–26', '19', '91.2'],
        ['〃', '芬姐', 'B–26', '15', '72.0'],
      ]
      entries.forEach((row, j) =>
        row.forEach((v, i) => {
          c.save()
          c.translate(cols[i], 145 + j * 30)
          c.rotate(Math.sin(i * 5 + j) * 0.064 - 0.06)
          text(v, 0, 0, 20, blue, kai, 54)
          c.restore()
        }),
      )
      c.save()
      c.translate(272, 401)
      c.rotate(-0.18)
      frame(-62, -21, 124, 42, red, 3)
      text('已  收  貨', 0, 0, 25, red, kai)
      c.restore()
    })
    cell(768, 0, 256, 320, '#f7edcd', () => {
      rect(0, 0, 256, 74, red)
      text('華 昌 線 廠', 128, 40, 34, paper, kai)
      text('1989 年 3 月', 128, 94, 23, black, 'Georgia')
      text('14', 128, 189, 168, black, 'Georgia')
      text('星 期 二', 128, 276, 27, red)
      text('香  港   ・   九  龍', 128, 304, 14)
    })
    cell(768, 320, 256, 64, '#171816', () => {
      frame(6, 6, 244, 52, gold, 2)
      text('GOLDEN PHOENIX', 128, 31, 22, gold, 'Georgia', 220)
    })
    cell(768, 384, 256, 128, '#c3a267', () => {
      frame(8, 8, 240, 112, black, 3)
      text('金 鳳 牌 衣 車', 128, 37, 27)
      text('MODEL  298   HK', 128, 71, 19, black, 'Georgia')
      text('Nº  676271', 128, 96, 21, black, 'Georgia')
    })
    cell(0, 512, 512, 512, '#cca771', () => {
      c.setLineDash([7, 5])
      for (let i = 0; i < 3; i++) {
        c.save()
        c.translate(i * 5, i * 4)
        path(
          'M32 451L37 286Q67 177 34 56L92 25Q91 69 144 75L150 478Z M208 28Q205 96 183 153L185 466L330 458Q321 317 286 218Q263 150 310 99L279 46Q252 92 208 28Z M366 294L399 173Q421 106 466 177L493 283Z',
          i ? red : blue,
          i ? 1 : 3,
        )
        c.restore()
      }
      c.setLineDash([])
      path('M90 163V372 M72 178L90 153L105 178 M226 146V388 M209 163L226 142L243 163', blue, 2)
      text('前 幅', 88, 404, 21, blue, kai)
      text('後 幅', 244, 413, 21, blue, kai)
      text('袖', 425, 243, 22, blue, kai)
      text('B–26', 421, 347, 37, black, kai)
      text('童裝上衣', 421, 392, 25, red, kai)
      text('三月十四日', 421, 436, 18, black, kai)
    })
    cell(512, 512, 512, 128, green, () => {
      frame(8, 8, 496, 112, paper, 4)
      frame(14, 14, 484, 100, paper, 1)
      text('永 興 製 衣', 256, 58, 63, paper, kai)
      text('WING HING GARMENT CO.', 256, 98, 18, gold, 'Georgia')
    })
    cell(512, 640, 512, 64, '#332416', () => {
      for (let x = 12; x < 506; x += 5) rect(x, 9, 1, (x - 12) % 25 ? 7 : 15, gold)
      text('FM   88    92    96   100   104    108 MHz', 256, 38, 21, '#ffdf9f', 'Georgia')
      rect(186, 8, 3, 48, '#fa4217')
    })
    cell(512, 704, 512, 64, '#171816', () => {
      for (const y of [7, 56]) rect(4, y, 504, 1, gold)
      for (let i = 0; i < 8; i++) {
        const x = 32 + i * 64
        c.save()
        c.translate(x, 32)
        path('M-31 0Q-21 -29 0 0Q14 28 33 0 M-31 0Q-21 29 0 0Q14 -28 33 0', gold, 1.4)
        for (let j = 0; j < 6; j++) {
          c.rotate(Math.PI / 3)
          c.beginPath()
          c.ellipse(0, 8, 2.7, 6, 0, 0, Math.PI * 2)
          c.fillStyle = gold
          c.fill()
        }
        c.restore()
      }
    })
    cell(512, 768, 256, 256, '#e8c28a', () => {
      frame(11, 11, 234, 234, red, 4)
      text('趕  貨', 128, 76, 69, red, kai)
      text('明 早 八 點', 128, 155, 28)
      text('交 齊 三 十 打', 128, 204, 26, blue, kai)
    })
    cell(768, 768, 256, 256, '#eae0be', () => {
      c.translate(128, 128)
      for (let i = 0; i < 60; i++) {
        rect(-1.5, -115, 3, i % 5 ? 6 : 14, black)
        if (i % 5 === 0) {
          c.save()
          c.translate(0, -83)
          c.rotate((-i * Math.PI) / 30)
          text(String(i / 5 || 12), 0, 0, 25, black, 'Georgia')
          c.restore()
        }
        c.rotate(Math.PI / 30)
      }
      text('精 工', 0, -39, 14, red)
    })
    const image = c.getImageData(0, 0, 1024, 1024)
    let seed = 1687
    for (let i = 0; i < image.data.length; i += 4) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      const n = (seed / 4294967296) * 19 - 10
      for (let j = 0; j < 3; j++) image.data[i + j] += n
    }
    c.putImageData(image, 0, 0)
    return canvas.toDataURL().split(',')[1]
  })
  await sharp(Buffer.from(result, 'base64')).webp({ quality: 95 }).toFile('public/photographs/workshop.webp')
} finally {
  await browser.close()
}
