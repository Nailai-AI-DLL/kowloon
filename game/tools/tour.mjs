// The clip is recorded from the WebGL canvas and the game's own audio bus,
// not desktop or microphone input. Start the Vite dev server before running.
import { chromium } from 'playwright'
import { mkdir, writeFile, appendFile, rename } from 'node:fs/promises'
import { once } from 'node:events'
import { execFileSync, spawn } from 'node:child_process'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const p = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
const raw = '.cache/02B.1-tour.webm'
await mkdir('.cache', { recursive: true })
await mkdir('releases/02B.1', { recursive: true })
const reuse = process.argv.includes('reuse')
if (!reuse) await writeFile(raw, '')
let encoder, finished
const outputFile = '.cache/02B.1-cinema.mp4'
await p.exposeFunction('sendFrame', async data => {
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
        '30',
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
        '-af',
        'volume=1.25dB,afade=t=in:d=0.38,afade=t=out:st=22.2:d=2.52',
        '-movflags',
        '+faststart',
        outputFile,
      ],
      { stdio: ['pipe', 'inherit', 'inherit'] },
    )
    finished = once(encoder, 'exit')
  }
  if (!encoder.stdin.write(Buffer.from(data, 'base64'))) await once(encoder.stdin, 'drain')
})
await p.exposeFunction('emitChunk', async data => appendFile(raw, Buffer.from(data, 'base64')))
p.on('pageerror', e => console.error(e.message))
p.on('console', m => {
  if (m.type() !== 'debug') console.log(m.text().slice(0, 720))
})
try {
  await p.goto('http://127.0.0.1:5189/?inspect')
  await p.waitForFunction(() => !!window.view)
  await p.evaluate(() => {
    const { view, sound } = window
    view.eye.fov = 62
    view.eye.updateProjectionMatrix()
    view.eye.position.set(-0.14, 1.54, 0.61)
    view.draw(0.187, 1)
    sound.resume()
    sound.setVolume(0.92, false)
  })
  await p.evaluate(() => window.sound.ready)
  for (const audioOnly of reuse ? [false] : [true, false]) {
    await p.evaluate(async audioOnly => {
      const { view, sound } = window
      const { Residents } = await import('/src/residents.ts')
      const { landingPose } = await import('/src/landing-render.ts')
      const { takes } = await import('/src/takes.ts')
      const { tenement } = await import('/src/plan.ts')
      if (!audioOnly) sound.pause()
      const homes = new Residents(
        Object.assign(view.landing.pose, landingPose()),
        audioOnly ? sound : { neighbour() {}, hush() {}, domestic() {}, acoustics() {} },
        () => 0.743,
      )
      homes.touch('cord', 0, 15, 1)
      view.market.pose.flow = 0
      if (Object.keys(sound.tenants).length !== Object.keys(takes).length) throw Error('Missing resident tracks')
      const { messages } = await import('/src/i18n.ts')
      if (Object.keys(sound.sounds).length !== 7) throw Error('Missing Cantonese audio')
      await document.fonts.ready
      const c = sound.ctx,
        audio = c.createMediaStreamDestination(),
        compressor = c.createDynamicsCompressor()
      compressor.threshold.value = -11
      compressor.knee.value = 12
      sound.main.connect(compressor).connect(audio)
      const canvas = document.createElement('canvas')
      const w = (canvas.width = 1920),
        h = (canvas.height = 1080)
      const g = canvas.getContext('2d', { alpha: false })
      const vignette = g.createLinearGradient(0, 810, 0, h)
      vignette.addColorStop(0, '#0000')
      vignette.addColorStop(0.6, '#01050682')
      vignette.addColorStop(1, '#020505df')
      const logo = document.querySelector('h1 img')
      await logo.decode()
      const clamp = x => Math.min(1, Math.max(0, x))
      let current,
        first = 0
      function output(t) {
        // Burn both caption lines into this short film for silent feed playback.
        // The game itself draws a single, player-selected subtitle language.
        g.fillStyle = '#030505'
        g.fillRect(0, 0, w, h)
        g.globalAlpha = clamp(t / 0.31) * clamp((22.44 - t) / 0.59)
        g.drawImage(view.gl.domElement, 0, 0, w, h)
        const line = homes.caption?.id
        if (line && t < 22.44) {
          if (current !== line) {
            first = t
            current = line
            console.log('Caption', t, current)
          }
          const [zh, en] = takes[current]?.lines ?? messages[current]
          g.save()
          g.globalAlpha *= clamp((t - first) * 10)
          g.fillStyle = vignette
          g.fillRect(0, 810, w, 270)
          g.textAlign = 'center'
          g.shadowColor = '#000'
          g.shadowBlur = 8
          g.shadowOffsetY = 3
          g.font = '600 43px "PingFang HK",sans-serif'
          g.fillStyle = '#ffeed3'
          g.fillText(zh, 960, 939)
          g.fillStyle = '#fffcf3'
          g.font = '500 39px "Helvetica Neue",sans-serif'
          g.fillText(en, 960, 995)
          g.restore()
        }
        g.globalAlpha = 1
        if (t > 22.44) {
          g.save()
          g.globalAlpha = clamp((t - 22.44) / 0.46) * clamp((25.46 - t) / 0.55)
          g.globalCompositeOperation = 'screen'
          g.filter = 'invert(100%) sepia(46%) brightness(93%)'
          g.drawImage(logo, 574, 328, 772, 257)
          g.filter = 'none'
          g.textAlign = 'center'
          g.font = '500 34px Georgia'
          g.fillStyle = '#e4d9be'
          g.fillText('K   O   W   L   O   O   N', 960, 643)
          g.font = '600 45px "Songti TC","PingFang HK",serif'
          g.fillStyle = '#d9ab86'
          g.fillText('等　埋　佢', 960, 738)
          g.restore()
        }
      }
      const rec = new MediaRecorder(audio.stream, {
        mimeType: 'audio/webm;codecs=opus',
        audioBitsPerSecond: 192000,
      })
      let done = Promise.resolve()
      rec.ondataavailable = e => {
        if (!e.data.size) return
        done = done.then(async () => {
          const s = new Uint8Array(await e.data.arrayBuffer())
          let b = ''
          for (let i = 0; i < s.length; i += 32768) b += String.fromCharCode(...s.subarray(i, i + 32768))
          await window.emitChunk(btoa(b))
        })
      }
      const saved = new Promise(resolve => {
        rec.onstop = () => resolve(done)
      })
      // Camera knots: seconds, lateral offset, depth, pitch, yaw.
      const keys = [
        [0, -0.075, 29.06, 0.135, 0.023],
        [1.16, 0.023, 30.45, 0.116, -0.038],
        [2.527, 0.069, 32.031, -0.017, -0.047],
        [3.241, 0.062, 32.533, -0.077, 0.013],
        [4.5, 0.052, 32.551, -0.036, 0.026],
        [5.621, -0.01, 32.506, -0.007, 0.018],
        [6.162, -0.023, 32.455, -0.024, -0.049],
        [7.43, -0.021, 32.575, -0.094, -0.024],
        [8.33, -0.023, 33.073, -0.105, 0.012],
        [9.736, 0.041, 34.681, -0.081, -0.242],
        [10.95, 0.024, 36.02, -0.097, -0.087],
        [11.839, 0.102, 36.93, -0.14, 0.062],
        [12.785, 0.172, 37.771, -0.51, 0.507],
        [13.567, 0.111, 38.336, -0.404, 0.393],
        [14.617, 0.002, 39.041, -0.121, -0.104],
        [15.26, -0.036, 39.646, -0.095, -0.143],
        [16.13, -0.088, 40.442, -0.088, -0.566],
        [17.667, -0.149, 41.364, -0.04, -1.034],
        [18.36, -0.21, 41.435, -0.036, -1.139],
        [19.476, -0.314, 41.398, -0.045, -1.119],
        [20.941, -0.302, 41.343, -0.039, -1.038],
        [21.59, -0.294, 41.336, -0.067, -0.896],
        [22.424, -0.277, 41.27, -0.09, -0.017],
        [25.66, -0.277, 41.27, -0.09, -0.017],
      ]
      const sample = t => {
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
      const next = () => new Promise(r => requestAnimationFrame(r))
      const eye = view.eye,
        beam = eye.quaternion.clone()
      let ts = await next(),
        t = 0,
        frames = 0,
        prior = 0,
        step = 29.393
      // Cue the two optional noises at fixed instants in both passes of the recording.
      const actions = [
        [0.58, () => homes.out('countSteps', [-0.314, 3.381, -33.6], t, false)],
        [
          3.236,
          () => {
            if (audioOnly) sound.knockDoor(tenement.entry)
            homes.knock(t)
          },
        ],
        [10.736, () => homes.out('laughLittle', [1.221, 3.425, -37.9], t, false)],
      ]
      view.reducedFlicker = true
      if (audioOnly) rec.start(500)
      while (audioOnly ? t < 25.562 : frames < 767) {
        t = audioOnly ? ((await next()) - ts) / 1000 : frames / 30
        const [, x, d, pitch, yaw] = sample(t)
        const intensity = Math.min(1, Math.abs(d - sample(t - 0.025)[2]) * 38.33)
        const height = Math.min(1.98, Math.max(0, ((d - 29.019) * 0.165) / 0.271))
        if (audioOnly && step < d) {
          sound.step(height, false, false)
          step = d + 0.728
        }
        while (actions.length && t > actions[0][0]) actions.shift()[1]()
        eye.position.set(
          x + Math.sin(d * 4.327) * 0.011 * intensity,
          1.551 + height + 0.012 * Math.sin(d * 8.68) * intensity + 0.004 * Math.sin(t * 1.73),
          -d,
        )
        eye.rotation.set(pitch, yaw, -Math.sin(d * 4.327) * 0.0032 * intensity, 'YXZ')
        beam.slerp(eye.quaternion, 1 - Math.exp(-Math.min(0.1, t - prior) * 13.68))
        view.fly = -20
        const elapsed = t - 3.236
        view.visitor =
          elapsed < 2.92
            ? Math.max(-2, Math.min(-0.142, (elapsed - 1.69) * 0.993)) + Math.max(0, elapsed - 2.21) * 2.12
            : -10
        homes.next = 1000
        if (t < 22.44) homes.tick(t, t - prior, x, eye.position.y, -d, Math.floor(d / 0.728), false, false, 1)
        if (audioOnly) sound.tick(eye, t, view.fly, view.market.pose.flow, view.market.pose.open)
        else {
          view.draw(t + 0.766, 0, 1, beam)
          output(t)
          await window.sendFrame(canvas.toDataURL('image/jpeg', 0.965).split(',')[1])
          if (frames % 120 === 0) console.log('Frame', frames)
        }
        prior = t
        frames++
      }
      if (audioOnly) {
        rec.stop()
        await saved
      }
      console.log('Rendered', frames, 'frames in', t, 'seconds.')
    }, audioOnly)
  }
  encoder.stdin.end()
  const [code] = await finished
  if (code !== 0) throw Error('Encoder exited with ' + code)
  const report = execFileSync(
    'ffprobe',
    [
      '-loglevel',
      'error',
      '-select_streams',
      'v:0',
      '-show_entries',
      'stream=nb_frames',
      '-of',
      'json',
      outputFile,
    ],
    { encoding: 'utf8' },
  )
  const frames = Number(JSON.parse(report).streams[0].nb_frames)
  if (frames !== 767) throw Error('Incomplete recording')
  await rename(outputFile, 'releases/02B.1/Wait-for-Him.mp4')
  console.log('Verified MP4 with', frames, 'frames')
} finally {
  if (encoder && !encoder.stdin.writableEnded) encoder.stdin.end()
  await browser.close()
}
