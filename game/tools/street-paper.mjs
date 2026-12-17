// Original small print for the back lane. 4 x 4 tiles, ledger occupies 2 x 2.
import { chromium } from 'playwright'
import sharp from 'sharp'
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage()
  const data = await page.evaluate(() => {
    const a = document.createElement('canvas')
    a.width = a.height = 1024
    const c = a.getContext('2d')
    let seed = 18
    const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
    const fill = (x, y, w, h, color) => {
      c.fillStyle = color
      c.fillRect(x, y, w, h)
    }
    const ink = '#241c16',
      red = '#852e1e',
      green = '#26443b',
      paper = '#dfcea2'
    function text(str, x, y, size, color = ink, font = 'BiauKaiHK, Kaiti TC, serif') {
      c.fillStyle = color
      c.font = 'bold ' + size + 'px ' + font
      c.fillText(str, x, y)
    }
    function tile(i, fn) {
      c.save()
      c.translate((i % 4) * 256, Math.floor(i / 4) * 256)
      fn()
      c.restore()
    }
    fill(0, 0, 1024, 1024, paper)
    for (let y = 85; y < 501; y += 63) fill(0, y, 512, 2, '#54737a')
    for (const x of [14, 100, 388, 496]) fill(x, 0, 2, 512, '#af503b')
    text('德記士多', 120, 61, 49, red)
    text('三月', 399, 61, 38)
    ;['陳生 汽水兩支', '明仔   維他奶', '何太   米一包', '欠款', '梁記   火水', '林太   麵'].forEach(
      (s, i) => {
        let y = 132 + 63 * i
        text(String([201, 204, 206, 207, 208, 209][i]), 21, y, 37)
        text(s, 114, y, 34, '#182946')
        text(['$3', '1.50', '$8', '—', '3.5', '$2'][i], 402, y, 38)
        if (i === 3)
          for (let j = 0; j < 22; j++) {
            c.beginPath()
            c.moveTo(105 + rand() * 62, y - rand() * 37)
            c.lineTo(303 + rand() * 155, y - rand() * 40)
            c.strokeStyle = '#161829'
            c.lineWidth = 1 + rand() * 4
            c.stroke()
          }
      },
    )
    // The fourth entry was crossed out and renumbered by the shopkeeper.
    fill(18, 281, 77, 53, paper)
    text('207', 21, 324, 38)
    for (let i = 0; i < 4; i++)
      tile([2, 3, 6, 7][i], () => {
        fill(0, 0, 256, 256, ['#c3b586', '#ded4b4', '#c7c2a5', '#c7a778'][i])
        text(['通　告', '敬　告', '水喉漏水', '代收書信'][i], 19, 60, 48, red)
        fill(12, 71, 230, 3, ink)
        const t = [
          ['屋企有細路', '夜深請輕聲'],
          ['此處請勿', '堆放雜物'],
          ['已通知業主', '切勿開掣'],
          ['搬往龍津樓', '請交士多'],
        ][i]
        text(t[0], 14, 133, 44)
        text(t[1], 14, 194, 44)
        text('三月' + (i + 3) + '日', 128, 235, 24, green)
      })
    for (let i = 0; i < 4; i++)
      tile(i + 8, () => {
        fill(0, 0, 256, 256, ['#252322', '#302418', '#1c2620', '#2a2924'][i])
        fill(14, 14, 228, 228, ['#b8a682', '#d9d0ad', '#baaa85', '#888371'][i])
        text('電錶號碼', 44, 61, 42, green)
        fill(20, 83, 213, 82, ink)
        text(['042135', '083768', '201543', '096221'][i], 24, 147, 56, paper, 'monospace')
        text('kWh   ' + (3198 + i * 191), 34, 210, 30)
      })
    for (let i = 0; i < 3; i++)
      tile(12 + i, () => {
        const col = [red, green, '#183855'][i]
        fill(0, 0, 256, 256, col)
        fill(13, 13, 230, 230, paper)
        fill(16, 69, 223, 126, col)
        text(['九龍出品', '老字號', '香 港'][i], 44, 53, 39, col)
        text(['陳皮梅', '話梅糖', '梳打餅'][i], 21, 162, 69, paper)
        text('每包　伍毫', 29, 235, 36)
      })
    tile(15, () => {
      text('城南日報', 12, 52, 53)
      fill(9, 62, 238, 5, ink)
      fill(10, 81, 93, 76, '#504837')
      for (let x = 12; x < 247; x += 13)
        for (let y = x < 105 ? 167 : 77; y < 249; y += 6) fill(x, y, 6 + rand() * 5, rand() * 4, ink)
    })
    for (let i = 0; i < 78000; i++)
      fill(rand() * 1024, rand() * 1024, rand() * 4, rand() * 3, 'rgba(63,31,6,.15)')
    return a.toDataURL().split(',')[1]
  })
  await sharp(Buffer.from(data, 'base64')).webp({ quality: 95 }).toFile('public/photographs/sundries.webp')
} finally {
  await browser.close()
}
