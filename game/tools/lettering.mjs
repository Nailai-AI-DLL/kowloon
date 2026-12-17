// Draw the original sign cabinet faces and the residents' handbills once,
// retaining the same typesetting on browsers without traditional Chinese fonts.
import { chromium } from 'playwright'
import sharp from 'sharp'
import fs from 'node:fs/promises'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage()
const { blessings, sheet, uv, wingSheet, wingUV, residence, flatsUV } = await page.evaluate(() => {
  const can = document.createElement('canvas'),
    W = (can.width = 2048),
    H = (can.height = 2048),
    c = can.getContext('2d')
  let uv = {}
  let seed = 42732
  const rng = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const crimson = '#ae1e13',
    red = '#9c1c12',
    paper = '#ffebbc',
    ivory = '#fff4d9',
    green = '#143b38',
    black = '#191813',
    blue = '#102635'
  const kai = '"BiauKai", "Kaiti TC", "STKaiti",serif',
    ming = '"Songti TC","LiSong Pro",serif',
    hei = '"Heiti TC","PingFang TC",sans-serif'
  const brush = '"Weibei TC", "BiauKaiHK",serif',
    hkKai = '"BiauKaiHK","BiauKaiTC",serif',
    block = '"LiHei Pro","PingFang HK",sans-serif'
  function text(words, x, y, w, h, col = black, font = kai, weight = 700, stroke = 0) {
    c.fillStyle = c.strokeStyle = col
    c.font = weight + ' 150px ' + font
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    const metrics = c.measureText(words)
    const tw = metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight,
      th = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent
    c.save()
    c.translate(x, y)
    if (
      /^[一-鿿 ]+$/.test(words) &&
      (font === brush || font === hkKai || font === block || font.includes('BiauKaiHK'))
    ) {
      const size = Math.min(w / tw, h / th)
      c.scale(size, size)
    } else c.scale(w / tw, h / th)
    const cx = (metrics.actualBoundingBoxLeft - metrics.actualBoundingBoxRight) / 2,
      cy = (metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2
    c.fillText(words, cx, cy)
    if (stroke) {
      c.lineJoin = font === brush ? 'bevel' : 'miter'
      c.lineWidth = stroke
      c.strokeText(words, cx, cy)
    }
    c.restore()
  }
  function rect(x, y, w, h, col) {
    c.fillStyle = col
    c.fillRect(x, y, w, h)
  }
  function frame(x, y, w, h, col, sz = 2) {
    c.lineWidth = sz
    c.strokeStyle = col
    c.strokeRect(x, y, w, h)
  }
  function tile(name, x, y, w, h, bg, paint, wear = 0.6) {
    c.save()
    c.translate(x, y)
    c.beginPath()
    c.rect(0, 0, w, h)
    c.clip()
    uv[name] = [(x + 2) / W, (y + 2) / H, (w - 4) / W, (h - 4) / H]
    rect(0, 0, w, h, bg)
    paint(w, h)
    const grad = c.createLinearGradient(0, 0, 11, h)
    grad.addColorStop(0, '#301e0f75')
    grad.addColorStop(0.08, '#9d5c160f')
    grad.addColorStop(0.88, '#9d5c1603')
    grad.addColorStop(1, '#542a1363')
    c.fillStyle = grad
    c.fillRect(0, 0, w, h)
    for (let i = 0; i < w * h * 0.06; i++) {
      const a = rng() * w,
        b = rng() * h
      const edge = Math.min(a, b, w - a, h - b)
      const t = (edge < 7 ? 4 : 1) * wear
      c.globalAlpha = rng() * 0.48
      c.fillStyle = rng() < 0.7 ? '#2f1d0c' : '#e7c9a4'
      c.fillRect(a, b, 0.5 + rng() * 2 * t, 0.5 + rng() * 4 * t)
      if (rng() < 0.018 && edge < 35) {
        c.globalAlpha = rng() * 0.35
        c.fillStyle = '#542004'
        c.fillRect(a, b, rng() * 3 * t, rng() * h * 0.22)
      }
    }
    c.restore()
  }
  function vertical(name, x, w, h, chars, bg, fg, sub, mark) {
    tile(name, x, 0, w, h, bg, () => {
      frame(10, 10, w - 20, h - 20, fg, 4)
      frame(17, 17, w - 34, h - 34, fg, 1)
      const y = mark ? 178 : 34,
        dy = (h - y - (sub ? 92 : 24)) / chars.length
      if (mark) {
        c.save()
        c.translate(w / 2, 95)
        c.fillStyle = fg
        c.beginPath()
        c.arc(0, 0, 66, 0, Math.PI * 2)
        c.fill()
        c.fillStyle = bg
        c.fill(
          new Path2D(
            'M0 -36 C-38 -60 -53 -29 -35 4 C-28 18 -29 48 -17 48 C-7 49 -11 11 0 11 C12 11 7 49 17 48 C29 47 27 20 37 4 C54 -30 33 -58 0 -36Z',
          ),
        )
        c.restore()
      }
      for (let [i, k] of [...chars].entries()) {
        text(
          k,
          w * 0.5,
          y + dy * (i + 0.5),
          w * 0.78,
          dy * 0.82,
          fg,
          { tooth: brush, store: brush, lodge: '"BiauKaiHK",serif', plumber: block, clinic: ming }[name],
          700,
          2,
        )
      }
      if (sub) text(sub, w * 0.5, h - 51, w * 0.76, 36, fg, 'Georgia', 700)
    })
  }
  vertical('tooth', 0, 266, 1050, '華安牙科', ivory, crimson, 'DENTIST', true)
  vertical('store', 266, 240, 960, '德記士多', '#a81309', '#ffdf93', 'TAK KEE')
  vertical('lodge', 506, 240, 960, '龍津冰室', '#12201d', '#ff4729', 'CAFÉ')
  vertical('plumber', 746, 218, 960, '永興水電', '#083c37', '#ffdc98', '3-71972')
  vertical('clinic', 964, 174, 960, '鑲牙補牙', '#dbc89d', '#59201c')
  function wide(n, x, y, w, h, title, sub, bg, fg) {
    tile(n, x, y, w, h, bg, () => {
      frame(10, 10, w - 20, h - 20, fg, 3)
      frame(16, 16, w - 32, h - 32, fg, 1)
      // Set shop names on evenly spaced centres like individual cut-out letters.
      if (n === 'grocer' || n === 'dentist') {
        const chars = [...title.replaceAll(' ', '')]
        const pitch = (w * (n === 'grocer' ? 0.84 : 0.89)) / chars.length
        chars.forEach((ch, i) =>
          text(
            ch,
            w / 2 + (i - (chars.length - 1) / 2) * pitch,
            h * 0.39,
            pitch * 0.96,
            h * 0.53,
            fg,
            brush,
            700,
            n === 'grocer' ? 5 : 3,
          ),
        )
      } else {
        text(
          title,
          w / 2,
          h * (sub ? 0.395 : 0.5),
          w * 0.88,
          h * (sub ? 0.48 : 0.65),
          fg,
          { street: block, lane: block, hours: block, forbid: block }[n] ?? kai,
          700,
          2,
        )
      }
      if (sub) text(sub, w / 2, h * 0.806, w * 0.82, h * 0.122, fg, ming, 700)
    })
  }
  wide(
    'grocer',
    1138,
    0,
    910,
    238,
    '德 記 士 多',
    '香 煙 酒 水　　糧 油 雜 貨　　電 話 三 ‧ 七 一 八 二 二',
    '#ede3bd',
    crimson,
  )
  wide(
    'dentist',
    1138,
    238,
    910,
    232,
    '華安牙科醫所',
    'W A H   O N    D E N T A L   S U R G E R Y',
    '#103634',
    paper,
  )
  wide('street', 1138, 470, 910, 246, '龍 津 路', 'L U N G   C H U N   R O A D', ivory, black)
  wide(
    'lane',
    1138,
    716,
    910,
    244,
    '龍 津 後 街',
    'L U N G   C H U N   B A C K   S T R E E T',
    '#0b2b46',
    ivory,
  )
  wide('temple', 0, 1050, 580, 172, '出 入 平 安', '', '#a00803', '#f6bc62')
  wide('forbid', 580, 1050, 440, 172, '嚴禁棄置垃圾', '', '#ebd5a1', crimson)
  wide('hours', 1020, 1050, 560, 172, '今日休診', 'C L O S E D', '#e4d9bd', red)
  wide('exit', 1580, 1050, 468, 172, '← 出 口', 'E X I T', '#124838', '#e7e8bb')
  // Old enamel address plates, black lettering with a rolled edge and slotted screws.
  // Keep the existing UV rectangles so the miniature mailbox plates match the doors.
  const enamelWhite = '#f7f7ef'
  const enamelInk = '#17191b'
  function addressPlate(w, h, street, number) {
    const scale = w / 168
    frame(5 * scale, 5 * scale, w - 10 * scale, h - 10 * scale, enamelInk, 2.5 * scale)
    text(street, w * 0.5, h * 0.196, w * 0.645, h * 0.175, enamelInk, hei, 700)
    rect(w * 0.16, h * 0.331, w * 0.68, 1.25 * scale, enamelInk)
    text(
      number,
      w * 0.5,
      h * 0.641,
      w * (number.length === 2 ? 0.535 : 0.62),
      h * 0.498,
      enamelInk,
      'Arial',
      700,
    )
    for (const side of [1, -1]) {
      const x = w * (0.5 + side * 0.424),
        y = h * 0.524
      c.save()
      c.translate(x, y)
      c.rotate(side * 0.63)
      for (const [r, col] of [
        [4.8, '#85481a61'],
        [3.35, '#352e23'],
        [2.51, '#b3a48c'],
      ]) {
        c.fillStyle = col
        c.beginPath()
        c.arc(0, 0, scale * r, 0, 2 * Math.PI)
        c.fill()
      }
      rect(-2.3 * scale, -0.51 * scale, 4.6 * scale, scale, '#322e25')
      c.restore()
    }
  }
  for (let i = 0; i < 6; i++) {
    const num = ['12', '14', '16', '18', '20', '22'][i]
    tile(
      'number' + i,
      i * 168,
      1222,
      168,
      128,
      enamelWhite,
      (w, h) => addressPlate(w, h, '龍 津 路', num),
      0.4,
    )
  }
  for (const [i, chars] of [
    '一帆風順年年好',
    '萬事如意步步高',
    '生意興隆通四海',
    '財源廣進達三江',
  ].entries()) {
    tile('lucky' + i, i * 104, 1350, 104, 698, '#b70702', (w, h) => {
      frame(7, 7, w - 14, h - 14, '#efad37')
      for (let [j, k] of [...chars].entries())
        text(k, w / 2, 63 + j * 95, 76, 77, i < 2 ? '#2d1009' : '#e2a535', kai, 900, 4)
    })
  }
  tile('god', 416, 1350, 268, 498, '#660300', (w, h) => {
    frame(16, 16, w - 32, h - 32, '#d58b37', 4)
    frame(24, 24, w - 48, h - 48, '#db8131')
    for (const [i, k] of [...'門口土地財神'].entries()) text(k, 134, 63 + i * 74, 65, 62, '#ffce79', ming)
    for (let i of [-1, 1])
      for (const [j, k] of [...(i < 0 ? '四季保平安' : '八方來進寶')].entries())
        text(k, w / 2 + i * 76, 105 + j * 70, 32, 42, '#e0a662')
  })
  tile('meter', 684, 1350, 300, 300, '#161816', () => {
    c.fillStyle = '#e9e2cd'
    c.beginPath()
    c.arc(150, 150, 139, 0, Math.PI * 2)
    c.fill()
    for (let i = 0; i < 65; i++) {
      c.save()
      c.translate(150, 150)
      c.rotate(i * 0.077 - 2.46)
      rect(-2, -129, 3, i % 5 ? 10 : 18, '#302813')
      c.restore()
    }
    text('H K W', 150, 68, 80, 18, black, hei)
    rect(63, 98, 174, 44, black)
    text('0 3 7 5 2', 150, 120, 150, 29, ivory, hei)
    text('m³', 150, 174, 37, 24)
    rect(145, 197, 7, 60, crimson)
  })
  tile('warning', 1008, 1222, 420, 514, paper, () => {
    text('九 龍 寨 城 街 坊 福 利 會', 210, 41, 350, 25, black, ming)
    text('停 水 通 告', 210, 115, 348, 68, red, ming)
    rect(30, 175, 360, 3, red)
    for (const [i, str] of [
      '茲因龍津後街水喉損壞',
      '本月十四日晚七時起',
      '暫停供水，直至另行通知。',
      '各住戶請預先儲水備用。',
      '不便之處，敬希原諒。',
    ].entries())
      text(str, 210, 218 + i * 43, 344, 29, black, ming)
    text('一九八九年三月十三日', 240, 463, 264, 24, red, ming)
  })
  tile('sale', 1428, 1222, 348, 514, '#e4d48c', () => {
    text('出租', 174, 90, 283, 119, red, kai)
    text('大 小 房 間', 174, 213, 284, 45, black, kai)
    text('水電齊備', 174, 288, 226, 42, black, kai)
    text('即租即住', 174, 360, 226, 42, black, kai)
    text('3-71428', 174, 450, 258, 54, red, 'Georgia')
  })
  tile('fortune', 1776, 1222, 272, 272, '#af0904', () => {
    frame(14, 14, 244, 244, '#efb848', 4)
    text('福', 136, 136, 206, 204, '#f1b342', kai, 900)
  })
  tile('brass', 1776, 1494, 272, 242, '#bbb292', () => {
    text('MEI   HING', 136, 33, 218, 24)
    rect(18, 66, 236, 58, black)
    text('0 4 2 1 3 5', 136, 95, 202, 33, ivory, hei)
    text('220 V     50 Hz', 136, 154, 187, 20, black, hei)
    text('MADE IN HONG KONG', 136, 197, 190, 12, black, hei)
  })
  tile('label', 684, 1650, 300, 398, '#843c19', () => {
    rect(0, 50, 300, 244, '#dcaa45')
    text('雙鳳', 150, 119, 227, 105, red, kai)
    text('特 級 生 抽', 150, 233, 240, 51, green, kai)
    text('上 海 出 品', 150, 345, 200, 31, paper, ming)
  })
  tile('carton', 984, 1736, 580, 312, '#c99968', () => {
    frame(16, 16, 548, 280, '#641c0e', 4)
    text('香 港 製 造', 290, 64, 334, 45, '#4d321f', ming)
    text('小 心 輕 放', 290, 166, 422, 102, '#6d190a', kai)
    text('THIS   SIDE   UP      ↑ ↑', 290, 261, 310, 26, '#281809', hei)
  })
  tile('ad', 1564, 1736, 484, 312, '#c8270d', () => {
    text('冰 凍 汽 水', 242, 113, 401, 126, paper, kai)
    text('四 季 供 應', 242, 234, 312, 45, paper, ming)
  })
  const first = { sheet: can.toDataURL(), uv }
  uv = {}
  rect(0, 0, W, H, '#201a18')
  function disk(x, y, r, col) {
    c.beginPath()
    c.arc(x, y, r, 0, Math.PI * 2)
    c.fillStyle = col
    c.fill()
  }
  function pig(x, y, r, col, bg) {
    c.save()
    c.translate(x, y)
    c.scale(r / 100, r / 100)
    disk(0, 0, 98, col)
    disk(0, 0, 92, bg)
    disk(0, 0, 88, col)
    c.fillStyle = bg
    c.beginPath()
    c.moveTo(76, -22)
    c.bezierCurveTo(52, -15, 59, -37, 39, -35)
    c.lineTo(45, -55)
    c.lineTo(19, -42)
    c.bezierCurveTo(-49, -54, -59, -13, -56, 10)
    c.lineTo(-52, 42)
    c.lineTo(-40, 42)
    c.lineTo(-30, 24)
    c.lineTo(-22, 43)
    c.lineTo(-12, 43)
    c.lineTo(-16, 27)
    c.lineTo(14, 26)
    c.lineTo(16, 41)
    c.lineTo(27, 41)
    c.lineTo(35, 21)
    c.lineTo(34, 36)
    c.lineTo(42, 36)
    c.lineTo(48, 15)
    c.quadraticCurveTo(53, 5, 76, 1)
    c.closePath()
    c.fill()
    disk(45, -19, 4.5, col)
    c.beginPath()
    c.moveTo(-51, -5)
    c.bezierCurveTo(-88, -17, -58, -40, -58, -18)
    c.bezierCurveTo(-59, -9, -77, -17, -71, -38)
    c.lineWidth = 4
    c.strokeStyle = bg
    c.stroke()
    c.restore()
  }
  tile(
    'wing',
    0,
    0,
    2048,
    348,
    '#f7edd7',
    () => {
      frame(8, 8, 2032, 332, '#733222', 5)
      frame(17, 17, 2014, 314, red, 2)
      pig(189, 171, 127, red, ivory)
      for (const [i, v] of Array.from('榮記鮮肉').entries())
        text(v, 514 + i * 350, 148, 286, 212, '#941508', brush, 700, 6)
      text('W I N G    K E E       •       P O R K    S T A L L', 1044, 289, 1196, 39, red, 'Georgia', 800)
      rect(1818, 43, 173, 254, red)
      text('正', 1905, 109, 104, 88, ivory, kai, 700, 3)
      text('斗', 1905, 227, 99, 94, ivory, kai, 700, 3)
    },
    1.45,
  )
  tile(
    'dial',
    0,
    348,
    610,
    610,
    '#2f3629',
    () => {
      disk(305, 305, 302, paper)
      disk(305, 305, 289, '#89816a')
      disk(305, 305, 287, '#ffeedd')
      c.save()
      c.translate(305, 305)
      for (let i = 0; i < 200; i++) {
        const a = (i * Math.PI) / 100
        const s = i % 10 === 0 ? 39 : i % 5 === 0 ? 27 : 15
        const base = i % 20 === 0 ? red : black
        c.save()
        c.rotate(a)
        rect(-1, -281, i % 10 === 0 ? 5 : 2, s, base)
        c.restore()
        if (i % 10 === 0)
          text(String(i / 10), 210 * Math.sin(a), -210 * Math.cos(a), i >= 100 ? 45 : 20, 34, base, hei)
      }
      c.restore()
      text('公平', 305, 192, 132, 41, green, ming)
      text('FOOK   LEE', 305, 244, 109, 13, black, hei)
      text('20 kg  ×  100 g', 305, 398, 136, 19, black, hei)
      text('香 港 製 造', 305, 434, 124, 21, red, ming)
    },
    0.26,
  )
  tile('calendar', 610, 348, 454, 610, ivory, () => {
    rect(0, 0, 454, 126, red)
    text('永 盛 米 行', 227, 61, 393, 82, ivory, kai, 900, 3)
    text('一九八九年　三月', 227, 168, 367, 46, black, ming)
    text('14', 225, 330, 314, 217, black, 'Georgia', 800)
    rect(16, 472, 422, 2, red)
    text('星期二', 222, 520, 217, 54, red, ming)
    text('乙 巳 時 宜 祭 祀', 227, 579, 221, 19, black, kai)
  })
  tile('tag', 1064, 348, 420, 590, '#e6c265', () => {
    frame(13, 14, 394, 563, '#832013', 5)
    text('今日肉價', 209, 90, 345, 84, red, brush, 700, 3)
    rect(21, 144, 373, 6, red)
    for (const [i, kind] of ['排 骨', '豬 腩', '瘦 肉', '梅 頭', '豬 手'].entries()) {
      const y = 203 + i * 76
      text(kind, 111, y, 137, 52, black, kai)
      text(['$ 18', '$ 12', '$ 16', '$ 14', '$ 9'][i], 284, y, 123, 42, red, kai)
      rect(40, y + 33, 325, 1, red)
    }
  })
  tile(
    'stop',
    1484,
    348,
    564,
    452,
    '#d4c29b',
    () => {
      frame(12, 12, 540, 428, red, 3)
      text('收檔前', 281, 102, 368, 93, black, kai, 700, 3)
      text('記住閂水喉', 283, 246, 505, 104, red, kai, 700, 4)
      text('熄 埋 盞 燈', 283, 373, 367, 65, black, kai, 700, 3)
    },
    0.9,
  )
  tile('radio', 1484, 800, 564, 158, '#363c2b', () => {
    for (let j = 0; j < 64; j++) rect(13 + j * 8.42, 49, 1.5, j % 5 ? 20 : 38, ivory)
    text('5 4     6 0     7 0     8 0     1 0 0     1 2 0     1 6 0', 281, 27, 520, 17, ivory, hei)
    text('8 8       9 2       9 6       1 0 0        1 0 4      1 0 8', 280, 112, 509, 16, '#ffa659', hei)
    rect(366, 9, 5, 142, '#ff5510')
  })
  tile('column', 0, 958, 305, 1088, '#a00e0a', () => {
    frame(10, 10, 285, 1068, paper, 5)
    pig(152, 146, 113, paper, red)
    for (let [i, v] of Array.from('榮記肉檔').entries())
      text(v, 152, 361 + i * 196, 211, 171, paper, brush, 700, 5)
  })
  for (const [i, v] of ['腩肉', '排骨', '梅頭', '瘦肉'].entries()) {
    tile('price' + i, 305 + 194 * i, 958, 194, 387, '#ffe5b9', () => {
      frame(7, 7, 180, 373, red, 4)
      text(v, 99, 101, 158, 92, black, hkKai, 600, 4)
      text(['12', '18', '14', '16'][i], 96, 230, 152, 118, red, kai, 900, 5)
      text('元 斤', 97, 335, 123, 38, black, kai)
    })
  }
  tile('exitLane', 1081, 958, 967, 232, '#174038', () => {
    frame(7, 6, 953, 219, paper, 5)
    text('天   井   後   街', 485, 91, 754, 116, ivory, ming, 700)
    text('TIN   TSENG   BACK   LANE', 483, 186, 611, 30, ivory, 'Georgia')
  })
  tile('left', 1081, 1190, 967, 238, ivory, () => {
    frame(7, 7, 953, 224, green, 6)
    text('←', 157, 114, 205, 106, green, hei)
    text('通 往 天 井', 598, 117, 578, 146, green, kai, 900, 3)
  })
  tile('work', 305, 1345, 776, 259, '#77331b', () => {
    text('工 場 重 地', 389, 91, 622, 106, paper, ming)
    text('閒 人 免 進', 390, 202, 394, 51, paper, ming)
  })
  tile('bench', 305, 1604, 1259, 257, '#af1a13', () => {
    text('新 鮮 上 肉', 629, 122, 1020, 167, paper, brush, 700, 5)
  })
  tile('tilePig', 1565, 1428, 480, 480, ivory, () => pig(240, 240, 224, red, ivory))
  const previous = { ...first, wingSheet: can.toDataURL(), wingUV: uv }
  c.clearRect(0, 0, W, H)
  uv = {}
  for (let i = 0; i < 7; i++) {
    tile(
      'unit' + i,
      i * 288,
      0,
      288,
      168,
      enamelWhite,
      (w, h) => addressPlate(w, h, '龍 津 路 廿 二 號', String(201 + i)),
      0.46,
    )
  }
  tile('list', 0, 168, 668, 904, '#dbc299', () => {
    frame(18, 18, 632, 868, blue, 4)
    text('龍 津 樓', 334, 112, 439, 118, blue, kai, 700, 3)
    text('L U N G   C H U N   M A N S I O N', 334, 207, 419, 24, blue, 'Georgia')
    rect(36, 248, 596, 3, blue)
    text('二 樓 住 戶 名 冊', 334, 302, 419, 62, red, ming)
    for (const [i, family] of ['梁 宅', '美華洋服', '陳先生', '馮 婆 婆', '黃 宅', '德記麻雀'].entries()) {
      const y = 403 + i * 76
      rect(54, y - 39, 545, 2, black)
      text(String(201 + i), 136, y, 103, 49, blue, 'Georgia')
      text(family, 402, y, 185 + 22 * (family.length - 3), 55, black, i === 3 ? kai : ming)
    }
    rect(228, 363, 2, 453, blue)
    rect(54, 817, 545, 3, blue)
    text('管 理 處 示     一 九 八 九 年 三 月', 334, 852, 401, 25, red, ming)
  })
  tile('shop', 668, 168, 288, 904, '#61180e', () => {
    frame(10, 10, 268, 884, '#edc783', 6)
    frame(24, 24, 240, 856, paper, 2)
    for (const [i, k] of [...'美華洋服'].entries())
      text(k, 144, 145 + i * 183, 183, 164, '#ffeac6', kai, 800, 5)
    text('M E I   W A H', 144, 831, 206, 37, paper, 'Georgia')
  })
  tile('room', 956, 168, 1092, 264, enamelWhite, () => {
    frame(9, 9, 1074, 246, enamelInk, 5)
    rect(300, 22, 3, 220, enamelInk)
    text('2/F', 153, 132, 218, 132, enamelInk, 'Arial')
    text('二 樓 住 宅', 674, 111, 528, 124, enamelInk, ming)
    text('2 0 1    —    2 0 6', 674, 211, 369, 36, enamelInk, 'Arial')
  })
  tile('quiet', 956, 432, 1092, 250, paper, () => {
    frame(11, 11, 1070, 228, red, 5)
    text('夜 深 請 勿 喧 嘩', 546, 122, 932, 148, red, kai, 700, 4)
  })
  tile(
    'memo',
    956,
    682,
    662,
    390,
    '#ebd9b7',
    () => {
      for (let i = 0; i < 9; i++) rect(10, 42 + i * 42, 642, 1, '#32526880')
      c.save()
      c.translate(318, 180)
      c.rotate(-0.064)
      text('阿仔：', -180, -104, 201, 64, blue, kai, 500)
      text('記住等埋佢先。', 8, 2, 530, 83, blue, kai, 500)
      text('婆婆', 194, 122, 147, 56, blue, kai, 500)
      c.restore()
    },
    1.6,
  )
  tile('board', 1618, 682, 430, 390, '#8d130b', () => {
    frame(12, 12, 406, 366, '#d7ac64', 7)
    text('二樓', 215, 161, 346, 218, paper, kai, 800, 6)
    text('2  /  F', 215, 317, 145, 64, paper, 'Georgia')
  })
  // Half-height atlas. Increase the vertical component of each UV rectangle.
  for (const r of Object.values(uv)) {
    r[1] *= 2
    r[3] *= 2
  }
  const strip = document.createElement('canvas')
  strip.width = 2048
  strip.height = 1024
  strip.getContext('2d').drawImage(can, 0, 0, 2048, 1072, 0, 0, 2048, 1024)
  for (const r of Object.values(uv)) {
    r[1] *= 1024 / 1072
    r[3] *= 1024 / 1072
  }
  // Eight red-paper strips and four square labels. Bake ink and paper together.
  can.width = 1024
  can.height = 512
  rect(0, 0, 1024, 512, '#771710')
  seed = 1926
  const rows = [
    '天增歲月人增壽',
    '春滿乾坤福滿門',
    '一帆風順年年好',
    '萬事如意步步高',
    '家和人順添百福',
    '竹報平安納千祥',
    '出入平安',
    '學業進步',
  ]
  for (const [n, chars] of rows.entries()) {
    const pair = Math.floor(n / 2),
      col = ['#23170d', '#ffd27b', '#241307', '#ffdd93'][pair]
    tile(
      'strip',
      n * 112,
      0,
      112,
      512,
      ['#d52813', '#a51409', '#ea371b', '#b5170b'][pair],
      () => {
        if (pair !== 2) frame(10, 9, 92, 494, '#f4b25e99', 1.8)
        for (const [j, k] of [...chars].entries()) {
          c.save()
          c.translate(56 + rng() * 2 - 1, 21 + ((j + 0.5) * 470) / chars.length)
          c.rotate((rng() - 0.5) * 0.025)
          const size = chars.length === 4 ? 82 : 62
          text(k, 0, 0, size, size, col, [hkKai, brush, hkKai, brush][pair], 700, pair === 2 ? 5 : 3)
          c.restore()
        }
        rect(79, 482, 12, 13, '#731408')
        frame(80, 483, 10, 11, '#ffcc89', 1)
      },
      1.15,
    )
  }
  for (const [i, word] of ['福', '春', '吉', ''].entries()) {
    tile('detail', 896, 128 * i, 128, 128, i === 3 ? '#f2d6a3' : '#c7190b', () => {
      frame(10, 10, 108, 108, i === 3 ? '#a0442e' : '#efad55', 2)
      if (word) {
        c.save()
        c.translate(64, 64)
        c.rotate(Math.PI / 4)
        text(word, 0, 0, 76, 76, i === 1 ? '#21100a' : '#ffce70', i === 2 ? hkKai : brush, 600, 2)
        c.restore()
      } else {
        text('榮記鮮肉', 64, 28, 94, 24, '#852918', brush)
        for (let j = 0; j < 4; j++) {
          rect(16, 42 + 18 * j, 96, 1, '#ad6947')
          text(
            ['梅頭', '腩肉', '排骨', '合計'][j] + '   ' + [14, 12, 18, 44][j],
            60,
            52 + j * 18,
            75,
            14,
            '#303035',
            hkKai,
          )
        }
      }
    })
  }
  return { ...previous, blessings: can.toDataURL(), residence: strip.toDataURL(), flatsUV: uv }
})
await browser.close()
await sharp(Buffer.from(blessings.split(',')[1], 'base64'))
  .webp({ quality: 96 })
  .toFile('public/photographs/blessings.webp')
if (!process.argv.includes('--street')) {
  await sharp(Buffer.from(residence.split(',')[1], 'base64'))
    .webp({ quality: 94 })
    .toFile('public/photographs/residence.webp')
  await fs.writeFile(
    'tools/world/flat-labels.ts',
    '// Generated by tools/lettering.mjs\nexport const flatNames = ' +
      JSON.stringify(flatsUV, null, 2) +
      ' as const\n',
  )
}
if (process.argv.includes('--flats')) process.exit(0)
await sharp(Buffer.from(wingSheet.split(',')[1], 'base64'))
  .webp({ quality: 92 })
  .toFile('public/photographs/wing.webp')
if (!process.argv.includes('--street'))
  await fs.writeFile(
    'tools/world/market-labels.ts',
    '// Generated by tools/lettering.mjs\nexport const wingNames = ' +
      JSON.stringify(wingUV, null, 2) +
      ' as const\n',
  )
if (!process.argv.includes('--market')) {
  await sharp(Buffer.from(sheet.split(',')[1], 'base64'))
    .webp({ quality: 94 })
    .toFile('public/photographs/signs.webp')
  if (!process.argv.includes('--street'))
    await fs.writeFile(
      'tools/world/labels.ts',
      '// Generated by tools/lettering.mjs\nexport const names = ' +
        JSON.stringify(uv, null, 2) +
        ' as const\n',
    )
}
