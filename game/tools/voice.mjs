// Package the selected, locally synthesized Cantonese takes. Never bundle models
// or fallback system voices with the public game. See docs/voices.md.
import { execFileSync } from 'node:child_process'
const clips = [
  ['clock', 'weather12', true],
  ['rain', 'weather20', true],
  ['mist', 'weather30', true],
  ['notice', 'area1', true],
  ['request', 'tapB1', false],
  ['thanks', 'thanks2', false],
  ['lights', 'light0', false],
]
for (const [name, take, broadcast] of clips) {
  const dest = 'public/sound/' + name + '.mp3'
  const filter = broadcast
    ? 'highpass=f=270,lowpass=f=3450,equalizer=f=1270:t=q:w=1:g=2.2,loudnorm=I=-18:LRA=8:TP=-3'
    : 'highpass=f=95,lowpass=f=6800,asetrate=45500,aresample=48000,loudnorm=I=-19:LRA=9:TP=-3'
  execFileSync('ffmpeg', [
    '-v',
    'error',
    '-y',
    '-i',
    '.cache/voices/' + take + '.wav',
    '-af',
    filter,
    '-ac',
    '1',
    '-ar',
    '32000',
    '-map_metadata',
    '-1',
    '-b:a',
    '80k',
    dest,
  ])
  const duration = execFileSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', dest],
    { encoding: 'utf8' },
  )
  console.log(name, +duration)
}
