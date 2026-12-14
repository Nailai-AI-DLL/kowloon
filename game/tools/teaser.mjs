// Version for the public feed. Cut to the original title before the answer.
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { rename } from 'node:fs/promises'
const dir = 'releases/02B.1/'
const out = '.cache/teaser.mp4'
const filter = [
  '[0:v]trim=end_frame=535,setpts=PTS-STARTPTS,fade=out:start_frame=522:nb_frames=13[a]',
  '[0:v]trim=start_frame=673,setpts=PTS-STARTPTS[b]',
  '[a][b]concat=n=2:v=1:a=0[v]',
  '[0:a]atrim=end=18.4,afade=t=out:st=17.7:d=0.68,apad,atrim=end=20.966667[mix]',
].join(';')
execFileSync(
  'ffmpeg',
  [
    '-v',
    'error',
    '-y',
    '-i',
    dir + 'Wait-for-Him.mp4',
    '-filter_complex',
    filter,
    '-map',
    '[v]',
    '-map',
    '[mix]',
    '-c:v',
    'libx264',
    '-crf',
    '18',
    '-preset',
    'fast',
    '-maxrate',
    '10M',
    '-bufsize',
    '18M',
    '-pix_fmt',
    'yuv420p',
    '-r',
    '30',
    '-c:a',
    'aac',
    '-b:a',
    '192k',
    '-movflags',
    '+faststart',
    out,
  ],
  { stdio: 'inherit' },
)
const meta = JSON.parse(
  execFileSync(
    'ffprobe',
    [
      '-v',
      'error',
      '-show_entries',
      'stream=codec_name,width,height,duration,nb_frames,avg_frame_rate,channels',
      '-of',
      'json',
      out,
    ],
    { encoding: 'utf8' },
  ),
)
const [video, audio] = meta.streams
assert.equal(video.nb_frames, '629')
assert.equal(audio.channels, 2)
assert.ok(Math.abs(video.duration - audio.duration) < 0.05)
await rename(out, dir + 'Kowloon-X.mp4')
console.log(meta.streams)
