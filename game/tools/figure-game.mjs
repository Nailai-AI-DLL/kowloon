import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdir, writeFile } from 'node:fs/promises'
const dir = 'releases/04A.1/game'
const fps = 24
const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => {
    if (m.type() === 'error' || m.text().includes('GL_INVALID')) errors.push(m.text())
  })
  await page.goto('http://127.0.0.1:5189/?inspect')
  await page.waitForFunction(() => window.view?.dinner)
  const counts = await page.evaluate(() => {
    const { gl, common } = view
    const sheet = common.uResidents.value.renderTarget
    const pixels = new Uint8Array(sheet.width * sheet.height * 4)
    gl.readRenderTargetPixels(sheet, 0, 0, sheet.width, sheet.height, pixels)
    return Array.from({ length: 4 }, (_, row) =>
      Array.from({ length: 9 }, (_, col) => {
        let filled = 0,
          hash = 0
        for (let i = 0; i < 256; i++)
          for (let j = 0; j < 128; j++) {
            const k = (row * 256 + i) * sheet.width + col * 128 + j
            if (pixels[k * 4] > 127) {
              filled++
              hash = (hash * 31 + i * 128 + j) >>> 0
            }
          }
        return { filled, hash }
      }),
    )
  })
  for (const row of counts) {
    console.log(row.map(t => t.filled))
    assert.ok(row.every(t => t.filled > 1800 && t.filled < 12000))
    assert.equal(new Set(row.map(t => t.hash)).size, 9)
  }
  if (process.argv.includes('movie')) {
    await mkdir(dir, { recursive: true })
    const encoder = spawn(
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
        '-c:v',
        'libx264',
        '-pix_fmt',
        'yuv420p',
        '-preset',
        'fast',
        '-crf',
        '16',
        '-movflags',
        '+faststart',
        dir + '/Figures.mp4',
      ],
      { stdio: ['pipe', 'ignore', 'inherit'] },
    )
    const finished = once(encoder, 'close')
    await page.exposeFunction('saveFrame', async (data, name) => {
      const jpg = Buffer.from(data.split(',')[1], 'base64')
      if (name) await writeFile(dir + '/' + name + '.jpg', jpg)
      if (!encoder.stdin.write(jpg)) await once(encoder.stdin, 'drain')
    })
    try {
      // Fixed camera review cuts. Drive the real game renderer at a fixed
      // timestep without introducing a shortcut or a clock into the player.
      await page.evaluate(async fps => {
        const { landingPose } = await import('/src/landing-render.ts')
        const { ease } = await import('/src/dinner.ts')
        const { eye } = view
        view.reducedFlicker = true
        const aim = (x, y, z, pitch, yaw, fov = 62) => {
          eye.position.set(x, y, z)
          eye.rotation.set(pitch, yaw, 0, 'YXZ')
          eye.fov = fov
          eye.updateProjectionMatrix()
        }
        const cut = async (name, seconds, sample, setup) => {
          const b = Object.assign(view.landing.pose, landingPose(), { wet: 1, red: 1, rotation: 1 })
          Object.assign(view.market.pose, { glimpse: 0, power: 1 })
          for (let i = 0; i < Math.round(seconds * fps); i++) {
            const t = i / fps
            setup(t, b, b.meal)
            view.draw(8 + t, 0, 1)
            await window.saveFrame(
              view.gl.domElement.toDataURL('image/jpeg', 0.95),
              i === Math.round(sample * fps) ? name : null,
            )
          }
        }
        await cut('Curtain', 2, 1, t => {
          view.market.pose.glimpse = ease(t / 0.45) * (1 - ease((t - 1.28) / 0.65))
          aim(1.84, 1.517, -16.52 - 0.08 * t, -0.084, 0.143)
        })
        await cut('Granny', 2.5, 1, (t, b) => {
          b.gate = 1
          b.visitor = -1.336 + 1.364 * ease((t + 0.5) / 1.33) - 1.576 * ease((t - 1.5) / 1.44)
          aim(-0.206, 3.52, -41.98, -0.132, -1.538)
        })
        await cut('Pencil', 2.5, 1.46, (t, b) => {
          b.door = 1
          Object.assign(b.sewing, {
            closed: 1,
            peek: 1,
            measure: 1 - ease((t - 2) / 1.47),
            rulerY: 1.665,
            ink: ease((t - 0.43) / 1.327),
            markY: 1.665,
          })
          aim(43.052, 4.958, -40.84, 0.036, -1.944)
        })
        const supper = (b, values) => {
          b.door = 1
          b.bridge.supper = true
          Object.assign(b.sewing, { closed: 1, ink: 1, markY: 1.665, nail: 1.42 })
          Object.assign(b.meal, { open: 1, fall: 1 }, values)
        }
        await cut('Serving', 3, 1.85, (t, b) => {
          supper(b, { seated: true, hand: t })
          aim(45.51, 4.578, -40.88, -0.39, -1.57, 68)
        })
        const look = t => ({
          yaw: 1.25 * (ease(t / 0.67) - 2 * ease((t - 1) / 0.82) + ease((t - 2) / 0.69)),
          pitch: -0.6 * (ease((t - 0.55) / 0.62) - ease((t - 1.57) / 0.81)),
        })
        await cut('Shadow', 3.5, 1.53, (t, b) => {
          supper(b, { seated: true, hand: 4, seat: 1, guest: 1, player: look(t), other: look(t - 0.5) })
          aim(45.51, 4.578, -41.2, -0.069, -1.57, 54)
        })
        await cut('Mirror', 2.5, 1.5, (t, b) => {
          supper(b, {
            leave: true,
            wipe: 1,
            child: ease(t / 0.63),
            childY: 1 - 0.49 * ease((t - 1.55) / 0.85),
          })
          aim(39.094, 4.96, -37.25, -0.107, -3.14)
        })
        await cut('Sash', 6.5, 0.85, (t, b) => {
          supper(b, {
            leave: true,
            wipe: 1,
            watch: true,
            sash: 1,
            hand: 4,
            final: 11.5 + t,
            replay: look(t + 0.2),
          })
          aim(39.73, 4.96, -37.77, -0.05, -1.57, 60)
        })
      }, fps)
    } finally {
      encoder.stdin.end()
    }
    assert.equal((await finished)[0], 0)
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
