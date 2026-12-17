// 36 original labels, gilded tablet, shop chit and freight mark.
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
    const products =
      '麥精 豆奶 奶茶 菊花茶 紅茶 鮮奶 蚊香 牙粉 火柴 香皂 藥油 電芯 午餐肉 沙甸魚 紅豆 茄汁豆 鳳梨 花生 橙汁 梳打 忌廉 香檳梨 酸梅湯 薑啤 蝦條 米餅 紫菜 雪餅 魷魚絲 牛肉乾 陳皮梅 話梅 甘草欖 山楂餅 花生糖 椰絲糖'.split(
        ' ',
      )
    const brand = ['南星', '雙燕', '金帆', '大同', '紅棉', '海山'],
      en = ['SOUTH STAR', 'SWALLOW', 'GOLDEN SAIL', 'TAI TUNG', 'KAPOK', 'HOI SHAN']
    const colors = ['#ae261a', '#18574f', '#173c6a', '#c05717', '#7f1830', '#277089']
    const gold = '#fac861',
      cream = '#fff2c8'
    function oval(x, y, w, h, col) {
      c.beginPath()
      c.ellipse(x, y, w, h, 0, 0, Math.PI * 2)
      c.fillStyle = col
      c.fill()
    }
    function frame(x, y, w, h, col, t = 2) {
      c.lineWidth = t
      c.strokeStyle = col
      c.strokeRect(x, y, w, h)
    }
    c.textAlign = 'center'
    products.forEach((s, i) => {
      c.save()
      c.translate((i % 6) * 128, Math.floor(i / 6) * 160)
      const j = (i + Math.floor(i / 6)) % 6,
        col = colors[j],
        bg = i % 2 ? cream : gold
      fill(0, 0, 128, 160, col)
      frame(5, 6, 118, 148, bg)
      for (let k = 0; k < 4; k++) fill(7, 31 + k * 3, 114, 1, bg)
      text(brand[j] + '牌', 64, 26, 19, bg)
      oval(64, 70, 53, 35, bg)
      c.save()
      c.translate(64, 70)
      c.rotate(-0.09)
      if (i < 6 || i >= 18) {
        for (let k = 0; k < 3; k++) {
          const x = (k - 1) * 22,
            y = (k % 2) * 10
          oval(x, y, 14, 17, colors[(i + 3) % 6])
          oval(x - 4, y - 3, 8, 11, col)
          oval(x + 6, y - 16, 10, 4, green)
        }
      } else if (i >= 12) {
        oval(0, 0, 41, 23, cream)
        oval(0, 0, 36, 19, red)
        for (let k = 0; k < 9; k++) oval(rand() * 51 - 26, rand() * 17 - 9, 7, 4, gold)
      } else {
        text('★', 0, 17, 49, col)
      }
      c.restore()
      fill(7, 96, 114, 31, bg)
      text(s, 64, 121, 26, ink, 'Songti TC,serif')
      text(en[j], 64, 140, 11, cream, 'Georgia')
      text('HONG KONG   •   淨重', 64, 151, 8, bg)
      for (let k = 0; k < 65; k++) fill(rand() * 128, rand() * 160, 2, 1, '#54290e55')
      c.restore()
    })
    c.translate(768, 0)
    const lacquer = c.createLinearGradient(0, 0, 0, 512)
    lacquer.addColorStop(0, '#360806')
    lacquer.addColorStop(0.48, '#931c10')
    lacquer.addColorStop(1, '#4e0805')
    fill(0, 0, 256, 512, lacquer)
    for (const a of [7, 13, 25]) frame(a, a, 256 - 2 * a, 512 - 2 * a, '#d89744', a === 13 ? 4 : 1.5)
    for (const x of [39, 217])
      for (const y of [38, 474]) {
        oval(x, y, 12, 12, gold)
        fill(x - 5, y - 5, 10, 10, red)
      }
    for (let k = 0; k < 4; k++) fill(80 + (k % 2) * 94 + Math.floor(k / 2) * 4, 58, 1, 387, '#de9c44')
    function gild(s, x, y, step, size) {
      ;[...s].forEach((g, i) => {
        text(g, x + 2, y + step * i + 3, size, '#391309')
        text(g, x, y + step * i, size, i % 2 ? '#ffda7a' : '#f5bb59')
      })
    }
    gild('門口土地財神', 129, 100, 67, 57)
    gild('五方來財帛', 202, 122, 66, 31)
    gild('四季保平安', 54, 122, 66, 31)
    text('◆', 128, 469, 28, gold)
    c.translate(0, 512)
    fill(0, 0, 256, 256, '#ecd9ab')
    frame(10, 10, 236, 236, red)
    text('德 記 士 多', 128, 44, 29, red)
    text('TAK KEE STORE', 128, 63, 13, red, 'Georgia')
    for (let i = 0; i < 5; i++) fill(15, 72 + 34 * i, 226, 1, '#98795b')
    text('二樓　207 號', 128, 99, 22)
    text('玻璃樽汽水　兩支', 128, 131, 21)
    text('餅乾　　　　一包', 128, 165, 21)
    text('細路仔話，等埋佢。', 128, 231, 21, '#263252')
    c.translate(0, 256)
    fill(0, 0, 256, 256, '#bf925a')
    frame(13, 13, 230, 165, '#533620', 4)
    text('↑ ↑   小心輕放', 128, 54, 27)
    text('雙 燕 辦 館', 128, 104, 37, red)
    text('KOWLOON    •    HK', 128, 137, 21, ink, 'Georgia')
    text('24 樽裝　　退樽按金', 128, 162, 17)
    c.resetTransform()
    for (let i = 0; i < 84000; i++) fill(rand() * 1024, rand() * 1024, rand() * 3, rand() * 2, '#481e1338')
    return a.toDataURL().split(',')[1]
  })
  await sharp(Buffer.from(data, 'base64')).webp({ quality: 96 }).toFile('public/photographs/wares.webp')
} finally {
  await browser.close()
}
