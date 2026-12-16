import * as T from 'three'
import { Props, group, place, paint, placard, batch, pi, type Obj, type Mat } from './props'
import { puppet, opacity } from './figure/actor'
export function nightSet(library: Map<string, T.Texture>) {
  const scene = new T.Scene(),
    h = new Props(library),
    shell = group(scene)
  const { box: B, ball: O, rod: R, cyl: C, curve: wire, ring, ao, tex, lathe, random: r } = h
  const basic = (c: number) => new T.MeshBasicMaterial({ color: c })
  const tint = (color: number, opacity: number) =>
    new T.MeshPhongMaterial({ color, opacity, transparent: true, side: T.DoubleSide, depthWrite: false })
  const steel = tex('metal', 0xadb9b4, 1, 2, 66),
    pipe = tex('rust', 0x8a7663, 1, 4),
    wood = tex('wood', 0xc79767, 2, 1),
    mint = tex('flake', 0x90b59c, 3, 2),
    cement = tex('stucco', 0xb09779, 4, 2),
    white = 0xdad9bf,
    dark = 0x221f1b,
    red = 0x963c26,
    chrome = new T.MeshPhongMaterial({ color: 0xb0bfba, specular: 0xffffff, shininess: 68 }),
    vinyl = tex('jade', 0x346856, 2, 2, 37),
    cloth = tex('quilt', 0xb5ac95, 2, 1),
    paper = 0xe0cd9c
  const actor = (n = 0, p: Obj = scene) => {
    const mat = new T.MeshBasicMaterial({ color: 0x050403, transparent: true, opacity })
    mat.onBeforeCompile = shader => {
      shader.vertexShader =
        'varying float edgeGlow;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\n edgeGlow=pow(max(0.,1.-abs(dot(normalize(normalMatrix*normal),normalize((modelViewMatrix*vec4(position,1.)).xyz)))),3.);',
        )
      shader.fragmentShader =
        'varying float edgeGlow;\n' +
        shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          'diffuseColor.rgb+=vec3(.044,.067,.061)*edgeGlow;\n#include <opaque_fragment>',
        )
    }
    return puppet(p, mat, n)
  }
  const label = (
    p: Obj,
    str: string,
    x: number,
    y: number,
    z: number,
    w: number,
    b: number,
    vertical = false,
    hot = false,
  ) => B(p, placard(str, hot ? '#942c1c' : '#24251b', '#e8d9b4', vertical), x, y, z, w, b, 0.009)
  const side = (x: number, z: number, p: Obj = shell) => {
    const a = group(p, x, 0, z)
    a.rotation.y = (-Math.sign(x) * pi) / 2
    return a
  }
  const lights: T.PointLight[] = []
  const lamp = (x: number, y: number, z: number, c: number, v: number, d = 5) => {
    const a = place(scene, new T.PointLight(c, v, d), x, y, z)
    lights.push(a)
    a.visible = false
    return a
  }
  scene.background = new T.Color(0x070706)
  scene.fog = new T.FogExp2(0x161914, 0.078)
  scene.add(new T.HemisphereLight(0xe6f9f4, 0xc79671, 0.514))
  const torch = place(scene, new T.SpotLight(0xffedcf, 0, 9, 0.42, 0.72), 0, 0, 0)
  scene.add(torch.target)
  const tile = (u: number, v: number, blue = false) => {
    const map = paint(1024, 1024, c => {
      c.fillStyle = '#686359'
      c.fillRect(0, 0, 1024, 1024)
      for (let i = 0; i < 8; i++)
        for (let j = 0; j < 8; j++) {
          const x = i * 128,
            y = j * 128
          c.fillStyle = 'hsl(' + (blue ? 154 : 55) + ' 12% ' + (blue ? 39 + r() * 8 : 78 + r() * 14) + '%)'
          c.fillRect(x + 2, y + 2, 124, 124)
          c.strokeStyle = '#ffffff6e'
          c.strokeRect(x + 4, y + 4, 120, 120)
          if (r() < 0.09) {
            c.beginPath()
            c.moveTo(x, y + 11)
            for (let k = 1; k <= 9; k++) c.lineTo(x + k * 14, y + k * 9 + r() * 19)
            c.strokeStyle = '#41352566'
            c.stroke()
          }
        }
      for (let i = 0; i < 43000; i++) {
        c.fillStyle = '#442d171b'
        c.fillRect(r() * 1024, r() * 1024, r() * 3, r() * 4)
      }
      for (let i = 0; i < 81; i++) {
        const x = r() * 1024,
          y = r() * 1024,
          g = c.createRadialGradient(x, y, 0, x, y, 112)
        g.addColorStop(0, '#60451d39')
        g.addColorStop(1, '#60451d00')
        c.fillStyle = g
        c.fillRect(x - 112, y - 112, 224, 224)
      }
    })
    map.wrapS = map.wrapT = T.RepeatWrapping
    map.repeat.set(u, v)
    return new T.MeshPhongMaterial({ map, bumpMap: map, bumpScale: 0.002, specular: 0x505855, shininess: 48 })
  }
  const tiles = tile(5, 1),
    floor = tile(2, 5, true)
  function partition(z: number, x: number, w: number, m: Mat, title = '') {
    for (const s of [-1, 1]) {
      const edge = x + (s * w) / 2
      B(shell, m, (edge + s * 2.22) / 2, 1.33, z, 2.22 - s * edge, 2.66, 0.157)
      B(shell, wood, edge, 1.06, z + 0.084, 0.077, 2.12, 0.12)
    }
    B(shell, m, x, 2.387, z, w, 0.55, 0.16)
    B(shell, wood, x, 2.114, z + 0.078, w + 0.13, 0.084, 0.127)
    if (title) label(shell, title, x, 2.35, z + 0.101, w + 0.23, 0.32, false, true)
  }
  for (const [start, end] of [
    [3, -7],
    [-7, -17],
    [-17, -29],
    [-29, -39],
  ]) {
    const z = (start + end) / 2,
      len = start - end,
      clinic = start === -7,
      home = start <= -17
    const mat = clinic ? mint : home ? wood : cement
    B(shell, home ? tex('terrazzo', 0xb99f7a, 3, 6, 31) : floor, 0, -0.055, z, 4.41, 0.11, len)
    B(shell, cement, 0, 2.728, z, 4.5, 0.12, len)
    for (const s of [-1, 1]) {
      const wall = side(s * 2.2, z)
      B(wall, clinic ? mint : cement, 0, 1.331, -0.063, len, 2.67, 0.124)
      B(wall, clinic ? tiles : mat, 0, 0.708, 0.012, len, 1.414, 0.054)
      B(wall, clinic ? vinyl : wood, 0, 1.407, 0.057, len, 0.08, 0.049)
      B(wall, pipe, 0, 0.052, 0.049, len, 0.104, 0.045)
      for (let j = 0; j < len; j++) {
        ao(wall, j - len / 2 + 0.5, 0.007, 0.07, 2.18, 0.72)
        if (home) B(wall, wood, j - len / 2 + 0.05, 1.33, 0.026, 0.04, 2.67, 0.083)
      }
      for (let j = 0; j < 3; j++) {
        const y = 2.4 + j * 0.089
        R(wall, j === 0 ? pipe : steel, [-len / 2, y, 0.16], [len / 2, y, 0.16], 0.041 - j * 0.01)
        for (let i = 0; i < len; i += 1.42)
          R(wall, steel, [i - len / 2, y, 0.16], [i + 0.093 - len / 2, y, 0.16], 0.055 - j * 0.01)
      }
      for (let k = 0; k < 5; k++)
        wire(
          wall,
          dark,
          [
            [-len / 2, 2.51, 0.29],
            [1 - len / 2, 2.2 + r() * 0.4, 0.26],
            [0, 2.52, 0.31],
            [len * 0.29, 2.03 + r() * 0.42, 0.21],
            [len / 2, 2.54, 0.26],
          ],
          0.008,
          38,
        )
    }
  }
  B(shell, wood, 0, 1.33, 3, 4.4, 2.67, 0.08)
  for (const z of [-0.8, -4.4]) partition(z, 0, 1.29, mint)
  partition(-7, 0, 1.44, mint, '仁 安 牙 科')
  partition(-17, 1.02, 1.24, wood)
  partition(-29, 0, 1.28, wood, '阿明')
  partition(-34, 1.03, 1.3, wood)
  for (const z of [
    1, -2.38, -5.41, -8.64, -11.31, -14.84, -16.57, -18.05, -21, -24, -27.8, -30.7, -33.2, -36.8,
  ]) {
    const clinic = z < -7 && z > -17,
      cold = z > -7 || clinic
    const x = clinic ? 0 : (r() - 0.5) * 1.4
    if (cold) {
      B(shell, steel, x, 2.59, z, 1.33, 0.103, 0.19)
      for (const s of [-1, 1])
        R(shell, basic(0xc9fff5), [x - 0.58, 2.51, z + s * 0.054], [x + 0.58, 2.51, z + s * 0.054], 0.022)
    } else {
      R(shell, dark, [x, 2.67, z], [x, 2.39, z], 0.009)
      C(shell, steel, x, 2.36, z, 0.051, 0.11, 0.184)
      O(shell, basic(0xffdd97), x, 2.287, z, 0.062, 0.083, 0.062)
    }
    lamp(
      x,
      2.182,
      z,
      clinic ? 0xcefff5 : cold ? 0x83acbc : z === -24 ? 0x718895 : 0xffbf7c,
      clinic ? 4.52 : cold ? 1.47 : z < -29 ? 3.08 : 2.14,
    )
  }
  for (let i = 0; i < 16; i++) {
    const z = 1.8 - i * 0.53,
      x = Math.sin(i * 1.38) * 0.19
    O(shell, 0x384639, x, 0.003, z, 0.039, 0.002, 0.082)
    for (let j = 0; j < 5; j++)
      O(shell, 0x384639, x - 0.031 + j * 0.016, 0.003, z - 0.093, 0.007, 0.002, 0.01)
  }
  for (let i = 0; i < 2; i++) {
    const p = side(i ? -0.68 : 0.68, -2.6)
    B(p, wood, 0, 1.1, -0.039, 3.58, 2.25, 0.06)
    for (let j = -5; j <= 5; j++) B(p, mint, j * 0.331, 1, 0.012, 0.29, 1.89, 0.036)
    label(p, i ? '夜診照常' : '小童另議', 0, 1.56, 0.065, 0.31, 1.02, true, true)
    for (let j = 0; j < 3; j++)
      R(p, pipe, [-1.79, 0.17 + j * 0.092, 0.097], [1.79, 0.17 + j * 0.092, 0.097], 0.027)
  }
  for (const s of [-1, 1]) {
    const p = group(shell, s * 1.446, 0, -6.91)
    B(p, wood, 0, 1.28, 0, 1.32, 2.31, 0.046)
    B(p, basic(0x607e71), 0, 1.46, 0.03, 1.17, 1.67, 0.024)
    label(p, s < 0 ? '補牙脫牙' : '夜診照常', 0, 1.46, 0.057, 0.43, 1.43, true, true)
  }
  const clock = (p: Obj, x: number, y: number, z: number) => {
    const a = group(p, x, y, z)
    O(a, white, 0, 0, 0, 0.225, 0.225, 0.026)
    ring(a, wood, 0, 0, 0.018, 0.23, 0.021).rotation.x = 0
    for (let i = 0; i < 12; i++) {
      const g = group(a)
      g.rotation.z = (i * pi) / 6
      B(g, dark, 0, 0.186, 0.035, 0.008, 0.025, 0.007)
    }
    for (const [angle, len] of [
      [1.36, 0.161],
      [0.122, 0.11],
    ]) {
      const g = group(a)
      g.rotation.z = angle
      B(g, dark, 0, len * 0.5, 0.04, 0.014, len, 0.011)
    }
  }
  const register = side(2.105, -9.43)
  B(register, wood, 0, 0.5, 0.32, 3.19, 1, 0.63)
  B(register, vinyl, 0, 1, 0.32, 3.32, 0.065, 0.75)
  B(register, wood, 0, 1.64, 0.028, 3.17, 1.27, 0.073)
  for (let i = 0; i < 9; i++)
    for (let j = 0; j < 4; j++) {
      const x = -1.39 + i * 0.347,
        y = 1.163 + j * 0.301
      B(register, wood, x, y, 0.134, 0.331, 0.282, 0.169)
      B(register, paper, x, y, 0.226, 0.129, 0.056, 0.009)
      O(register, steel, x, y - 0.074, 0.248, 0.023)
    }
  for (const x of [-1.5, -0.51, 0.51, 1.5]) B(register, wood, x, 1.64, 0.462, 0.047, 1.239, 0.057)
  B(register, tint(0xb9eee0, 0.29), 0, 1.783, 0.468, 3.053, 0.902, 0.018)
  label(register, '掛　號', 0, 1.823, 0.515, 0.883, 0.263, false, true)
  for (let i = 0; i < 16; i++)
    B(register, i % 2 ? paper : white, -0.922, 1.04 + i * 0.008, 0.438, 0.456, 0.008, 0.296).rotation.y =
      r() * 0.08
  B(register, dark, 0.79, 1.132, 0.422, 0.43, 0.168, 0.32)
  R(register, dark, [0.576, 1.258, 0.422], [1.014, 1.258, 0.422], 0.045)
  for (const x of [0.57, 1.019]) O(register, dark, x, 1.244, 0.423, 0.073, 0.06, 0.071)
  ring(register, white, 0.794, 1.223, 0.51, 0.093, 0.009)
  wire(
    register,
    dark,
    [
      [1, 1.26, 0.42],
      [1.2, 1, 0.73],
      [1.28, 0.44, 0.76],
      [0.98, 0.89, 0.804],
      [0.886, 1.08, 0.59],
    ],
    0.011,
  )
  const bench = side(-2.089, -9.482)
  B(bench, wood, 0, 0.226, 0.307, 3.17, 0.42, 0.526)
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.619
    B(bench, vinyl, x, 0.48, 0.325, 0.587, 0.115, 0.543)
    B(bench, vinyl, x, 0.776, 0.106, 0.587, 0.556, 0.12).rotation.x = 0.14
    for (const y of [0.66, 0.91]) for (const dx of [-0.154, 0.154]) O(bench, steel, x + dx, y, 0.193, 0.012)
  }
  for (let i = 0; i < 6; i++)
    B(bench, i === 5 ? red : paper, -0.66, 0.55 + i * 0.012, 0.386, 0.222, 0.011, 0.312).rotation.y =
      r() * 0.42
  clock(bench, 1.212, 1.91, 0.168)
  label(bench, '仁安牙科價目表', -0.387, 2.066, 0.081, 1.778, 0.302, false, true)
  for (const [i, str] of ['補牙　十五元', '脫牙　十元', '洗牙　二十元', '小童另議'].entries())
    label(bench, str, -0.387, 1.848 - i * 0.168, 0.081, 1.626, 0.163)
  const cuts = [actor(), actor(1)]
  for (const [i, mask] of cuts.entries()) {
    mask.root.scale.set(0.83, 0.945, 0.037)
    mask.root.position.set(i ? 0.09 : -0.598, i ? 0.28 : 0.12, -12.081)
    mask.root.traverse(o => {
      if (o instanceof T.Mesh) {
        o.renderOrder = -4
        o.material.opacity = 0.47
      }
    })
  }
  const curtain = group(scene, 2.16, 0, -11.97)
  R(shell, chrome, [-2.17, 2.47, -11.97], [2.17, 2.47, -11.97], 0.022)
  const gauze = tint(0x689783, 0.49)
  for (let i = 0; i < 74; i++) {
    const x = -0.029 - i * 0.0586
    B(curtain, gauze, x, 1.341, Math.sin(i * 0.592) * 0.049, 0.059, 2.152 + r() * 0.03, 0.018)
    if (i % 3 === 0) ring(curtain, chrome, x, 2.44, 0, 0.051, 0.006).rotation.z = pi / 2
  }
  batch(curtain)
  curtain.children.forEach(o => (o.renderOrder = 4))
  const chair = group(shell, -0.514, 0, -14.45)
  ao(chair, 0, 0.009, 0, 2.24, 3.14)
  lathe(chair, chrome, 0, 0, 0, [
    [0.49, 0.02],
    [0.47, 0.073],
    [0.3, 0.128],
    [0.24, 0.157],
    [0.17, 0.27],
    [0.15, 0.555],
  ])
  for (let i = 0; i < 7; i++) ring(chair, steel, 0, 0.305 + i * 0.032, 0, 0.163, 0.015)
  const pad = (x: number, y: number, z: number, w: number, d: number, len: number, tilt: number) => {
    const a = group(chair, x, y, z)
    a.rotation.x = tilt
    B(a, steel, 0, -0.073, 0, w + 0.043, 0.083, len + 0.024)
    B(a, vinyl, 0, 0, 0, w, d, len)
    for (const s of [-1, 1]) R(a, vinyl, [(w * s) / 2, 0, -len * 0.489], [(w * s) / 2, 0, len * 0.489], 0.063)
    for (let i = 0; i < 5; i++) O(a, vinyl, (i - 2) * w * 0.19, 0.046, 0, w * 0.12, 0.041, len * 0.486)
  }
  pad(0, 0.665, 0, 0.61, 0.16, 0.672, 0)
  pad(0, 0.943, -0.624, 0.563, 0.133, 0.91, 0.753)
  pad(0, 1.319, -1.005, 0.327, 0.1, 0.261, 0.43)
  pad(0, 0.503, 0.66, 0.525, 0.133, 0.688, 0.48)
  for (const s of [-1, 1]) {
    wire(
      chair,
      chrome,
      [
        [s * 0.26, 0.535, 0.28],
        [s * 0.371, 0.82, 0.23],
        [s * 0.371, 0.844, -0.286],
        [s * 0.26, 0.629, -0.35],
      ],
      0.022,
    )
    B(chair, vinyl, s * 0.371, 0.859, 0, 0.082, 0.062, 0.462)
  }
  C(chair, white, 0.72, 0.38, -0.47, 0.102, 0.76)
  lathe(chair, white, 0.72, 0.77, -0.47, [
    [0.06, 0],
    [0.16, 0.061],
    [0.213, 0.157],
    [0.211, 0.184],
    [0.189, 0.181],
    [0.119, 0.099],
    [0.032, 0.065],
  ])
  wire(
    chair,
    chrome,
    [
      [0.91, 0.79, -0.46],
      [0.91, 1.078, -0.46],
      [0.8, 1.12, -0.46],
      [0.746, 1.059, -0.46],
    ],
    0.014,
  )
  for (let i = 0; i < 5; i++)
    wire(
      chair,
      i % 2 ? white : steel,
      [
        [0.71, 0.692, -0.41],
        [0.948, 0.282, 0.044 + i * 0.021],
        [0.822, 0.8, 0.201 + i * 0.065],
        [0.731, 1, 0.163 + i * 0.047],
      ],
      0.009,
      25,
    )
  const lightArm = group(scene, -0.52, 2.481, -14.9)
  C(shell, steel, -0.52, 2.541, -14.9, 0.139, 0.24)
  R(lightArm, white, [0, 0, 0], [0.655, -0.136, 0], 0.041)
  R(lightArm, steel, [0.655, -0.136, 0], [0.319, -0.531, 0], 0.053)
  for (const [x, y] of [
    [0, 0],
    [0.655, -0.136],
    [0.319, -0.531],
  ])
    O(lightArm, chrome, x, y, 0, 0.081)
  const head = group(lightArm, 0.319, -0.531, 0)
  O(head, steel, 0, 0, 0, 0.256, 0.129, 0.216)
  const lens = basic(0xfffdd5)
  O(head, lens, 0, 0, 0.102, 0.204, 0.103, 0.142)
  for (const s of [-1, 1]) R(head, white, [s * 0.269, -0.129, 0], [s * 0.269, 0.129, 0], 0.021)
  const beam = place(head, new T.SpotLight(0xfffcd9, 6, 5.4, 0.33, 0.48), 0, 0, 0.213)
  place(head, beam.target, 0, 0, 1)
  const doc = actor(),
    patient = actor(),
    shadow = actor()
  doc.root.position.set(-1.159, 0, -14.936)
  doc.root.rotation.y = -1.84
  patient.root.position.set(-0.516, 0.216, -14.44)
  patient.root.rotation.y = pi
  shadow.root.position.set(-1.54, 0.058, -16.792)
  shadow.root.scale.set(1.11, 1.196, 0.023)
  shadow.root.rotation.y = 0
  lamp(-1.23, 1.63, -15.867, 0xafffef, 1.44, 2.7)
  const counter = side(-2.094, -14.47)
  B(counter, wood, 0, 0.415, 0.23, 4.24, 0.83, 0.427)
  B(counter, white, 0, 0.841, 0.235, 4.26, 0.05, 0.527)
  for (let i = 0; i < 8; i++) {
    const x = -1.833 + i * 0.52
    B(counter, mint, x, 0.47, 0.46, 0.491, 0.691, 0.061)
    R(counter, chrome, [x - 0.089, 0.681, 0.517], [x + 0.089, 0.681, 0.517], 0.013)
  }
  for (let i = 0; i < 23; i++) {
    const x = -1.92 + i * 0.169,
      y = 0.11 + r() * 0.127
    C(counter, [white, 0x63341e, 0x375746][i % 3], x, 0.869 + y / 2, 0.29, 0.066, y)
    C(counter, paper, x, 0.86 + y / 2, 0.29, 0.067, 0.064)
    C(counter, chrome, x, 0.889 + y, 0.29, 0.05, 0.051)
  }
  B(shell, white, -0.86, 1.41, -16.876, 2.427, 1.903, 0.054)
  label(shell, '請先漱口', -0.84, 2.032, -16.816, 1.28, 0.282)
  const poster = paint(512, 384, c => {
    c.fillStyle = '#decda9'
    c.fillRect(0, 0, 512, 384)
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 14; i++) {
        const a = (i * pi) / 13
        c.fillStyle = '#8a3424'
        c.beginPath()
        c.ellipse(254 + 193 * Math.cos(a), 191 + (j ? 1 : -1) * (22 + 118 * Math.sin(a)), 23, 28, -a, 0, 7)
        c.fill()
        c.fillStyle = '#ffefcd'
        c.fillRect(239 + 193 * Math.cos(a), 177 + (j ? 1 : -1) * (22 + 118 * Math.sin(a)), 29, 31)
      }
  })
  B(shell, new T.MeshPhongMaterial({ map: poster }), -0.84, 1.414, -16.806, 1.19, 0.861, 0.026)
  const tray = group(shell, 1.61, 0, -15.15)
  C(tray, chrome, 0, 0.49, 0, 0.027, 0.948)
  C(tray, steel, 0, 0.057, 0, 0.224, 0.072)
  B(tray, chrome, 0, 0.973, 0, 0.57, 0.038, 0.37)
  for (let j = 0; j < 7; j++) {
    const x = -0.21 + j * 0.069
    R(tray, steel, [x, 0.998, -0.12], [x, 0.998, 0.097], 0.008)
    O(tray, chrome, x, 0.998, 0.111, 0.022, 0.006, 0.026)
  }
  const beads = group(scene, 1.02, 0, -16.87)
  for (let i = -10; i <= 10; i++) {
    const strand = group(beads, i * 0.054, 2.049, 0)
    for (let j = 0; j < 33; j++)
      O(strand, [red, wood, 0xc1a063][(i + 12 + j) % 3], 0, -0.058 * j, 0, 0.013, 0.033, 0.013)
    batch(strand)
  }
  const sleepers = [],
    sheet = tint(0xdbcfa6, 0.136)
  for (const s of [-1, 1])
    for (let i = 0; i < 5; i++) {
      const z = -18.436 - 2.297 * i
      const bed = side(s * 2.153, z)

      B(bed, wood, 1.117, 1.184, 0.506, 0.048, 2.368, 1.118)
      for (const x of [-1.012, 1.012])
        for (const d of [0.164, 0.982]) R(bed, steel, [x, 0.014, d], [x, 2.31, d], 0.028)
      for (const y of [0.324, 1.397, 2.301]) {
        for (const d of [0.163, 0.982]) R(bed, steel, [-1.024, y, d], [1.024, y, d], 0.021)
        for (const x of [-1.014, 1.014]) R(bed, steel, [x, y, 0.167], [x, y, 0.988], 0.019)
        if (y > 2) continue
        B(bed, wood, 0, y, 0.568, 2.062, 0.064, 0.862)
        B(bed, cloth, 0, y + 0.103, 0.56, 1.99, 0.144, 0.839)
        O(bed, white, -0.808, y + 0.194, 0.559, 0.176, 0.066, 0.29)
        R(bed, steel, [-1, y + 0.364, 0.991], [-0.212, y + 0.364, 0.991], 0.015)
        if (y > 1 && i > 0) continue
        const backing = basic((i + s) % 2 ? 0x574e3a : 0x3d4948)
        B(bed, backing, 0, y + 0.562, 0.081, 1.891, 0.85, 0.023)
        for (let k = -4; k <= 4; k++) B(bed, wood, k * 0.228, y + 0.56, 0.106, 0.019, 0.861, 0.023)
        const frame = side(s * 1.59, z, scene)
        const body = actor((i + (s === 1 ? 1 : 0) + (y > 1 ? 1 : 0)) % 3, frame)
        body.root.rotation.y = 0
        const blanket = O(
          frame,
          tex('quilt', i % 2 ? 0xa08165 : 0x839d86),
          0.38,
          y + 0.282,
          0,
          0.526,
          0.152,
          0.349,
        )
        sleepers.push({ body, frame, y, z, s, blanket, wake: 0 })
      }
      for (let j = 0; j < 6; j++)
        R(bed, steel, [0.693, 0.241 + j * 0.225, 1.035], [1.006, 0.241 + j * 0.225, 1.035], 0.014)
      R(bed, chrome, [0.693, 0.111, 1.034], [0.693, 1.66, 1.034], 0.019)
      B(bed, wood, 0, 0.16, 0.67, 1.32, 0.249, 0.671)
      for (const x of [-0.47, 0.47]) B(bed, steel, x, 0.16, 1.013, 0.066, 0.23, 0.015)
      ao(bed, 0, 0.009, 0.805, 3.1, 1.64)
      if (i % 2 === 1) B(bed, sheet, -0.65, 1.338, 1.077, 0.616, 1.94, 0.014).rotation.z = 0.062
      wire(
        bed,
        dark,
        [
          [-1, 2.386, 1.12],
          [0, 2.211, 1.132],
          [1, 2.39, 1.144],
        ],
        0.006,
      )
      for (let n = 0; n < 4; n++) {
        const x = -0.73 + n * 0.436
        wire(
          bed,
          steel,
          [
            [x, 2.257, 1.118],
            [x - 0.146, 2.119, 1.118],
            [x + 0.14, 2.119, 1.118],
            [x, 2.231, 1.118],
          ],
          0.006,
        )
        B(bed, [vinyl, cloth, white, 0x874433][(n + i) % 4], x, 1.99, 1.114, 0.24, 0.348, 0.043).rotation.z =
          r() * 0.169
      }
    }
  const woman = actor(1),
    cradle = group(scene, -0.685, 0.341, -20.39)
  woman.root.position.set(-0.761, 0.019, -20.996)
  woman.root.rotation.y = pi
  B(shell, red, -0.761, 0.212, -20.996, 0.41, 0.424, 0.414)
  for (const s of [-1, 1]) {
    B(cradle, wood, 0, 0, 0, 0.478, 0.086, 0.785)
    R(cradle, wood, [s * 0.21, 0.24, -0.38], [s * 0.21, 0.24, 0.38], 0.029)
    for (let j = 0; j < 11; j++)
      R(cradle, wood, [s * 0.21, 0, -0.358 + j * 0.071], [s * 0.21, 0.241, -0.358 + j * 0.071], 0.009)
    wire(
      cradle,
      wood,
      [
        [-0.329, -0.229, s * 0.287],
        [0, -0.318, s * 0.287],
        [0.329, -0.229, s * 0.287],
      ],
      0.026,
    )
    B(cradle, wood, 0, -0.147, s * 0.29, 0.093, 0.29, 0.059)
  }
  O(cradle, cloth, 0, 0.108, 0, 0.199, 0.122, 0.344)
  const girl = actor(3)
  girl.root.position.set(0.877, -0.16, -18.863)
  girl.root.rotation.y = 1.31
  const obstacles = [
    ['canKick', 0.36, -19.1],
    ['scrape', -0.63, -22.1],
    ['china', 0.56, -23.79],
    ['broomFall', -0.716, -25.37],
    ['china', 0.76, -27.02],
  ] as const
  const loose = obstacles.map(([id, x, z], i) => {
    const a = group(scene, x, 0.02, z)
    if (i === 0) {
      C(a, red, 0, 0.067, 0, 0.046, 0.134)
      C(a, chrome, 0, 0.137, 0, 0.047, 0.006)
    } else if (i === 1) {
      C(a, red, 0, 0.369, 0, 0.181, 0.049)
      for (const q of [-1, 1])
        for (const j of [-1, 1]) R(a, red, [q * 0.127, 0, j * 0.13], [q * 0.104, 0.365, j * 0.1], 0.023)
    } else if (i === 3) {
      C(a, wood, 0, 0.83, 0, 0.018, 1.36)
      C(a, 0xaa7342, 0, 0.122, 0, 0.052, 0.244, 0.144)
    } else {
      lathe(a, 0x264c32, 0, 0, 0, [
        [0.055, 0],
        [0.061, 0.021],
        [0.061, 0.205],
        [0.029, 0.252],
        [0.024, 0.343],
        [0.028, 0.361],
      ])
      C(a, paper, 0, 0.126, 0, 0.062, 0.091)
    }
    ao(shell, x, 0.007, z, 0.49, 0.38)
    return { a, x, z, id, at: Infinity }
  })
  const tv = group(shell, 1.53, 0, -28.545)
  B(tv, wood, 0, 0.74, 0, 1.046, 1.48, 0.48)
  const phosphor = basic(0x829794)
  O(tv, phosphor, 0, 1.15, 0.236, 0.446, 0.266, 0.086)
  for (const y of [0.246, 0.467, 0.687]) B(tv, wood, 0, y, 0.252, 0.887, 0.201, 0.029)
  for (let j = 0; j < 20; j++) B(tv, 0x343734, 0, 0.92 + j * 0.023, 0.321, 0.598, 0.004, 0.004)
  const screenGlow = lamp(1.17, 1.26, -28.121, 0x9abfff, 1.7, 3.7)
  const altar = group(shell, -1.38, 0, -28.511)
  B(altar, red, 0, 0.56, 0, 0.849, 1.12, 0.44)
  label(altar, '門口土地財神', 0, 0.647, 0.233, 0.314, 0.804, true, true)
  for (const s of [-1, 1]) O(altar, basic(0xff3106), s * 0.303, 0.72, 0.258, 0.042, 0.076, 0.042)
  lamp(-1.29, 0.711, -28.09, 0xff3513, 0.79, 2.5)
  const fan = group(scene, 0, 2.29, -23.27)
  C(shell, steel, 0, 2.48, -23.27, 0.032, 0.374)
  C(fan, vinyl, 0, 0, 0, 0.119, 0.151)
  for (let i = 0; i < 3; i++) {
    const a = group(fan)
    a.rotation.y = (i * 2 * pi) / 3
    B(a, wood, 0.43, 0, 0, 0.741, 0.021, 0.119).rotation.x = 0.174
  }
  const bed = side(2.028, -31.58)
  B(bed, wood, 0, 0.22, 0.584, 2.17, 0.44, 1.085)
  B(bed, cloth, 0, 0.49, 0.584, 2.12, 0.128, 1.04)
  O(bed, white, -0.768, 0.596, 0.55, 0.23, 0.082, 0.382)
  B(bed, cloth, 0.398, 0.627, 0.57, 1.28, 0.153, 1.078)
  const desk = side(-2.091, -31.83)
  B(desk, wood, 0, 0.728, 0.516, 2.55, 0.085, 1.03)
  for (const x of [-1.15, 0.989]) B(desk, wood, x, 0.36, 0.428, 0.177, 0.717, 0.846)
  for (let i = 0; i < 13; i++)
    B(
      desk,
      [red, vinyl, wood, white][i % 4],
      -1.13 + i * 0.061,
      0.922,
      0.24,
      0.055,
      0.277 + r() * 0.08,
      0.223,
    )
  C(desk, white, 0.47, 0.91, 0.249, 0.096, 0.264)
  for (let i = 0; i < 9; i++)
    R(
      desk,
      i % 2 ? red : wood,
      [0.47, 0.879, 0.24],
      [0.37 + r() * 0.196, 1.12 + r() * 0.093, 0.24 + r() * 0.06],
      0.007,
    )
  B(desk, red, 0.12, 0.794, 0.785, 0.344, 0.037, 0.413)
  label(desk, '我的家', 0.12, 0.817, 0.797, 0.265, 0.107).rotation.x = -pi / 2
  const tape = group(desk, -0.678, 0.838, 0.731)
  B(tape, dark, 0, 0, 0, 0.559, 0.123, 0.321)
  B(tape, steel, 0, 0.062, 0, 0.281, 0.024, 0.163)
  for (const s of [-1, 1]) C(tape, white, s * 0.074, 0.083, 0, 0.04, 0.014)
  for (let i = 0; i < 7; i++)
    B(tape, i === 4 ? red : white, -0.139 + i * 0.047, 0.076, 0.123, 0.038, 0.03, 0.049)
  const bulb = basic(0xffc176)
  C(desk, red, 0.891, 0.791, 0.631, 0.161, 0.047)
  wire(
    desk,
    steel,
    [
      [0.89, 0.82, 0.632],
      [0.98, 1.223, 0.582],
      [0.755, 1.33, 0.616],
    ],
    0.022,
  )
  C(desk, red, 0.755, 1.244, 0.617, 0.073, 0.171, 0.207)
  O(desk, bulb, 0.755, 1.151, 0.617, 0.083)
  lamp(-1.371, 1.094, -32.52, 0xffac50, 1.39, 2.95)
  for (let j = 0; j < 5; j++) {
    const card = paint(256, 308, c => {
      c.fillStyle = '#e4d4ad'
      c.fillRect(0, 0, 256, 308)
      for (let k = 0; k < 7; k++) {
        c.strokeStyle = ['#81533d', '#994533', '#36516a'][k % 3]
        c.lineWidth = 3
        c.strokeRect(11 + k * 35, 33 + r() * 97, 29, 153)
        for (let m = 0; m < 5; m++) c.fillRect(11 + k * 35, 120 + m * 18, 11, 9)
      }
      c.fillStyle = '#37291f'
      c.font = '24px serif'
      c.fillText(['龍津樓', '我屋企', '阿媽', '婆婆', '二〇七'][j], 26, 289)
    })
    B(
      desk,
      new T.MeshPhongMaterial({ map: card }),
      -1.044 + j * 0.52,
      1.645 + r() * 0.241,
      0.07,
      0.472,
      0.601,
      0.014,
    ).rotation.z = r() * 0.25 - 0.125
  }
  const marks = group(shell, -0.598, 0, -33.889)
  B(marks, wood, 0, 1.1, 0, 0.814, 2.2, 0.061)
  for (let i = 0; i < 45; i++)
    B(marks, dark, -0.321, 0.7 + i * 0.025, 0.034, i % 4 ? 0.051 : 0.134, 0.005, 0.008)
  for (const [j, y] of [0.89, 1.03, 1.12, 1.19, 1.25, 1.73].entries())
    label(
      marks,
      ['82　89', '84　103', '86　112', '88　119', '89.3.14　125', '89.3.14　173'][j],
      0.061,
      y,
      0.04,
      0.53,
      0.056,
      false,
      j > 3,
    )
  const toy = group(shell, 0.538, 0.021, -31.67)
  B(toy, red, 0, 0.102, 0, 0.369, 0.174, 0.142)
  for (let i = 0; i < 5; i++)
    for (const y of [0.09, 0.157]) B(toy, 0x363f3b, -0.132 + i * 0.066, y, 0, 0.052, 0.04, 0.154)
  for (const x of [-0.109, 0.11]) R(toy, dark, [x, 0.032, -0.089], [x, 0.032, 0.089], 0.039)
  for (let i = 0; i < 13; i++) O(shell, [red, chrome, vinyl][i % 3], r() - 0.5, 0.019, -31 - r(), 0.018)
  B(shell, red, 1.54, 0.26, -30.096, 0.407, 0.523, 0.237)
  ring(shell, red, 1.54, 0.514, -30.096, 0.096, 0.017).rotation.x = 0
  for (const s of [-1, 1]) {
    B(shell, cement, s * 1.42, 1.343, -38.39, 1.662, 2.684, 0.188)
    B(shell, wood, s * 0.59, 1.172, -38.18, 0.139, 2.345, 0.29)
    B(shell, wood, s * 1.797, 0.491, -36.421, 0.721, 0.976, 2.832)
    for (let i = 0; i < 8; i++) B(shell, wood, s * 1.46, 0.48, -35.239 - i * 0.331, 0.061, 0.843, 0.297)
  }
  B(shell, wood, 0, 2.466, -38.29, 1.3, 0.451, 0.17)
  B(shell, basic(0xffe4b2), 0, 1.166, -38.82, 1.59, 2.414, 0.09)
  B(shell, placard('207', '#14171b', '#fffef6'), 1.017, 1.653, -38.233, 0.417, 0.213, 0.017)
  const door = group(scene, -0.53, 0, -38.192)
  B(door, wood, 0.535, 1.132, 0, 1.062, 2.265, 0.077)
  for (const y of [0.571, 1.708]) B(door, wood, 0.535, y, 0.051, 0.854, 0.915, 0.035)
  O(door, chrome, 0.927, 0.941, 0.113, 0.068)
  C(door, dark, 0.53, 1.42, 0.089, 0.041, 0.074).rotation.x = pi / 2
  ring(door, chrome, 0.53, 1.42, 0.122, 0.043, 0.008).rotation.x = 0
  B(shell, basic(0x796241), -0.524, 1.177, -34.12, 1.79, 2.287, 0.025)
  for (let i = 0; i < 11; i++) B(shell, wood, -1.372 + i * 0.167, 1.15, -34.144, 0.022, 2.316, 0.032)
  lamp(0.39, 1.511, -35.327, 0xffbc79, 1.47, 2.66)
  const boy = actor(3),
    hand = group(scene, 0, 0, 0),
    ink = new T.MeshBasicMaterial({ color: 0x060504, transparent: true, opacity })
  O(hand, ink, 0, 0, 0, 0.091, 0.059, 0.073)
  R(hand, ink, [0.248, -0.088, -0.162], [0.036, -0.006, -0.025], 0.049)
  O(hand, ink, 0.247, -0.089, -0.162, 0.063, 0.062, 0.067)
  R(hand, ink, [0.248, -0.088, -0.162], [0.23, 0.026, -0.545], 0.065)
  const nail = group(scene)
  R(nail, steel, [0, 0, 0], [0, 0.144, 0], 0.009)
  O(nail, chrome, 0, 0.147, 0, 0.028, 0.009, 0.028)
  const handle = group(door, 0.921, 0.928, 0.192)
  R(handle, chrome, [0, 0, 0], [-0.157, 0, 0], 0.021)
  const tintDrop = tint(0xbfefff, 0.31)
  const glass = tint(0x94d6df, 0.31)
  for (const s of [-1, 1]) {
    const p = side(s * 2.107, -36.4)
    B(p, glass, 0, 1.668, 0.07, 2.351, 1.164, 0.03)
    for (let i = 0; i < 15; i++) B(p, steel, -1.104 + i * 0.157, 1.668, 0.11, 0.022, 1.211, 0.033)
    for (const y of [1.093, 1.46, 2.218]) B(p, wood, 0, y, 0.14, 2.4, 0.035, 0.061)
  }
  // Household clutter and small pools of light to break up the long aisle.
  for (const sign of [-1, 1]) {
    const sill = side(sign * 2.102, -36.33)
    const color = basic(sign === 1 ? 0x38474b : 0x594834)
    B(sill, color, 0, 1.655, 0.046, 2.343, 1.18, 0.02)
    for (let i = 0; i < 67; i++)
      B(sill, tintDrop, (r() - 0.5) * 2.23, 1.14 + r() * 1.04, 0.092, 0.004, r() * 0.16, 0.004)
    for (let i = 0; i < 17; i++) {
      const x = -1.06 + r() * 2.051,
        y = 1.014 + r() * 0.073
      C(sill, i % 3 ? 0x764130 : white, x, y, 0.37, 0.033, 0.109)
      C(sill, 0xaaa398, x, y + 0.068, 0.37, 0.018, 0.037)
    }
  }
  for (let i = 0; i < 5; i++) {
    const p = side(i % 2 ? 1.035 : -1.035, -18.447 - i * 2.297)
    B(p, wood, 0.888, 1.51, 0.036, 0.201, 0.288, 0.041)
    label(p, ['馮', '陳', '梁', '羅', '余'][i], 0.887, 1.5, 0.065, 0.151, 0.176)
    for (let j = 0; j < 4; j++) {
      const x = -0.74 + 0.119 * j
      O(p, j % 2 === 0 ? 0x443b30 : 0x354953, x, 0.03, 0.078, 0.047, 0.026, 0.136)
      O(p, 0x928664, x, 0.053, 0.116, 0.048, 0.023, 0.036)
    }
    if (i === 2 || i === 3) {
      const y = 0.342
      B(p, white, 0.48, y, 0.015, 0.633, 0.513, 0.35)
      for (let k = -2; k <= 2; k++)
        B(p, k % 2 ? red : 0x234366, 0.48 + k * 0.122, y, 0.192, 0.057, 0.494, 0.005)
      for (const d of [-1, 1])
        wire(
          p,
          dark,
          [
            [0.35, 0.54, 0.125 * d],
            [0.365, 0.699, 0.125 * d],
            [0.61, 0.699, 0.125 * d],
            [0.623, 0.54, 0.125 * d],
          ],
          0.017,
        )
    }
  }
  for (const x of [0.796, 1.237]) {
    const p = group(shell, x, 0, -33.149)
    C(p, wood, 0, 0.447, 0, 0.031, 0.897)
    C(p, red, 0, 0.877, 0, 0.201, 0.081)
  }
  const posterBoard = side(2.116, -13.77)
  for (let i = 0; i < 2; i++) {
    B(posterBoard, wood, -0.71 + i * 1.417, 1.613, 0.081, 1.24, 1.136, 0.073)
    B(
      posterBoard,
      new T.MeshPhongMaterial({ map: poster }),
      -0.71 + i * 1.417,
      1.632,
      0.141,
      1.124,
      0.94,
      0.033,
    )
    label(posterBoard, i ? '定期檢查' : '早晚刷牙', -0.71 + i * 1.417, 1.201, 0.165, 0.793, 0.165)
  }
  for (let i = 0; i < 14; i++) {
    const x = -0.24 + i * 0.039
    B(tray, steel, x, 0.999, 0.156, 0.024, 0.008, 0.038)
  }
  const kettle = side(-2.083, -30.073)
  label(kettle, '一九八九年三月十四日', 0, 1.5, 0.08, 0.313, 1.148, true, true)
  const map = paint(600, 360, c => {
    c.fillStyle = '#d9c594'
    c.fillRect(0, 0, 600, 360)
    c.strokeStyle = '#5b5140'
    c.lineWidth = 5
    c.font = '28px serif'
    c.fillStyle = '#3c4848'
    for (let i = 0; i < 7; i++) {
      const x = 28 + (i % 4) * 138,
        y = i < 4 ? 36 : 193
      c.strokeRect(x, y, 117, 117)
      c.fillText(['龍津路', '肉檔', '天井', '工場', '屋企', '牙科', '207'][i], x + 11, y + 73)
    }
    c.strokeStyle = '#ac3223'
    c.lineWidth = 3
    c.beginPath()
    c.moveTo(61, 153)
    c.lineTo(526, 184)
    c.lineTo(392, 321)
    c.lineTo(257, 311)
    c.stroke()
    c.fillText('阿明', 492, 305)
  })
  B(shell, new T.MeshPhongMaterial({ map }), -1.531, 1.396, -33.873, 1.033, 0.647, 0.014).rotation.z = 0.049
  const rear = group(scene)
  for (let i = 0; i < 12; i++) {
    const x = -0.67 + Math.sin(i * 1.23) * 0.151,
      z = -16.067 + i * 0.32
    O(rear, 0x151717, x, 0.012, z, 0.051, 0.003, 0.091)
    for (let k = 0; k < 4; k++)
      O(rear, 0x161717, x - 0.031 + k * 0.019, 0.012, z + 0.102, 0.008, 0.002, 0.012)
  }
  B(rear, wood, -0.49, 1.04, -12.389, 0.811, 2.077, 0.062)
  for (let i = 0; i < 12; i++)
    B(
      rear,
      i % 2 ? 0x24392b : 0x263f33,
      -0.898 + i * 0.072,
      1.034,
      -12.448 + 0.024 * Math.cos(i),
      0.083,
      2.012,
      0.043,
    )
  label(side(-0.857, -12.546, rear), '夜診', 0, 1.423, 0.04, 0.271, 0.603, true, true)
  B(rear, placard('後房', '#492f1d', '#e6c99a'), -0.478, 1.566, -12.497, 0.342, 0.154, 0.023).rotation.y = pi
  batch(rear)
  batch(shell)
  return {
    scene,
    lights,
    torch,
    curtain,
    cuts,
    rear,
    handle,
    doc,
    patient,
    shadow,
    lightArm,
    head,
    lens,
    beam,
    beads,
    sleepers,
    cradle,
    woman,
    girl,
    loose,
    fan,
    phosphor,
    screenGlow,
    door,
    boy,
    nail,
    hand,
    actor,
  }
}
