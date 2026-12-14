// Run with the dev server on 5189. This records only the game's own
// audio graph and WebGL canvas. Use "sample" to review framing first or
// "sound" to audition the soundtrack. "reuse" rechecks its timeline.
import { chromium } from 'playwright'
import { mkdir, writeFile, appendFile, rename, readFile } from 'node:fs/promises'
import { once } from 'node:events'
import { execFileSync, spawn } from 'node:child_process'

const dir = '.cache/03b-video'
const raw = dir + '/bridge.webm'
const movie = dir + '/bridge.mp4'
const target = 'releases/03B/Footbridge.mp4'
const fps = 30,
  frames = 1020
const sample = process.argv.includes('sample')
const listen = process.argv.includes('sound')
const reuse = process.argv.includes('reuse')
await mkdir(dir, { recursive: true })
await mkdir('releases/03B', { recursive: true })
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
          'volume=-0.6dB,afade=t=in:d=0.28,afade=t=out:st=30.92:d=2.93',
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
    if (!view.layout.batches.some(b => b.motion === 'planks')) throw Error('03B scene missing')
    view.reducedFlicker = true
    view.fly = -20
    if (record) {
      sound.resume()
      sound.setVolume(0.92, false)
      await sound.ready
      if (sound.ctx.state !== 'running') throw Error('Audio clock unavailable')
      for (const id of ['excuse', 'grateful', 'homeMing', 'laundryCall', 'laundryReply']) {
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
        const { view, sound } = window
        const { Residents } = await import('/src/residents.ts')
        const { landingPose } = await import('/src/landing-render.ts')
        const { takes } = await import('/src/takes.ts')
        const { messages } = await import('/src/i18n.ts')
        const { storey } = await import('/src/plan.ts')
        const { axis } = await import('/src/crossing.ts')
        const pose = Object.assign(view.landing.pose, landingPose())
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
              if (effect === 'wetStep' || effect === 'timber') steps.push(frame / fps)
              sounds.push([effect, frame / fps])
              if (audioOnly) sound.domestic(effect, p)
            },
            acoustics(...args) {
              if (frame >= 0 && audioOnly) sound.acoustics(...args)
            },
            court(...args) {
              if (frame >= 0 && audioOnly) sound.court(...args)
            },
          },
          () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296,
        )
        // Rehearse the same interaction as the 204 shortcut. The camera rolls
        // only after the kitchen dialogue, just as the door chain rattles.
        homes.start204(0)
        homes.flat.act('backDoor', 0)
        let unlock = -1,
          offset = 0
        for (let tick = 0; tick < fps * 25; tick++) {
          offset = tick / fps
          homes.tick(offset, 1 / fps, 6.704, storey + 1.542, axis, 0, false, true, view.channel)
          if (homes.caption?.id === 'unlockMing' && unlock < 0) unlock = tick
          if (unlock >= 0 && tick - unlock > takes.unlockMing.duration * fps) break
        }
        if (unlock < 0 || !homes.crossing.active || pose.bridge.open !== 0) throw Error('Kitchen cue missing')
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
        const titleAt = 31.28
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
            g.fillText('借　借', 960, 738)
            g.restore()
          }
        }
        // Seconds, X, offset towards the passing bay, pitch, yaw and FOV.
        // Follow the aircraft overhead and turn back with the unseen walker.
        const keys = [
          [0, 6.67, -0.014, -0.116, -1.687, 65],
          [0.68, 6.72, -0.019, -0.098, -1.695, 65],
          [1.48, 6.73, -0.021, -0.055, -1.644, 65],
          [2.21, 6.76, -0.016, -0.044, -1.569, 66],
          [2.87, 7.002, 0.027, -0.032, -1.547, 67],
          [3.65, 7.87, 0.003, 0.026, -1.652, 67],
          [5.08, 8.824, -0.02, 0.082, -1.846, 67],
          [6.71, 9.685, 0.002, 0.218, -1.702, 67],
          [7.71, 10.56, 0.004, 0.231, -1.443, 68],
          [8.48, 11.38, -0.021, 0.349, -1.269, 68],
          [9.228, 12.08, -0.024, 0.715, -1.212, 69],
          [10.11, 12.51, -0.016, 1.324, -1.356, 71],
          [10.837, 12.632, -0.001, 1.541, -1.544, 71],
          [11.621, 12.647, 0.012, 1.472, -1.791, 71],
          [12.252, 12.688, 0.016, 1.175, -1.832, 69],
          [13.35, 12.894, 0.017, 0.187, -1.641, 66],
          [14.258, 13.38, 0.031, -0.183, -1.538, 63],
          [15.175, 13.663, 0.005, -0.336, -1.537, 61],
          [16.617, 13.735, 0.022, -0.425, -1.555, 60],
          [17.46, 13.763, 0.036, -0.679, -1.507, 60],
          [18.015, 13.787, 0.026, -0.732, -1.491, 59],
          [18.904, 13.802, 0.01, -0.09, -1.591, 63],
          [19.73, 13.802, 0.039, -0.066, -1.578, 63],
          [20.31, 13.818, 0.202, -0.355, -1.409, 64],
          [21.045, 13.9, 0.862, -0.651, -0.825, 68],
          [21.64, 13.943, 1.086, -0.867, -0.332, 68],
          [22.126, 13.99, 1.139, -0.936, 0.123, 68],
          [22.664, 13.988, 1.119, -0.806, 0.701, 66],
          [23.37, 13.952, 1.013, -0.59, 1.076, 64],
          [24.254, 13.886, 0.669, -0.417, 1.343, 61],
          [25.251, 13.785, 0.152, -0.248, 1.533, 59],
          [26.068, 13.513, 0.024, -0.182, 1.577, 56],
          [27.434, 13.152, -0.002, -0.094, 1.574, 54],
          [28.3, 13.06, 0.008, -0.056, 1.556, 53],
          [29.78, 13.036, 0.016, -0.045, 1.546, 51],
          [31.57, 13.005, 0.017, -0.057, 1.564, 50],
          [34.2, 13.005, 0.017, -0.057, 1.564, 50],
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
            0.55, 1.75, 2.9, 4, 5, 6.2, 7.8, 8.7, 9.2, 9.43, 9.6, 9.8, 10, 10.4, 11.4, 13.2, 15.8, 16.6, 17.3,
            18.2, 19.2, 20.1, 20.6, 21.1, 21.8, 22.3, 23, 24.8, 26.2, 26.58, 27.2, 28.2, 29.75, 31.5,
          ].map(t => Math.round((t > 5 ? t + 1.2 : t) * fps)),
        )
        let strides = 0,
          travel = 0,
          prior = path(0),
          overhead = false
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
          eye.position.set(
            x + Math.cos(yaw) * lateral,
            storey + 1.542 + 0.004 * Math.sin(1.72 * t) + 0.013 * sway * Math.sin(phase * 2),
            axis + d - Math.sin(yaw) * lateral,
          )
          eye.rotation.set(pitch, yaw, -0.335 * lateral, 'YXZ')
          eye.fov = fov
          eye.updateProjectionMatrix()
          if (travel > 0.254 + strides * 0.647) {
            strides++
            if (x > 9.91 && x < 18.01) {
              pose.bridge.player = clock
              if (audioOnly) sound.domestic('timber', [x, 2.01, axis + d])
            } else if (audioOnly) sound.step(storey, false, false)
          }
          // Leave the weather running over the title, before the next line.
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
          const b = pose.bridge
          if (!overhead && b.flight >= 0) {
            if (pitch < 1.48) throw Error('Jet not in frame')
            overhead = true
            console.log('Overhead', t, pitch, yaw)
          }
          if (
            x > b.stop + 0.018 ||
            (d > 0.343 && (x < 13.164 || x > 14.73)) ||
            (b.sealed && x < 12.91) ||
            (b.hold && d < 0.59)
          )
            throw Error('Shot crosses rail or door at ' + t)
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
              if (view.common.uFoot.value.w !== b.footprints) throw Error('Footprint shader out of sync')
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
          JSON.stringify(sounds.filter(([k]) => ['rustle', 'slam', 'splash'].includes(k))),
        )
        if (!overhead || speech.join() !== 'laundryCall,laundryReply,excuse,grateful,homeMing')
          throw Error('Incomplete encounter ' + speech.join())
        if (
          steps.length !== 26 ||
          pose.bridge.footprints !== 26 ||
          pose.bridge.open !== 0 ||
          !pose.bridge.sealed
        )
          throw Error('Incorrect bridge state')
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
