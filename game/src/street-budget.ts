import type { AlleyRenderer } from './renderer'
// Main pass targets, in thousands. Secondary passes count toward the whole frame.
const limits = {
  '01': [450, 200],
  '02B': [350, 150],
  '03A': [350, 150],
  '03B': [600, 250],
  '03C': [450, 200],
  '04A': [400, 180],
  '04B wash': [250, 100],
  '04B shop': [350, 150],
  '04C clinic': [350, 150],
  '04C beds': [450, 180],
  '04C room': [300, 120],
}
export function monitor(v: AlleyRenderer, coarse: boolean, section: () => string) {
  const panel = document.createElement('pre')
  panel.style.cssText =
    'position:fixed;left:8px;top:8px;background:#090e0cdb;color:white;padding:10px;z-index:99999;font:12px/1.45 monospace;pointer-events:none'
  document.body.append(panel)
  const gl = v.gl,
    original = gl.render,
    i = Number(coarse)
  const mb = Math.ceil(
    [...v.library.values()].reduce(
      (n, t) =>
        n +
        4 *
          (t.image as HTMLImageElement).width *
          (t.image as HTMLImageElement).height *
          (t.generateMipmaps ? 4 / 3 : 1),
      0,
    ) / 1048576,
  )
  const ctx = gl.getContext() as WebGL2RenderingContext
  const timer = ctx.getExtension('EXT_disjoint_timer_query_webgl2')
  let query: WebGLQuery | null = null,
    active = false,
    gpu = timer ? '…' : 'N/A'
  let main = 0,
    reflect = 0,
    shadow = 0,
    last = 0,
    frames = 0
  gl.render = function (s, c) {
    const prev = gl.info.render.triangles,
      target = gl.getRenderTarget()
    original.call(gl, s, c)
    const n = gl.info.render.triangles - prev
    if (target === v.color) main += n
    else if (c === v.flash) shadow += n
    else if (c === v.reflection) reflect += n
  }
  function chapter(): keyof typeof limits {
    const zone = section(),
      { x, z } = v.eye.position
    if (zone.startsWith('night:'))
      return /beds|follow/.test(zone)
        ? '04C beds'
        : /return|corridor|clinic|exam/.test(zone)
          ? '04C clinic'
          : '04C room'
    if (zone.startsWith('shop:'))
      return /wake|wash|prints|wait|echo|mirror|point|gone|open/.test(zone) ? '04B wash' : '04B shop'
    return v.landing.pose.bridge.supper
      ? '04A'
      : x > 24
        ? '03C'
        : x > 7.8
          ? '03B'
          : x > 1.48 && z < -36
            ? '03A'
            : z < -31.93
              ? '02B'
              : '01'
  }
  return {
    begin() {
      if (timer && query && ctx.getQueryParameter(query, ctx.QUERY_RESULT_AVAILABLE)) {
        gpu = ctx.getParameter(timer.GPU_DISJOINT_EXT)
          ? '—'
          : (ctx.getQueryParameter(query, ctx.QUERY_RESULT) / 1e6).toFixed(2) + ' ms'
        ctx.deleteQuery(query)
        query = null
      }
      if (timer && !query) {
        query = ctx.createQuery()
        if (query) {
          ctx.beginQuery(timer.TIME_ELAPSED_EXT, query)
          active = true
        }
      }
      main = reflect = shadow = 0
      gl.info.reset()
    },
    end(now: number) {
      if (active) {
        ctx.endQuery(timer.TIME_ELAPSED_EXT)
        active = false
      }
      const { triangles, calls } = gl.info.render
      if (!calls) return
      frames++
      if (now - last < 500) return
      const fps = Math.round((frames * 1000) / (now - last)),
        id = chapter()
      last = now
      frames = 0
      const cap = limits[id][i] * 1000,
        all = coarse ? 500000 : 1200000,
        dc = coarse ? 120 : 250,
        mem = coarse ? 160 : 384
      panel.style.color = main > cap || triangles > all || calls > dc || mb > mem ? '#ffbd84' : '#bbffd5'
      panel.textContent = [
        id + '   ' + fps + ' fps / ' + (coarse ? 30 : 60),
        'Main ' + main + ' / ' + cap,
        'Mirror ' + reflect + '   Shadow ' + shadow,
        'Total ' + triangles + ' / ' + all,
        'Calls ' + calls + ' / ' + dc,
        'GPU ' +
          gpu +
          ' · ' +
          gl.info.memory.textures +
          ' textures / ' +
          gl.info.memory.geometries +
          ' meshes',
        gl.domElement.width + ' × ' + gl.domElement.height,
        'Atlas ~' + mb + ' / ' + mem + ' MiB',
      ].join('\n')
    },
  }
}
