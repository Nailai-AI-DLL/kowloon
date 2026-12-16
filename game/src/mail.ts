import { pickLanguage as tr } from './i18n'
import './mail.css'

// Each envelope corresponds to a distinct playable checkpoint. The skybridge
// and 204 share the same kitchen exit, including the bucket interaction.
const letters = [
  ['street', '01', '寨城入口', 'The market', '寨城入口', '市場の入口', '시장 입구'],
  ['stairs', '02B', '龍津路', 'Lung Chun Road', '龙津路', '龍津路', '룽춘로'],
  ['207', '02B', '207 室門外', 'Outside 207', '207 室门外', '207号室の前', '207호 앞'],
  [
    '204',
    '03A · 03B',
    '204 室 → 天橋',
    '204 → Skybridge',
    '204 室 → 天桥',
    '204号室 → 渡り廊下',
    '204호 → 구름다리',
  ],
  ['door', '03C', '永興製衣', 'The workshop', '永兴制衣', '縫製工場', '봉제 공장'],
  ['dinner', '04A', '晚飯', 'Supper', '晚饭', '晩ご飯', '저녁 식사'],
  ['04b', '04B', '公廁', 'Public toilets', '公厕', '公衆便所', '공중화장실'],
  ['mirror', '04B', '洗手盆', 'The mirror', '洗手盆', '洗面台', '세면대'],
  ['barber', '04B', '永安理髮', 'The barber', '永安理发', '理髪店', '이발소'],
  ['album', '04B', '舊相簿', 'Photo album', '旧相册', '古いアルバム', '낡은 앨범'],
  ['04c', '04C', '理髮店後房', 'The back room', '理发店后房', '奥の部屋', '뒷방'],
  ['clinic', '04C', '仁安牙科', 'Dental clinic', '仁安牙科', '歯科医院', '치과'],
  ['beds', '04C', '床位住宅', 'The bunks', '床位住宅', '相部屋', '공동 숙소'],
  ['ming', '04C', '阿明的房間', 'Ming’s room', '阿明的房间', '阿明の部屋', '아밍의 방'],
  ['peephole', '04C', '207 室門內', 'Inside 207', '207 室门内', '207号室の中', '207호 안'],
] as const
const photo = 'photographs/letters.webp'
export function mailbox(start: (key: string) => void, volume: () => number) {
  const dialog = document.createElement('dialog')
  dialog.id = 'mailroom'
  dialog.setAttribute('aria-labelledby', 'mailTitle')
  dialog.innerHTML = `<div class="mailWrap">
 <header><h2 id="mailTitle"></h2><button id="mailClose" type="button"></button></header>
 <section><div class="cabinet"><div class="lintel"><i></i>龍 津 樓　信 箱<i></i></div><div id="boxes"></div></div>
 <div class="mailSide"><div class="print" aria-live="polite"><div class="negative"></div><div class="caption"><b></b><span></span></div></div>
 <div class="mailActions"><p></p><button id="mailStart"></button></div></div></section></div>`
  document.body.append(dialog)
  const get = (q: string) => dialog.querySelector<HTMLElement>(q)!
  const grid = get('#boxes'),
    card = get('.print'),
    image = get('.negative')
  let chosen = 0,
    ctx: AudioContext | undefined
  function rustle() {
    if (!volume() || !window.AudioContext) return
    try {
      const c = (ctx ??= new AudioContext())
      void c.resume().catch(() => {})
      const buf = c.createBuffer(1, Math.floor(c.sampleRate * 0.32), c.sampleRate)
      const samples = buf.getChannelData(0)
      let prev = 0
      for (let i = 0; i < samples.length; i++) {
        const t = i / c.sampleRate
        prev = 0.82 * prev + 0.18 * (Math.random() - 0.5)
        samples[i] =
          volume() *
          (prev * Math.sin(t * 9.81) * 0.45 + Math.exp(-t * 65) * (0.2 * Math.sin(t * 1040) + prev))
      }
      const source = c.createBufferSource()
      source.buffer = buf
      source.connect(c.destination)
      source.start()
    } catch {
      /* Audio is optional. */
    }
  }
  const boxes = letters.map(([key], i) => {
    const b = document.createElement('button')
    b.dataset.letter = key
    b.innerHTML = '<i></i><strong>' + String(i + 1).padStart(2, '0') + '</strong><span></span><em></em>'
    b.style.backgroundPosition = 'center,' + ((i * 27) % 100) + '% ' + ((i * 43) % 100) + '%'
    b.onclick = () => {
      select(i, true)
      rustle()
    }
    grid.append(b)
    return b
  })
  function select(i: number, animate = false) {
    chosen = i
    boxes.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)))
    const [, chapter, ...names] = letters[i]
    get('.caption b').textContent = tr(names)
    get('.caption span').textContent = chapter
    image.style.backgroundPosition = (i % 5) * 25 + '% ' + Math.floor(i / 5) * 50 + '%'
    get('.mailActions p').textContent =
      i === 14
        ? tr([
            '本章結局，包含劇透',
            'Chapter ending · Spoilers',
            '本章结局，包含剧透',
            '結末のネタバレあり',
            '챕터 결말 스포일러 포함',
          ])
        : tr([
            '從這裡重新開始，不會載入先前的行動。',
            'A fresh start here, without earlier actions.',
            '从这里重新开始，不会载入先前的行动。',
            'ここから新たに開始。以前の行動は引き継がれません。',
            '여기서 새로 시작합니다. 이전 행동은 이어지지 않습니다.',
          ])
    if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      card.getAnimations().forEach(a => a.cancel())
      const a = boxes[i].getBoundingClientRect(),
        b = card.getBoundingClientRect()
      const x = a.left + a.width / 2 - b.left - b.width / 2,
        y = a.top + a.height * 0.24 - b.top - b.height / 2
      card.animate(
        [
          { transform: 'translate(' + x + 'px,' + y + 'px) scale(.21,.03)', opacity: 0 },
          {
            transform: 'translate(' + x + 'px,' + (y - 25) + 'px) scale(.28) rotate(-7deg)',
            opacity: 1,
            offset: 0.25,
          },
          { transform: 'rotate(2deg)' },
        ],
        { duration: 460, easing: 'cubic-bezier(.2,.65,.25,1)' },
      )
    }
  }
  grid.onkeydown = e => {
    const cols = boxes.findIndex(b => b.offsetTop !== boxes[0].offsetTop)
    const delta = (
      { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols } as Record<string, number>
    )[e.key]
    if (!delta) return
    e.preventDefault()
    const n = boxes.indexOf(e.target as HTMLButtonElement) + delta
    if (boxes[n]) {
      boxes[n].focus()
      select(n, true)
    }
  }
  get('#mailClose').onclick = () => dialog.close()
  get('#mailStart').onclick = () => {
    dialog.close()
    start(letters[chosen][0])
  }
  dialog.onclose = () => {
    if (ctx) {
      void ctx.close()
      ctx = undefined
    }
  }
  return (initial: string) => {
    get('#mailTitle').textContent = tr([
      '章節選擇',
      'Chapter select',
      '章节选择',
      'チャプター選択',
      '챕터 선택',
    ])
    get('#mailStart').textContent = tr([
      '進入這段回憶',
      'Enter memory',
      '进入这段回忆',
      '記憶をたどる',
      '기억 속으로',
    ])
    get('#mailClose').textContent = tr(['返回', 'Back', '返回', '戻る', '뒤로']) + '　×'
    boxes.forEach((b, i) => {
      const [, , ...names] = letters[i]
      b.querySelector('span')!.textContent = tr(names)
    })
    for (const [k, path] of [
      ['wood', 'materials/wood.webp'],
      ['wall', 'materials/flake.webp'],
      ['photos', photo],
    ]) {
      dialog.style.setProperty(
        '--' + k,
        'url("' + (window.kowloonFiles?.[path] ?? new URL(path, document.baseURI).href) + '")',
      )
    }
    const idx = letters.findIndex(l => l[0] === initial)
    select(idx >= 0 ? idx : chosen)
    dialog.showModal()
    boxes[chosen].focus()
  }
}
