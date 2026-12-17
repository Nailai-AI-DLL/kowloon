import sharp from 'sharp'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
const dir = '.cache/r20/walk/',
  out = 'releases/01-R20/'
for (const side of ['before', 'after'])
  for (let i = 0; i < 744; i++)
    if (!fs.existsSync(dir + side + String(i).padStart(4, '0') + '.jpg')) throw Error(side + i)
const stages = [
  [0, 4, '門口土地', 'SHRINE'],
  [4, 8.6, '德記士多', 'TAK KEE STORE'],
  [8.6, 13.5, '住宅門前', 'TENEMENTS'],
  [13.5, 20, '榮記鮮肉', 'BUTCHER'],
  [20, 25, '肉檔側巷', 'SIDE LANE'],
  [25, 31, '龍津樓梯口', 'STAIRWELL'],
]
for (const [i, [, , cn, en]] of stages.entries()) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="720">
<rect width="1920" height="720" fill="#0e1415"/>
<g font-family="PingFang HK, sans-serif" fill="#f7e9c8">
<text x="36" y="59" font-size="34" letter-spacing="7">九龍寨城</text>
<text x="258" y="57" font-family="Helvetica" font-size="20" fill="#abb7ad" letter-spacing="5">KOWLOON   /   CHAPTER 01</text>
<text x="1882" y="57" font-size="24" text-anchor="end" letter-spacing="4">城寨夜色　·　光影對照</text>
<text x="37" y="688" font-size="26" letter-spacing="4">0${i + 1}　${cn}　<tspan font-family="Helvetica" font-size="17" fill="#b6bfb9">${en}</tspan></text>
<g fill="#5c6562">${stages.map((_, k) => `<rect x="${805 + k * 53}" y="677" width="44" height="4" fill="${k === i ? '#ffcf83' : '#53605c'}"/>`).join('')}</g>
<text x="1882" y="687" font-family="Helvetica" font-size="17" fill="#abb7ad" text-anchor="end" letter-spacing="3">R16　 /　 R20　　 24 FPS　　 SYNC WALK</text>
</g></svg>`
  await sharp(Buffer.from(svg))
    .png()
    .toFile(dir + 'bar' + i + '.png')
}
const inputs = ['-y', '-loglevel', 'error']
for (const s of ['before', 'after']) inputs.push('-framerate', '24', '-i', dir + s + '%04d.jpg')
for (let i = 0; i < stages.length; i++) inputs.push('-i', dir + 'bar' + i + '.png')
const graph = [
  '[0:v][1:v]hstack=inputs=2[street]',
  '[2:v]loop=loop=743:size=1:start=0,setpts=N/(24*TB)[base0]',
]
for (let i = 1; i < stages.length; i++)
  graph.push(`[base${i - 1}][${2 + i}:v]overlay=enable='gte(t,${stages[i][0]})'[base${i}]`)
graph.push(
  '[base5][street]overlay=0:90:shortest=1,drawbox=x=959:y=90:w=2:h=540:color=black:t=fill,format=yuv420p[out]',
)
for (let j = 0; j < inputs.length; j++)
  if (inputs[j] === '-i' && inputs[j + 1].endsWith('.png')) {
    inputs.splice(j, 0, '-framerate', '24')
    j += 2
  }
execFileSync(
  'ffmpeg',
  [
    ...inputs,
    '-filter_complex',
    graph.join(';'),
    '-map',
    '[out]',
    '-frames:v',
    '744',
    '-c:v',
    'libx264',
    '-threads',
    '4',
    '-preset',
    'fast',
    '-crf',
    '16',
    '-movflags',
    '+faststart',
    out + 'Kowloon-R16-R20.mp4',
  ],
  { stdio: 'inherit' },
)
