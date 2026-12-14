import { chromium } from 'playwright'
import sharp from 'sharp'
// One worn encaustic tile, rent notice and the meter faces. Markings in the loft
// are drawn separately as the child's new height isn't known until play.
const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const page = await browser.newPage()
  const pixels = await page.evaluate(() => {
    const a = document.createElement('canvas')
    a.width = 1024
    a.height = 512
    const g = a.getContext('2d'),
      cream = '#d4c397',
      red = '#903b26',
      green = '#384f42',
      ink = '#302d23'
    function rect(x, y, w, h, c) {
      g.fillStyle = c
      g.fillRect(x, y, w, h)
    }
    function disc(x, y, r, c) {
      g.fillStyle = c
      g.beginPath()
      g.arc(x, y, r, 0, Math.PI * 2)
      g.fill()
    }
    function label(s, x, y, h, c = ink, w = 355) {
      g.font = 'bold ' + h + 'px "Songti TC","PMingLiU",serif'
      g.fillStyle = c
      g.textAlign = 'center'
      g.fillText(s, x, y, w)
    }
    rect(0, 0, 512, 512, cream)
    g.save()
    g.translate(256, 256)
    for (let n = 0; n < 4; n++) {
      g.rotate(Math.PI / 2)
      disc(256, 256, 157, red)
      disc(256, 256, 142, cream)
      disc(256, 256, 127, green)
      disc(256, 256, 58, cream)
      disc(256, 256, 44, red)
      for (const s of [-1, 1]) {
        g.save()
        g.scale(s, 1)
        g.beginPath()
        g.moveTo(0, 236)
        g.bezierCurveTo(55, 156, 40, 100, 0, 36)
        g.bezierCurveTo(161, 66, 111, 139, 83, 159)
        g.bezierCurveTo(88, 134, 84, 114, 60, 105)
        g.bezierCurveTo(97, 211, 15, 222, 0, 236)
        g.fillStyle = red
        g.fill()
        g.restore()
      }
      disc(0, 131, 16, green)
      disc(185, 0, 10, green)
    }
    disc(0, 0, 78, green)
    disc(0, 0, 65, cream)
    disc(0, 0, 56, red)
    disc(0, 0, 18, cream)
    g.restore()
    rect(512, 0, 390, 512, '#e8dab2')
    g.strokeStyle = ink
    g.lineWidth = 3
    g.strokeRect(533, 22, 348, 465)
    label('水 電 通 告', 707, 84, 43, red)
    rect(549, 105, 315, 3, red)
    const lines = [
      '各住戶請留意',
      '本月十四日晚七時起',
      '暫停供水　請預先儲水',
      '切勿將水桶放置梯間',
      '以免阻塞通道',
      '上月欠租　請即繳交',
    ]
    lines.forEach((s, i) => label(s, 708, 161 + i * 41, 27, i === 5 ? red : ink))
    label('二房東　謹啟', 760, 436, 24)
    label('一九八九年三月十日', 765, 466, 20)
    rect(902, 0, 122, 512, ink)
    for (let i = 0; i < 3; i++) {
      let y = 15 + i * 150
      rect(908, y, 109, 128, cream)
      label('港　九', 962, y + 24, 18)
      rect(912, y + 38, 101, 22, ink)
      label(['04807', '12706', '01688'][i], 961, y + 55, 19, cream)
      label('KWH', 961, y + 87, 17)
      label('220V   5A', 961, y + 111, 14)
    }
    const img = g.getImageData(0, 0, 1024, 512)
    let seed = 11
    const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
    for (let i = 0; i < img.data.length; i += 4) {
      const x = (i / 4) % 1024,
        y = i >> 12,
        d = Math.min(x, Math.abs(x - 512), y, 511 - y),
        w = rand() * 32 - 18 + Math.sin(x * 0.03) * 6 + Math.cos(y * 0.09) * 3 - 53 * Math.exp(-d / 19)
      for (let j = 0; j < 3; j++) img.data[i + j] += w
    }
    g.putImageData(img, 0, 0)
    for (let i = 0; i < 3000; i++)
      disc(rand() * 1024, rand() * 512, rand() ** 8 * 4, i % 2 ? '#4a2b1556' : '#e9dcb233')
    return a.toDataURL().split(',')[1]
  })
  await sharp(Buffer.from(pixels, 'base64')).webp({ quality: 94 }).toFile('public/photographs/entry.webp')
} finally {
  await browser.close()
}
