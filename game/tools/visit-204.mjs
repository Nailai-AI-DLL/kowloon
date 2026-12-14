// Run with the dev server on 5189. This records only the game's own
// audio graph and WebGL canvas. Use "sample" to review framing first,
// or "reuse" to keep the recorded soundtrack while refining the shot.
import { chromium } from 'playwright'
import { mkdir, writeFile, appendFile, rename } from 'node:fs/promises'
import { once } from 'node:events'
import { execFileSync, spawn } from 'node:child_process'

const dir = '.cache/03a-video'
const raw = dir + '/visit.webm'
const movie = dir + '/visit.mp4'
const target = 'releases/03A/Visit-204.mp4'
const fps = 30,
  frames = 897
const sample = process.argv.includes('sample')
const reuse = process.argv.includes('reuse')
await mkdir(dir, { recursive: true })
await mkdir('releases/03A', { recursive: true })
if (!sample && !reuse) await writeFile(raw, '')
const browser = await chromium.launch({ channel: 'chrome', headless: true })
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
    if (sample) return writeFile(dir + '/frame-' + String(frame).padStart(3, '0') + '.jpg', image)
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
          'volume=1.25dB,afade=t=in:d=0.28,afade=t=out:st=27.48:d=2.22',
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
  await page.goto('http://127.0.0.1:5189/?inspect')
  await page.waitForFunction(() => !!window.view, undefined, { timeout: 90000 })
  await page.evaluate(async record => {
    const { view, sound } = window
    const canvas = view.gl.domElement
    if (canvas.width !== 1920 || canvas.height !== 1080) throw Error('Unexpected canvas size')
    if (!view.layout.batches.some(b => b.motion === 'door204')) throw Error('03A scene missing')
    view.reducedFlicker = true
    view.fly = -20
    if (record) {
      sound.resume()
      sound.setVolume(0.92, false)
      await sound.ready
      if (sound.ctx.state !== 'running') throw Error('Audio clock unavailable')
      for (const id of ['oldWait', 'mimic', 'invite', 'comeSit', 'eat']) {
        if (!sound.tenants[id]) throw Error('Missing voice ' + id)
      }
    }
    await document.fonts.ready
    await document.querySelector('h1 img').decode()
  }, !sample && !reuse)

  for (const audioOnly of sample || reuse ? [false] : [true, false]) {
    console.log(
      new Date().toISOString(),
      audioOnly ? 'Audio started' : sample ? 'Checking framing' : 'Video started',
    )
    await page.evaluate(
      async ({ audioOnly, sample, fps, frames }) => {
        const { view, sound } = window
        const { Residents } = await import('/src/residents.ts')
        const { landingPose } = await import('/src/landing-render.ts')
        const { takes } = await import('/src/takes.ts')
        const { messages } = await import('/src/i18n.ts')
        const { storey, tenement } = await import('/src/plan.ts')
        const { strideTime, breakers } = await import('/src/hall-lights.ts')
        const pose = Object.assign(view.landing.pose, landingPose())
        const steps = [],
          relays = [],
          speech = []
        let frame = 0
        const homes = new Residents(pose, {
          neighbour(id, ...args) {
            speech.push(id)
            if (audioOnly) sound.neighbour(id, ...args)
          },
          hush() {
            if (audioOnly) sound.hush()
          },
          domestic(effect, p) {
            if (effect === 'wetStep') steps.push(frame / fps)
            if (effect === 'breaker') relays.push(frame / fps)
            if (audioOnly) sound.domestic(effect, p)
          },
          acoustics(...args) {
            if (audioOnly) sound.acoustics(...args)
          },
        })
        homes.start207(0)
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
        const titleAt = 27.57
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
            g.fillText('入　嚟　坐', 960, 738)
            g.restore()
          }
        }
        // Seconds, X, positive corridor depth, pitch, yaw, vertical FOV.
        // The camera waits at 207 until all 22 steps have landed.
        const keys = [
          [0, 0.026, 46.203, 0.065, 0.038, 65],
          [0.79, 0.028, 46.268, 0.041, 0.018, 64],
          [1.13, 0.03, 46.286, 0.026, 0.012, 64],
          [1.986, 0.021, 46.317, 0.063, -0.084, 64],
          [2.7, 0.019, 46.366, 0.022, -0.501, 65],
          [3.562, 0.012, 46.376, -0.063, -2.206, 66],
          [4.261, 0.026, 46.397, -0.039, -3.023, 66],
          [5.337, 0.022, 46.398, -0.046, -3.128, 65],
          [6.631, 0.016, 46.397, -0.026, -3.139, 63],
          [8.806, 0.001, 46.393, -0.041, -3.155, 61],
          [11.031, -0.012, 46.401, -0.072, -3.139, 59],
          [12.434, -0.018, 46.434, -0.045, -3.12, 59],
          [13.3, -0.041, 46.499, -0.048, -3.171, 60],
          [14.47, -0.049, 46.485, -0.033, -3.227, 62],
          [15.091, -0.041, 46.428, -0.012, -3.128, 64],
          [15.525, -0.023, 46.083, -0.073, -3.058, 65],
          [16.21, 0.028, 44.838, -0.092, -2.922, 65],
          [16.929, 0.012, 43.543, -0.082, -2.589, 66],
          [17.507, -0.081, 42.67, -0.059, -2.159, 66],
          [18.047, -0.148, 42.105, -0.029, -1.71, 66],
          [18.579, -0.142, 41.97, -0.051, -1.572, 66],
          [19.236, -0.073, 41.969, -0.075, -1.553, 66],
          [19.937, 0.573, 41.968, -0.102, -1.58, 66],
          [20.69, 1.418, 41.975, -0.123, -1.618, 66],
          [21.465, 1.984, 41.987, -0.157, -1.587, 66],
          [22.17, 2.074, 41.973, -0.187, -1.794, 66],
          [23.245, 2.081, 41.966, -0.213, -2.134, 66],
          [24.186, 2.086, 41.969, -0.251, -1.813, 65],
          [25.361, 2.108, 41.978, -0.364, -1.527, 63],
          [26.736, 2.139, 41.983, -0.451, -1.464, 60],
          [27.59, 2.141, 41.982, -0.465, -1.473, 59],
          [30, 2.141, 41.982, -0.465, -1.473, 59],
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
        const reviewFrames = new Set([
          17, 70, 106, 153, 196, 253, 299, 346, 383, 419, 466, 506, 534, 561, 599, 637, 697, 767, 807, 848,
        ])
        let strides = 0,
          travel = 0,
          prior = path(0),
          powered = false,
          opened = false
        if (audioOnly) {
          recorder.start(500)
          start = sound.ctx.currentTime
        }
        for (; frame < frames; frame++) {
          const t = frame / fps
          if (audioOnly) {
            const wait = t - (sound.ctx.currentTime - start)
            if (wait > 0.101 || wait < -0.12) throw Error('Audio scheduling drift ' + wait)
            if (wait > 0) await new Promise(resolve => setTimeout(resolve, wait * 1000))
          }
          const now = path(t)
          const [, x, d, pitch, yaw, fov] = now
          const delta = Math.hypot(x - prior[1], d - prior[2])
          if (t > 15.091) travel += delta
          const sway = clamp((delta * fps) / 1.15)
          const phase = (travel * Math.PI) / 0.647
          const lateral = Math.sin(phase) * sway * 0.012
          eye.position.set(
            x + Math.cos(yaw) * lateral,
            storey + 1.542 + 0.004 * Math.sin(1.72 * t) + 0.013 * sway * Math.sin(phase * 2),
            -d - Math.sin(yaw) * lateral,
          )
          eye.rotation.set(pitch, yaw, -0.335 * lateral, 'YXZ')
          eye.fov = fov
          eye.updateProjectionMatrix()
          if (travel > 0.254 + strides * 0.647) {
            strides++
            if (audioOnly) sound.step(storey, false, false)
          }
          if (frame === 24) {
            if (audioOnly) sound.knockDoor(tenement.end)
            homes.knockLast(t)
          }
          homes.tick(
            t,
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
          if (pose.arrival > 0 && pose.restore === 1 && !powered) {
            console.log('Power restored', t)
            powered = true
          }
          if (!opened && homes.flat.open) {
            opened = true
            console.log('204 passable', t)
          }
          if (audioOnly) {
            sound.tick(
              eye,
              t,
              view.fly,
              view.market.pose.flow,
              view.market.pose.open,
              homes.flat.open,
              view.landing.pose.tv,
            )
          } else if (!sample || reviewFrames.has(frame)) {
            if (t < titleAt) {
              view.draw(t, 0, 1)
              const outage = view.common.uOutage.value
              if (outage.x !== pose.arrival || outage.y !== pose.restore)
                throw Error('Outage shader out of sync')
            }
            output(t)
            await window.saveImage(frame, canvas.toDataURL('image/jpeg', 0.966).split(',')[1])
            if (frame % 100 === 0) console.log('Frame', frame)
          }
          prior = now
        }
        if (audioOnly) {
          await new Promise(resolve => setTimeout(resolve, 240))
          recorder.stop()
          await saved
          sound.pause()
        }
        if (!opened || !powered || speech.join() !== 'oldWait,mimic,invite,comeSit,eat')
          throw Error('Incomplete encounter ' + speech.join())
        if (steps.length !== 22 || relays.length !== breakers.length + 2)
          throw Error('Incorrect sound event count')
        for (const [i, k] of breakers.entries())
          if (relays[i] !== steps[k[0]]) throw Error('Circuit ' + i + ' mismatch')
        if (steps.some((v, i) => Math.abs(v - steps[0] - i * strideTime) > 1 / fps))
          throw Error('Step timing drift')
        console.log('Footsteps', steps.length, steps[0], steps.at(-1), 'Breakers', JSON.stringify(relays))
      },
      { audioOnly, sample, frames, fps },
    )
  }
  if (!sample) {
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
