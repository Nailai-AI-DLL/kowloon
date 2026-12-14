// Run with the dev server on 5189. This records only the game's own
// audio graph and WebGL canvas. Use "sample" to review framing first or
// "sound" to audition the soundtrack. "reuse" rechecks its timeline.
import { chromium } from 'playwright'
import { mkdir, writeFile, appendFile, rename, readFile } from 'node:fs/promises'
import { once } from 'node:events'
import { execFileSync, spawn } from 'node:child_process'

const dir = '.cache/03c-video'
const raw = dir + '/loft.webm'
const movie = dir + '/loft.mp4'
const target = 'releases/03C/Loft.mp4'
const fps = 30,
  frames = 2160
const sample = process.argv.includes('sample')
const listen = process.argv.includes('sound')
const reuse = process.argv.includes('reuse')
await mkdir(dir, { recursive: true })
await mkdir('releases/03C', { recursive: true })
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
          'volume=-0.6dB,afade=t=in:d=0.28,afade=t=out:st=69.19:d=2.73',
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
  if (sample) {
    await page.goto('http://127.0.0.1:5189/?start=door&qa&lang=zh-Hant')
    await page.waitForSelector('body[data-state=title]')
    await page.click('#go')
    await page.waitForFunction(() => window.walk?.target()?.id === 'farDoor' && window.walk.x > 22)
    console.log('Door shortcut verified')
  }
  await page.goto('http://127.0.0.1:5189/?start=door&inspect&lang=zh-Hant')
  await page.waitForFunction(() => !!window.view, undefined, { timeout: 90000 })
  await page.evaluate(async record => {
    const { view, sound } = window
    const canvas = view.gl.domElement
    if (canvas.width !== 1920 || canvas.height !== 1080) throw Error('Unexpected canvas size')
    if (!view.layout.batches.some(b => b.motion === 'reel1')) throw Error('03C scene missing')
    view.reducedFlicker = true
    view.fly = -20
    if (record) {
      sound.resume()
      sound.setVolume(0.92, false)
      await sound.ready
      if (sound.ctx.state !== 'running') throw Error('Audio clock unavailable')
      for (const id of ['youDid', 'workDone', 'kidPlane', 'heelsTape', 'standUp']) {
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
        const { heightAt } = await import('/src/walk.ts')
        const { axis } = await import('/src/crossing.ts')
        const pose = Object.assign(view.landing.pose, landingPose())
        walk.startDoor()
        walk.bridge = pose.bridge
        const steps = [],
          sounds = [],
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
        // Start with the real door shortcut. Wait through the earlier dialogue
        // and roll camera in the pause before Ah Ming's final question.
        homes.start204(0)
        homes.crossing.startDoor(0)
        homes.crossing.act('farDoor', 0)
        let question = -1,
          offset = 0
        for (let tick = 0; tick < fps * 30; tick++) {
          offset = tick / fps
          homes.tick(offset, 1 / fps, 22.543, 3.522, axis, 0, false, true, view.channel)
          if (homes.caption?.id === 'letPass' && question < 0) question = tick
          if (question >= 0 && tick - question > (takes.letPass.duration + 0.34) * fps) break
        }
        if (question < 0 || !pose.bridge.next || !pose.sewing.leaf) throw Error('Door cue missing')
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
        const titleAt = 69.63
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
            g.fillText('企　直　啲', 960, 738)
            g.restore()
          }
        }
        // Seconds, X, offset from the centreline, pitch, yaw and vertical FOV.
        // Follow the working machines past the two cloth partitions. Crouch
        // under the beams and stay on the landing for the whole cassette.
        const keys = [
          [0, 22.54, 0.02, -0.15, -1.574, 63],
          [0.738, 22.575, 0.03, -0.138, -1.588, 63],
          [2.649, 22.694, 0.046, -0.019, -1.657, 61],
          [3.86, 22.721, 0.035, -0.037, -1.667, 61],
          [4.74, 22.754, 0.017, -0.078, -1.651, 62],
          [5.59, 23.091, 0.013, -0.071, -1.571, 65],
          [6.41, 23.916, 0.046, -0.079, -1.543, 66],
          [7.26, 24.912, 0.022, -0.083, -1.529, 66],
          [7.96, 25.372, 0.024, -0.491, -1.946, 66],
          [8.62, 25.474, 0.067, -0.861, -2.289, 66],
          [9.29, 25.489, 0.058, -0.912, -2.331, 65],
          [9.956, 25.551, 0.026, -0.693, -2.189, 65],
          [10.71, 26.209, -0.058, -0.084, -1.473, 65],
          [11.633, 27.398, -0.001, -0.119, -1.359, 65],
          [12.257, 28.058, 0.009, -0.316, -0.823, 65],
          [12.874, 28.576, 0.015, -0.421, -0.29, 63],
          [13.411, 29.097, 0.032, -0.302, -0.958, 63],
          [14.391, 29.449, 0.043, -0.169, -1.941, 64],
          [15.12, 29.57, 0.029, -0.224, -2.174, 64],
          [16.148, 29.656, 0.018, 0.182, -1.762, 65],
          [16.933, 29.703, -0.029, 0.411, -1.39, 66],
          [17.879, 30.052, 0.002, -0.113, -1.138, 65],
          [18.842, 30.602, -0.032, -0.299, -0.641, 63],
          [19.62, 30.974, -0.111, -0.366, -0.258, 60],
          [20.65, 31.08, -0.141, -0.356, -0.177, 56],
          [21.988, 31.145, -0.164, -0.329, -0.168, 55],
          [22.831, 31.25, -0.186, -0.337, -0.11, 54],
          [23.532, 31.571, -0.109, -0.197, -0.669, 61],
          [24.236, 32.401, -0.066, -0.028, -1.433, 66],
          [25.044, 33.488, -0.019, 0.015, -1.61, 66],
          [25.984, 34.694, 0.003, 0.243, -1.579, 66],
          [26.815, 35.515, 0.008, 0.293, -1.53, 65],
          [27.584, 36.072, -0.012, 0.165, -1.565, 64],
          [28.62, 36.857, -0.015, -0.024, -1.603, 64],
          [29.85, 38.231, 0.011, -0.093, -1.566, 64],
          [31.174, 39.69, 0.004, -0.015, -1.537, 66],
          [32.001, 40.278, -0.029, -0.211, -0.879, 65],
          [32.834, 40.556, -0.281, -0.4, -0.417, 61],
          [33.678, 40.742, -0.413, -0.48, -0.276, 54],
          [34.689, 40.816, -0.453, -0.491, -0.233, 50],
          [36.29, 40.823, -0.434, -0.429, -0.21, 49],
          [37.29, 40.849, -0.369, -0.412, -0.338, 51],
          [38.337, 40.881, -0.222, -0.411, -0.615, 57],
          [39.222, 40.932, -0.138, -0.319, -1.526, 64],
          [40.176, 41.025, 0.064, -0.416, -2.213, 64],
          [41.336, 41.165, 0.306, -0.562, -2.519, 58],
          [42.712, 41.261, 0.421, -0.604, -2.54, 54],
          [43.887, 41.339, 0.489, -0.622, -2.579, 52],
          [45.136, 41.434, 0.337, -0.417, -2.261, 57],
          [46.221, 41.541, 0.119, -0.11, -1.596, 63],
          [47.494, 41.61, 0.022, -0.103, -1.512, 63],
          [48.864, 41.628, -0.009, -0.088, -1.482, 61],
          [49.755, 41.702, -0.124, -0.212, -0.817, 61],
          [50.482, 41.78, -0.235, -0.382, 0.013, 60],
          [51.31, 41.787, -0.283, -0.421, 0.514, 56],
          [53.137, 41.783, -0.274, -0.408, 0.56, 55],
          [55.664, 41.763, -0.293, -0.412, 0.553, 53],
          [57.834, 41.732, -0.337, -0.396, 0.456, 52],
          [59.497, 41.741, -0.24, -0.317, 0.167, 55],
          [60.197, 41.841, -0.099, -0.069, -1.174, 63],
          [60.811, 42.431, 0.009, -0.048, -1.575, 61],
          [61.51, 42.982, 0.041, -0.057, -1.531, 56],
          [62.255, 43.202, 0.038, -0.043, -1.516, 49],
          [63.653, 43.202, 0.043, -0.044, -1.5, 45],
          [64.627, 43.098, 0.095, -0.066, -1.691, 49],
          [65.37, 42.962, 0.158, -0.103, -1.878, 53],
          [66.811, 42.903, 0.187, -0.139, -1.938, 54],
          [67.841, 42.89, 0.203, -0.074, -1.909, 52],
          [69.511, 42.88, 0.214, 0.047, -1.848, 49],
          [72.1, 42.88, 0.214, 0.047, -1.848, 49],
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
        const reviewFrames = new Set(
          [
            1, 3, 5.4, 6.3, 7.6, 8.72, 9.27, 10.21, 11.45, 12.9, 14.05, 15.25, 16.75, 17.44, 18.34, 19.31,
            20.64, 21.34, 22.83, 23.48, 24.22, 25.34, 26.17, 27.11, 28.4, 29.4, 30.5, 31.39, 32.3, 33.7, 34.7,
            36.4, 38.32, 39.2, 40.5, 41.6, 43.2, 44.4, 46.9, 48.82, 49.99, 50.62, 51.4, 53.2, 55.5, 57.66,
            59.88, 60.34, 61.08, 62.2, 63.4, 64.61, 65.74, 67, 68.16, 69.02, 70.53,
          ].map(t => Math.round(t * fps)),
        )
        let strides = 0,
          travel = 0,
          prior = path(0)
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
          const now = path(t)
          const [, x, d, pitch, yaw, fov] = now
          const delta = Math.hypot(x - prior[1], d - prior[2])
          travel += delta
          const sway = clamp((delta * fps) / 1.15)
          const phase = (travel * Math.PI) / 0.647
          const lateral = Math.sin(phase) * sway * 0.012
          const ground = heightAt(x, axis + d)
          const duck = fade((x - 35.25) / 0.83) * (1 - fade((x - 39.66) / 0.66))
          const height = 1.542 - 0.514 * duck
          eye.position.set(
            x + Math.cos(yaw) * lateral,
            ground + height + 0.004 * Math.sin(1.72 * t) + 0.013 * sway * Math.sin(phase * 2),
            axis + d - Math.sin(yaw) * lateral,
          )
          eye.rotation.set(pitch, yaw, -0.335 * lateral, 'YXZ')
          eye.fov = fov
          eye.updateProjectionMatrix()
          if (travel > 0.254 + strides * 0.647) {
            strides++
            steps.push(t)
            if (audioOnly) {
              if (x > 34.884) sound.domestic('timber', [x, ground, axis + d])
              else sound.step(ground, false, duck > 0.59)
            }
          }
          homes.tailor.yaw = yaw
          const use =
            frame === Math.round(9 * fps)
              ? 'setPail'
              : frame === Math.round(34.1 * fps)
                ? 'playTape'
                : frame === Math.round(61.4 * fps)
                  ? 'peekGap'
                  : null
          if (use) {
            const selected = walk.target()?.id
            if (selected !== use) throw Error('Out of reach: ' + use + ' vs ' + selected)
            const result = homes.tailor.act(use, clock)
            if (use === 'peekGap' && result !== 'recognise') throw Error('Not at the slit')
          }
          // Cut before the pencil makes its mark.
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
          if (x > pose.bridge.stop + 0.015 || (x > 36.19 && x < 39.652 && height > 1.16))
            throw Error('Crossed closed door or low beam at ' + t)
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
          prior = now
        }
        if (audioOnly) {
          await new Promise(resolve => setTimeout(resolve, 240))
          recorder.stop()
          await saved
          sound.pause()
        }
        console.log(
          'Footsteps',
          steps.length,
          steps[0],
          steps.at(-1),
          'Events',
          JSON.stringify(
            sounds.filter(([k]) => ['slam', 'snip', 'recPlay', 'recStop', 'ruler', 'pencil'].includes(k)),
          ),
        )
        const expected =
          'youDid,shutDoor,putBack,workDone,kidPlane,careful,measureBoy,taller,heelsTape,whoKnocks,ignoreHim,heels,standUp'
        if (speech.join() !== expected) throw Error('Incomplete encounter ' + speech.join())
        const finalState = pose.sewing
        if (
          finalState.closed !== 1 ||
          finalState.peek !== 1 ||
          finalState.play ||
          finalState.ready ||
          finalState.ink > 0 ||
          !finalState.spin.every(a => a > 10)
        )
          throw Error('Unexpected final pose')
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
