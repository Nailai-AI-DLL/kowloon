// Run with the dev server on 5189. This records only the game's own
// audio graph and WebGL canvas. Use "sample" to review framing first or
// "sound" to audition the soundtrack. "reuse" rechecks its timeline.
import { chromium } from 'playwright'
import { mkdir, writeFile, appendFile, rename, readFile } from 'node:fs/promises'
import { once } from 'node:events'
import { execFileSync, spawn } from 'node:child_process'

const dir = '.cache/04a-video'
const raw = dir + '/supper.webm'
const movie = dir + '/supper.mp4'
const target = 'releases/04A.1/Supper.mp4'
const fps = 24,
  frames = 1032
const sample = process.argv.includes('sample')
const listen = process.argv.includes('sound')
const reuse = process.argv.includes('reuse')
await mkdir(dir, { recursive: true })
await mkdir('releases/04A.1', { recursive: true })
if (!sample && !reuse) await writeFile(raw, '')
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--mute-audio'] })
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
let encoder, finished
try {
  // Keep only this recording page on the loaded build if another edit lands.
  await page.routeWebSocket('ws://127.0.0.1:5189/**', () => {})
  page.on('pageerror', e => console.error(e.message))
  page.on('console', m => {
    if (m.type() !== 'debug') console.log(m.text().slice(0, 720))
  })
  await page.exposeFunction('saveSound', data => appendFile(raw, Buffer.from(data, 'base64')))
  await page.exposeFunction('saveImage', async (frame, data) => {
    const image = Buffer.from(data, 'base64')
    if (sample) return writeFile(dir + '/frame-' + String(frame).padStart(4, '0') + '.jpg', image)
    if (!encoder) {
      encoder = spawn(
        'ffmpeg',
        [
          '-v',
          'error',
          '-y',
          '-f',
          'image2pipe',
          '-framerate',
          String(fps),
          '-c:v',
          'mjpeg',
          '-i',
          'pipe:0',
          '-i',
          raw,
          '-map',
          '0:v:0',
          '-map',
          '1:a:0',
          '-c:v',
          'libx264',
          '-pix_fmt',
          'yuv420p',
          '-preset',
          'fast',
          '-crf',
          '17',
          '-maxrate',
          '18M',
          '-bufsize',
          '36M',
          '-vf',
          'scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709',
          '-color_primaries',
          'bt709',
          '-color_trc',
          'bt709',
          '-colorspace',
          'bt709',
          '-c:a',
          'aac',
          '-b:a',
          '192k',
          '-ac',
          '2',
          '-ar',
          '48000',
          '-af',
          'volume=-0.6dB,afade=t=in:d=0.28,afade=t=out:st=40.16:d=2.73',
          '-t',
          String(frames / fps),
          '-movflags',
          '+faststart',
          movie,
        ],
        { stdio: ['pipe', 'inherit', 'inherit'] },
      )
      finished = once(encoder, 'exit')
    }
    if (!encoder.stdin.write(image)) await once(encoder.stdin, 'drain')
  })
  await page.goto('http://127.0.0.1:5189/?start=dinner&inspect&lang=zh-Hant')
  await page.waitForFunction(() => !!window.view, undefined, { timeout: 90000 })
  await page.evaluate(async record => {
    const { view, sound } = window
    const canvas = view.gl.domElement
    if (canvas.width !== 1920 || canvas.height !== 1080) throw Error('Unexpected canvas size')
    if (!view.dinner) throw Error('04A scene missing')
    view.reducedFlicker = true
    view.fly = -20
    if (record) {
      sound.resume()
      sound.setVolume(0.92, false)
      await sound.ready
      if (sound.ctx.state !== 'running') throw Error('Audio clock unavailable')
      for (const id of ['openUp', 'oneMore', 'excuse', 'pickUp']) {
        if (!sound.tenants[id]) throw Error('Missing voice ' + id)
      }
    }
    await document.fonts.ready
    await document.querySelector('h1 img').decode()
  }, !sample && !reuse)

  for (const audioOnly of sample || reuse ? [false] : listen ? [true] : [true, false]) {
    console.log(
      new Date().toISOString(),
      audioOnly ? 'Audio started' : sample ? 'Checking framing' : 'Video started',
    )
    const timeline = await page.evaluate(
      async ({ audioOnly, sample, fps, frames }) => {
        const { view, sound, walk } = window
        const { Residents } = await import('/src/residents.ts')
        const { landingPose } = await import('/src/landing-render.ts')
        const { takes } = await import('/src/takes.ts')
        const { messages } = await import('/src/i18n.ts')
        const { axis } = await import('/src/crossing.ts')
        const pose = Object.assign(view.landing.pose, landingPose())
        walk.startDinner()
        walk.bridge = pose.bridge
        const sounds = [],
          speech = []
        let frame = -1,
          seed = 204
        const homes = new Residents(
          pose,
          {
            neighbour(id, ...args) {
              if (frame < 0) return
              speech.push(id)
              sounds.push([id, frame / fps])
              if (audioOnly) sound.neighbour(id, ...args)
            },
            hush() {
              if (frame >= 0 && audioOnly) sound.hush()
            },
            domestic(effect, p) {
              if (frame < 0) return

              sounds.push([effect, frame / fps])
              if (audioOnly) sound.domestic(effect, p)
            },
            acoustics(...args) {
              if (frame >= 0 && audioOnly) sound.acoustics(...args)
            },
            tailor(...args) {
              if (frame >= 0 && audioOnly) sound.tailor(...args)
            },
            court(...args) {
              if (frame >= 0 && audioOnly) sound.court(...args)
            },
          },
          () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296,
        )
        homes.start204(0)
        homes.crossing.startDoor(0)
        Object.assign(pose.bridge, { next: true, supper: true, closed: true })
        Object.assign(pose.sewing, { closed: 1, nail: 1.42, ink: 1, markY: 1.665 })
        walk.meal = pose.meal
        const offset = 0
        frame = 0
        // Integer frame time controls both passes. Let Web Audio pace the first
        // one, so even a slow readback in the second cannot stretch a footstep.
        let recorder, saved, start
        if (audioOnly) {
          const c = sound.ctx
          const stream = c.createMediaStreamDestination()
          const limiter = c.createDynamicsCompressor()
          limiter.threshold.value = -11
          limiter.knee.value = 12
          limiter.ratio.value = 5
          sound.main.connect(limiter).connect(stream)
          recorder = new MediaRecorder(stream.stream, {
            mimeType: 'audio/webm;codecs=opus',
            audioBitsPerSecond: 192000,
          })
          let flush = Promise.resolve()
          recorder.ondataavailable = e => {
            if (!e.data.size) return
            flush = flush.then(async () => {
              const bytes = new Uint8Array(await e.data.arrayBuffer())
              let b = ''
              for (let i = 0; i < bytes.length; i += 32768)
                b += String.fromCharCode(...bytes.subarray(i, i + 32768))
              await window.saveSound(btoa(b))
            })
          }
          saved = new Promise((resolve, reject) => {
            recorder.onstop = () => resolve(flush)
            recorder.onerror = reject
          })
        }
        const eye = view.eye
        const canvas = document.createElement('canvas')
        const w = (canvas.width = 1920),
          h = (canvas.height = 1080)
        const g = canvas.getContext('2d', { alpha: false })
        const logo = document.querySelector('h1 img')
        const vignette = g.createLinearGradient(0, 812, 0, h)
        vignette.addColorStop(0, '#0000')
        vignette.addColorStop(0.58, '#01050580')
        vignette.addColorStop(1, '#020505cc')
        const clamp = x => Math.min(1, Math.max(0, x))
        const fade = x => clamp(x) ** 2 * (3 - 2 * clamp(x))
        const titleAt = 40.67
        let first = 0,
          line
        function output(t) {
          g.fillStyle = '#030505'
          g.fillRect(0, 0, w, h)
          if (t < titleAt) {
            g.save()
            g.globalAlpha = fade(t / 0.325) * fade((titleAt - t) / 0.44)
            g.drawImage(view.gl.domElement, 0, 0, w, h)
            const text = homes.caption
            if (text) {
              const body = takes[text.id]?.lines[0] ?? messages[text.id][0]
              g.globalAlpha *= fade((t - first) / 0.16)
              g.fillStyle = vignette
              g.fillRect(0, 812, w, h - 812)
              g.textAlign = 'center'
              g.shadowColor = '#000'
              g.shadowBlur = 8
              g.shadowOffsetY = 3
              if (text.speaker) {
                g.font = '600 30px "PingFang HK",sans-serif'
                g.fillStyle = '#ebbf87'
                g.fillText(messages[text.speaker][0], 960, 910)
              }
              g.font = '600 48px "PingFang HK",sans-serif'
              g.fillStyle = '#fff4dd'
              g.fillText(body, 960, 978)
            }
            g.restore()
          } else {
            g.save()
            g.globalAlpha = fade((t - titleAt) / 0.33) * fade((frames / fps - t) / 0.395)
            g.globalCompositeOperation = 'screen'
            g.filter = 'invert(100%) sepia(46%) brightness(93%)'
            g.drawImage(logo, 574, 328, 772, 257)
            g.filter = 'none'
            g.textAlign = 'center'
            g.font = '500 34px Georgia'
            g.fillStyle = '#e4d9be'
            g.fillText('K   O   W   L   O   O   N', 960, 643)
            g.font = '600 47px "Songti TC","PingFang HK",serif'
            g.fillStyle = '#d9ab86'
            g.fillText('坐　入　啲', 960, 738)
            g.restore()
          }
        }
        // A single camera take from the door to the first mouthful.
        // Time, pitch, yaw relative to the doorway, field of view.
        const keys = [
          [0, 0.086, -0.396, 53],
          [2.5, 0.055, -0.394, 54],
          [4.2, -0.14, -0.04, 62],
          [5.25, -0.22, 0, 66],
          [7.4, -0.13, 0, 66],
          [9, -0.21, 0.02, 66],
          [11, -0.42, 0.022, 60],
          [13, -0.39, 0.07, 61],
          [14, -0.57, 0.081, 56],
          [16, -0.49, -0.072, 64],
          [17.6, -0.42, -0.182, 61],
          [19.1, -0.43, -0.19, 59],
          [20.4, -0.32, -0.36, 60],
          [21.6, -0.18, -0.82, 67],
          [23.08, -0.25, -0.857, 68],
          [24.62, -0.401, -0.16, 66],
          [26.18, -0.34, 0.015, 66],
          [27.83, -0.056, -0.064, 65],
          [29, -0.069, -0.106, 61],
          [30.65, -0.09, -0.18, 60],
          [31.27, 0.036, 0.232, 58],
          [32, -0.089, -0.153, 61],
          [32.61, -0.045, -0.14, 61],
          [33.27, -0.13, 0.175, 61],
          [34.36, -0.076, -0.058, 63],
          [35.27, -0.062, -0.081, 62],
          [36.57, -0.062, -0.081, 62],
          [38.07, -0.062, -0.081, 62],
          [39.625, -0.063, -0.084, 59],
          [43, -0.051, -0.079, 58],
        ]
        const path = t => {
          let i = 0
          while (i < keys.length - 2 && keys[i + 1][0] < t) i++
          const a = keys[Math.max(0, i - 1)],
            b = keys[i],
            c = keys[i + 1],
            d = keys[Math.min(i + 2, keys.length - 1)]
          const dur = c[0] - b[0],
            x = Math.min(1, (t - b[0]) / dur),
            xx = x * x,
            xxx = xx * x
          return b.map(
            (p, j) =>
              (2 * xxx - 3 * xx + 1) * p +
              ((xxx - 2 * xx + x) * dur * (c[j] - a[j])) / (c[0] - a[0]) +
              (-2 * xxx + 3 * xx) * c[j] +
              ((xxx - xx) * dur * (d[j] - p)) / (d[0] - b[0]),
          )
        }
        const reviewFrames = new Set([1, 6, 9, 14, 17, 22, 27, 29, 31, 34, 37, 40, 42].map(t => t * fps))
        let used = false,
          shift = false
        if (audioOnly) {
          recorder.start(500)
          start = sound.ctx.currentTime
        }
        for (; frame < frames; frame++) {
          const t = frame / fps,
            clock = offset + t
          if (audioOnly) {
            const wait = t - (sound.ctx.currentTime - start)
            if (wait > 0.101 || wait < -0.12) throw Error('Audio scheduling drift ' + wait)
            if (wait > 0) await new Promise(resolve => setTimeout(resolve, wait * 1000))
          }
          const [, pitch, yaw, fov] = path(t > 35.27 ? 35.27 : t)
          walk.held.clear()
          if (t > 7.68 && walk.eye.position.x < 44.974) walk.held.add('KeyW')
          if (!used && t > 12.42 && homes.dinner.prompt === 'takeSeat') {
            homes.dinner.act(t)
            used = true
          }
          if (!shift && t > 27.46 && homes.dinner.prompt === 'moveSeat') {
            homes.dinner.act(t)
            shift = true
          }
          walk.update(1 / fps, t, -20)
          walk.yaw = yaw - Math.PI / 2
          walk.pitch = pitch
          eye.rotation.set(pitch, walk.yaw, 0, 'YXZ')
          eye.fov = fov
          eye.updateProjectionMatrix()
          homes.tailor.yaw = walk.yaw
          homes.pitch = pitch
          const strides = walk.strides
          if (t < titleAt)
            homes.tick(
              clock,
              frame ? 1 / fps : 0,
              eye.position.x,
              eye.position.y,
              eye.position.z,
              strides,
              false,
              true,
              view.channel,
            )
          if (homes.caption?.id !== line) {
            line = homes.caption?.id
            first = t
            if (line) console.log('Caption', t.toFixed(3), line)
          }
          if (audioOnly) {
            sound.tick(
              eye,
              clock,
              view.fly,
              view.market.pose.flow,
              view.market.pose.open,
              homes.flat.open,
              view.landing.pose.tv,
            )
          } else if (!sample || reviewFrames.has(frame)) {
            if (t < titleAt) {
              view.draw(clock, 0, 1)
              if (view.common.uCloth.value.z !== pose.sewing.air) throw Error('Cloth shader out of sync')
            }
            output(t)
            await window.saveImage(frame, canvas.toDataURL('image/jpeg', 0.966).split(',')[1])
            if (frame % 100 === 0) console.log('Frame', frame)
          }
        }
        if (audioOnly) {
          await new Promise(resolve => setTimeout(resolve, 240))
          recorder.stop()
          await saved
          sound.pause()
        }
        if (!speech.includes('pickUp') || !shift) throw Error('Missing scene ' + speech)
        return JSON.stringify(sounds)
      },
      { audioOnly, sample, frames, fps },
    )
    if (audioOnly) await writeFile(dir + '/timeline.json', timeline)
    else if (!sample && timeline !== (await readFile(dir + '/timeline.json', 'utf8')))
      throw Error('Audio and picture timelines differ')
  }
  if (!sample && !listen) {
    encoder.stdin.end()
    const [code] = await finished
    if (code) throw Error('ffmpeg exit ' + code)
    const { streams } = JSON.parse(
      execFileSync(
        'ffprobe',
        [
          '-v',
          'error',
          '-show_entries',
          'stream=codec_name,width,height,nb_frames,duration,channels,channel_layout',
          '-of',
          'json',
          movie,
        ],
        { encoding: 'utf8' },
      ),
    )
    const [video, audio] = streams
    if (
      video.codec_name !== 'h264' ||
      video.width !== 1920 ||
      video.height !== 1080 ||
      Number(video.nb_frames) !== frames ||
      audio.codec_name !== 'aac' ||
      audio.channel_layout !== 'stereo' ||
      Math.abs(Number(audio.duration) - frames / fps) > 0.05
    )
      throw Error('Incomplete video ' + JSON.stringify(streams))
    await rename(movie, target)
    console.log('Verified', target, streams)
  }
} finally {
  if (encoder && !encoder.stdin.writableEnded) encoder.stdin.end()
  await browser.close()
}
