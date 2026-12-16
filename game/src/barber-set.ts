import * as T from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { Props, group, place, paint, placard, batch, pi, type Obj } from './props'
import { puppet, opacity } from './figure/actor'

export function barberSet(library: Map<string, T.Texture>, small: boolean) {
  const scene = new T.Scene(),
    shell = group(scene),
    h = new Props(library)
  const { box, ball, cyl, ring, rod, curve, lathe, tex, ao, random: r } = h
  scene.background = new T.Color(0x060906)
  scene.fog = new T.FogExp2(0x09110e, 0.066)
  scene.add(new T.HemisphereLight(0xd6ece6, 0x8a7260, 0.39))
  const lamp = (x: number, y: number, z: number, color: number, p: number, d = 5) =>
    place(scene, new T.PointLight(color, p, d), x, y, z)
  const glow = (color: number, k = 2) =>
    new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(k) })
  const brass = tex('rust', 0xba904d),
    steel = tex('metal', 0xadaca1, 1, 1, 68),
    wood = tex('wood', 0xcb9465, 2, 1),
    jade = tex('flake', 0x9abb9b, 2, 2),
    plaster = tex('stucco', 0xa5c2ab, 5, 3),
    old = tex('flake', 0xfbdba2, 3, 2),
    pipe = tex('rust', 0x61483b, 2, 4),
    ink = 0x191919,
    porcelain = 0xd5d8bf
  const chrome = new T.MeshPhongMaterial({ color: 0xaab2af, shininess: 84, specular: 0xffffff })
  const label = (
    p: Obj,
    text: string,
    x: number,
    y: number,
    z: number,
    w: number,
    d: number,
    vertical = false,
    red = false,
  ) => box(p, placard(text, red ? '#9d2417' : '#233934', '#ead9ac', vertical), x, y, z, w, d, 0.012)
  function tiles(check: boolean, u: number, v: number) {
    const map = paint(1024, 1024, c => {
      c.fillStyle = '#525249'
      c.fillRect(0, 0, 1024, 1024)
      const n = check ? 8 : 16,
        s = 1024 / n
      for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
          const x = i * s,
            y = j * s,
            l = (check && (i + j) % 2 ? 22 : 72) + r() * 14
          c.fillStyle = 'hsl(' + (check ? 41 : 95) + ' 9% ' + l + '%)'
          c.fillRect(x + 1, y + 1, s - 2, s - 2)
          c.strokeStyle = '#ffffff48'
          c.strokeRect(x + 2, y + 2, s - 5, s - 5)
          for (let k = 0; k < 13; k++) {
            c.fillStyle = '#32260928'
            c.fillRect(x + r() * s, y + r() * s, r() * 5, r() * 3)
          }
        }
      for (let i = 0; i < 135; i++) {
        const x = r() * 1024,
          y = r() * 1024,
          g = c.createRadialGradient(x, y, 0, x, y, 95)
        g.addColorStop(0, '#37281444')
        g.addColorStop(1, '#34251a00')
        c.fillStyle = g
        c.fillRect(x - 95, y - 95, 190, 190)
      }
    })
    map.wrapS = map.wrapT = T.RepeatWrapping
    map.repeat.set(u, v)
    return new T.MeshPhongMaterial({
      map,
      shininess: 42,
      specular: 0x383733,
      bumpMap: map,
      bumpScale: 0.0011,
    })
  }
  const wet = tiles(false, 3, 11),
    check = tiles(true, 2, 4),
    wall = tiles(false, 8, 1)
  const floor = (m: T.Material, z: number, d: number) => {
    h.mesh(shell, m, new T.PlaneGeometry(4, d), 0, 0, z).rotation.x = -pi / 2
  }
  floor(wet, -4.5, 15)
  floor(check, -16, 8)
  box(shell, plaster, 0, 2.77, -8.5, 4.2, 0.14, 23)
  box(shell, jade, 0, 1.35, 3, 4, 2.7, 0.15)
  for (const s of [-1, 1]) {
    const side = group(shell, s * 2, 0, -4.5)
    side.rotation.y = (-s * pi) / 2
    box(side, plaster, 0, 1.35, -0.076, 15, 2.7, 0.15)
    box(side, wall, 0, 0.78, 0, 15, 1.56, 0.045)
    box(side, jade, 0, 1.56, 0.025, 15, 0.05, 0.045)
    box(side, pipe, 0, 0.045, 0.024, 15, 0.09, 0.04)
    box(shell, old, s * 2.045, 1.36, -16, 0.1, 2.72, 8)
    box(shell, wood, s * 2, 0.5, -16, 0.06, 1, 8)
    for (let i = 0; i < 40; i++) box(shell, wood, s * 1.956, 0.51, -12.1 - i * 0.2, 0.045, 1, 0.015)
    for (let i = 0; i < 4; i++) {
      const x = s * (1.45 + i * 0.124),
        y = 2.45 + r() * 0.13
      rod(shell, i % 2 ? steel : pipe, [x, y, 3], [x, y, -12], 0.025 + i * 0.009)
      for (let j = 0; j < 9; j++)
        rod(shell, brass, [x, y, 2 - j * 1.6], [x, y, 2.08 - j * 1.6], 0.037 + i * 0.009)
      curve(
        shell,
        ink,
        [
          [x, y, 3],
          [x - 0.2, 2.23 + r() * 0.35, -1],
          [x, y, -4],
          [x + 0.1, 2.34, -7],
          [x, y, -9],
          [x, 2.25, -12],
        ],
        0.009,
        46,
      )
    }
  }
  const coldTube = glow(0xc2fff7, 4)
  let washLight!: T.PointLight
  for (const z of [0, -5, -9, -13.6, -17.9]) {
    const warm = z < -12
    box(shell, steel, 0, 2.61, z, 1.38, 0.09, 0.21)
    for (const a of [-0.055, 0.055])
      rod(
        shell,
        z === -9 ? coldTube : glow(warm ? 0xffdc95 : 0xc2fff7, 4),
        [-0.61, 2.55, z + a],
        [0.61, 2.55, z + a],
        0.024,
      )
    const light = lamp(0, 2.34, z, warm ? 0xffcc8e : 0xaffff6, warm ? 3.8 : 2.45)
    if (z === -9) washLight = light
  }
  for (const z of [1, -2, -4]) {
    for (const s of [-1, 1]) box(shell, jade, s * 1.4, 1.3, z, 1.35, 2.6, 0.21)
    box(shell, wood, 0, 2.39, z, 4, 0.62, 0.22)
  }
  label(shell, '公　廁', 0, 2.31, -3.88, 0.83, 0.26)
  label(shell, '晚上十二時後請保持安靜', 1.25, 1.53, -1.88, 0.94, 0.17)
  const sign = label(shell, '聽到有人叫你，唔好應。', -0.99, 1.41, -3.86, 0.27, 1.24, true, true)
  sign.rotation.z = -0.06
  for (let i = 0; i < 19; i++)
    rod(shell, steel, [-0.7 + i * 0.077, 0, 2.81], [-0.7 + i * 0.077, 2.3, 2.81], 0.016)
  // A tangle of hoses and supply lines, including the returns underneath the washstand.
  for (let i = 0; i < 6; i++) {
    const y = 0.132 + i * 0.064
    curve(
      shell,
      i % 2 ? pipe : steel,
      [
        [-1.9, y, -4.38],
        [-1.85, y, -6.29],
        [-1.78, y + 0.044, -8],
        [-1.84, y, -10.54],
        [-1.805, 1.75, -11.19],
      ],
      0.016,
    )
  }
  for (let i = 0; i < 3; i++) {
    if (i === 1) continue
    const z = -4.86 - i * 3.08
    box(shell, steel, -1.926, 2.214, z, 0.05, 0.57, 1.3)
    box(shell, glow(0x607e85, 0.57), -1.887, 2.214, z, 0.031, 0.504, 1.196)
    for (let j = 0; j < 9; j++) box(shell, ink, -1.862, 2.214, z + 0.132 * (j - 4), 0.026, 0.52, 0.013)
    for (let j = 0; j < 4; j++) box(shell, steel, -1.841, 2.014 + j * 0.13, z, 0.041, 0.013, 1.2)
  }
  const torch = place(scene, new T.SpotLight(0xfff1ce, 0, 9, 0.43, 0.88), 0, 0, 0)
  scene.add(torch.target)
  const shadow = new T.MeshBasicMaterial({ color: 0x020202, transparent: true, opacity })
  const actor = (i = 0) => puppet(scene, shadow, i)
  const self = actor(),
    visitor = actor(),
    barber = actor(),
    kid = actor(3),
    mother = actor(1),
    gran = actor(2)
  barber.root.scale.set(0.94, 1.02, 0.94)
  const mirrors: Reflector[] = []
  function lookingGlass(x: number, z: number, w: number, y: number, d: number, wc: boolean) {
    const frame = group(shell, x, y, z)
    if (wc) frame.rotation.y = pi / 2
    box(frame, wc ? steel : wood, 0, 0, -0.057, w + 0.14, d + 0.15, 0.08)
    for (const s of [-1, 1]) {
      box(frame, brass, s * (w / 2 + 0.014), 0, 0, 0.027, d + 0.05, 0.038)
      box(frame, brass, 0, s * (d / 2 + 0.014), 0, w, 0.027, 0.038)
    }
    const res = small ? 512 : 1024
    const glass = place(
      scene,
      new Reflector(new T.PlaneGeometry(w, d), {
        textureWidth: res,
        textureHeight: res,
        color: wc ? 0x929e99 : 0x989286,
        clipBias: 0.002,
        multisample: 0,
      }),
      x,
      y,
      z,
    )
    glass.rotation.y = frame.rotation.y
    const render = glass.onBeforeRender.bind(glass)
    glass.onBeforeRender = (...args) => {
      self.root.visible = showSelf
      try {
        render(...args)
      } finally {
        self.root.visible = false
      }
    }
    mirrors.push(glass)
    const map = paint(1024, 512, c => {
      for (let i = 0; i < 6500; i++) {
        const a = r() * 1024,
          b = r() * 512,
          edge = Math.min(a, b, 1024 - a, 512 - b)
        c.fillStyle = edge < r() * r() * 52 ? '#362b21b0' : '#d6d4b80b'
        c.fillRect(a, b, r() * 3, r() * (edge < 12 ? 10 : 4))
      }
      for (let i = 0; i < 21; i++) {
        c.fillStyle = '#b6c9b30b'
        c.fillRect(r() * 1024, 0, 1 + r() * 4, r() * 380)
      }
      if (wc)
        for (let i = 0; i < 9; i++) {
          c.beginPath()
          c.moveTo(831, 102)
          for (let j = 1; j < 14; j++)
            c.lineTo(831 + Math.cos(i * 2.4) * j * 18 + r() * 10, 102 + Math.sin(i * 2.4) * j * 16 + r() * 9)
          c.strokeStyle = '#d6ece4a8'
          c.stroke()
        }
    })
    h.mesh(
      frame,
      new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
      new T.PlaneGeometry(w, d),
      0,
      0,
      0.007,
    )
  }
  let showSelf = true
  lookingGlass(-1.908, -8, 3, 1.606, 1.18, true)
  lookingGlass(0, -19.88, 2.46, 1.51, 1.28, false)
  lamp(-0.72, 1.86, -8, 0xd1ffec, 2.66, 3.62)
  lamp(-0.14, 1.86, -14.26, 0xffdeb5, 2.85, 4.55)
  lamp(0.43, 1.98, -16.37, 0xffe1b4, 1.65, 3.28)
  const trough = group(shell, -2, 0, -8)
  trough.rotation.y = pi / 2
  box(trough, wall, 0, 0.59, 0.3, 3.52, 0.14, 0.58)
  box(trough, porcelain, 0, 0.72, 0.585, 3.54, 0.21, 0.067)
  label(trough, '水喉用完請關好', 0, 0.91, 0.056, 0.72, 0.11, false, true)
  for (const s of [-1, 1]) box(trough, porcelain, 1.737 * s, 0.71, 0.32, 0.08, 0.23, 0.54)
  for (const x of [-1.24, 0, 1.24]) {
    rod(trough, pipe, [x, 0.04, 0.3], [x, 0.6, 0.3], 0.056)
    cyl(trough, steel, x, 0.666, 0.3, 0.048, 0.015)
    curve(
      trough,
      chrome,
      [
        [x, 0.917, 0],
        [x, 0.92, 0.17],
        [x, 0.9, 0.245],
        [x, 0.853, 0.25],
      ],
      0.023,
    )
    cyl(trough, chrome, x, 0.955, 0.14, 0.023, 0.093)
    rod(trough, chrome, [x - 0.07, 1, 0.14], [x + 0.07, 1, 0.14], 0.012)
    box(trough, 0xd4ae81, x + 0.22, 0.843, 0.58, 0.103, 0.037, 0.059)
  }
  const drop = ball(scene, chrome, -1.75, 0.84, -8, 0.005, 0.014, 0.005)
  for (const z of [-5.2, -10.64]) {
    rod(shell, pipe, [-1.83, 0, z], [-1.83, 2.7, z], 0.058)
    for (const y of [0.18, 1, 2.3]) cyl(shell, steel, -1.83, y, z, 0.074, 0.096)
    lathe(shell, z < -8 ? 0x266375 : 0x9b3927, -1.48, 0.005, z, [
      [0, 0],
      [0.14, 0],
      [0.17, 0.33],
      [0.16, 0.33],
      [0.133, 0.02],
    ])
    cyl(shell, 0x253b36, -1.48, 0.236, z, 0.151, 0.007)
    ao(shell, -1.48, 0.004, z, 0.84, 0.78)
    rod(shell, steel, [-1.78, 1.65, z - 0.51], [-1.78, 1.65, z + 0.52], 0.014)
    for (let j = 0; j < 19; j++)
      box(
        shell,
        j < 11 ? 0x8d9480 : 0x977160,
        -1.77 + Math.sin(j) * 0.013,
        1.38,
        z - 0.36 + j * 0.038,
        0.04,
        0.59 + r() * 0.06,
        0.045,
      )
  }
  const doors = []
  for (let i = 0; i < 5; i++) {
    const z = -5.4 - i * 1.3
    box(shell, plaster, 1.32, 1.09, z + 0.65, 1.38, 2.18, 0.086)
    box(shell, steel, 0.62, 1.11, z + 0.65, 0.094, 2.22, 0.123)
    box(shell, steel, 0.62, 2.16, z, 0.096, 0.092, 1.3)
    lathe(shell, porcelain, 1.52, 0, z, [
      [0.2, 0],
      [0.13, 0.18],
      [0.25, 0.36],
      [0.25, 0.4],
      [0.207, 0.4],
      [0.084, 0.18],
    ])
    box(shell, porcelain, 1.84, 1.52, z, 0.23, 0.37, 0.5)
    rod(shell, steel, [1.83, 0.16, z], [1.83, 1.51, z], 0.038)
    const door = group(scene, 0.635, 0, z + 0.585)
    door.rotation.y = i === 0 || i === 4 ? -1.14 : 0
    const face = group(door, 0, 0, -0.58)
    face.rotation.y = -pi / 2
    box(face, jade, 0, 1.14, 0, 1.16, 1.88, 0.063)
    for (const s of [-1, 1]) box(face, 0x274536, s * 0.526, 1.14, 0.042, 0.083, 1.84, 0.034)
    for (let k = 0; k < 6; k++)
      box(face, 0x304637, 0, 1.76 + k * 0.045, 0.05, 0.65, 0.034, 0.04).rotation.x = 0.46
    label(face, String(i + 1), 0, 1.49, 0.048, 0.138, 0.16)
    box(face, brass, -0.421, 1.024, 0.056, 0.16, 0.09, 0.046)
    ball(face, steel, -0.39, 1.024, 0.11, 0.042)
    if (i === 1) label(face, '用後請沖廁', 0, 1.21, 0.05, 0.5, 0.146, false, true)
    batch(face)
    doors.push(door)
    ao(shell, 0.83, 0.003, z, 1.45, 1.4)
  }
  const feet = group(scene, 0.865, 0, -8)
  for (const s of [-1, 1]) {
    cyl(feet, shadow, 0, 0.22, s * 0.105, 0.058, 0.39, 0.036)
    ball(feet, shadow, -0.052, 0.055, s * 0.105, 0.13, 0.052, 0.055)
    ball(feet, 0x6f2e20, -0.052, 0.021, s * 0.105, 0.145, 0.02, 0.062)
  }
  const prints = [0, 1, 2].map(i => {
    const print = group(scene, -0.28 + i * 0.32, 0.006, -7.06 - i * 0.35)
    print.rotation.y = -0.74
    const m = new T.MeshPhongMaterial({ color: 0x18241f, transparent: true, opacity: 0.64, shininess: 88 })
    for (let j = 0; j < 10; j++)
      ball(print, m, 0, 0, j * 0.022, 0.04 + Math.cos(j * 0.52) * 0.013, 0.001, 0.009)
    return print
  })
  for (const z of [-6.2, -9.97]) {
    cyl(shell, steel, -0.88, 0.003, z, 0.121, 0.005)
    for (let i = -4; i <= 4; i++)
      box(shell, ink, -0.88 + i * 0.019, 0.007, z, 0.009, 0.004, 0.203 - Math.abs(i) * 0.014)
  }
  // A second frontage built into the back of the communal washroom.
  box(shell, wood, 0.68, 1.34, -12, 2.64, 2.68, 0.15)
  box(shell, wood, -1.88, 1.34, -12, 0.24, 2.68, 0.15)
  box(shell, wood, 0, 2.39, -12, 4, 0.6, 0.18)
  const fascia = label(shell, '永 安 理 髮', -0.53, 2.363, -11.88, 2.53, 0.435, false, true)
  Object.assign(fascia.material, {
    emissive: new T.Color(0xffd18e),
    emissiveMap: (fascia.material as T.MeshPhongMaterial).map,
    emissiveIntensity: 0.76,
  })
  label(shell, '上海手藝', -0.384, 1.44, -11.89, 0.28, 1.04, true)
  label(shell, '男女理髮', 0.168, 1.44, -11.89, 0.28, 1.04, true, true)
  // The lit, translucent rear partition also separates the dark profile from the alley.
  const paper = new T.MeshPhongMaterial({ color: 0xdfb886, emissive: 0x392413 })
  box(shell, paper, -0.243, 1.6, -12.105, 0.74, 1.5, 0.025)
  for (let i = 0; i < 5; i++) box(shell, wood, -0.59 + i * 0.175, 1.6, -12.124, 0.018, 1.5, 0.022)
  const gate = group(scene, -1.205, 0, -11.93)
  for (let i = 0; i < 13; i++) {
    const x = -0.556 + i * 0.093
    rod(gate, steel, [x, 0, 0], [x, 2.1, 0], 0.012)
    if (i < 12) for (const y of [0.33, 1.31]) rod(gate, steel, [x, y, 0], [x + 0.093, y + 0.37, 0], 0.009)
  }
  batch(gate)
  const spiral = paint(256, 512, c => {
    c.fillStyle = '#f4ebcf'
    c.fillRect(0, 0, 256, 512)
    for (let i = 0; i < 14; i++) {
      c.fillStyle = i % 2 ? '#164096' : '#ae211b'
      c.beginPath()
      c.moveTo(0, i * 64 - 256)
      c.lineTo(256, i * 64)
      c.lineTo(256, i * 64 + 32)
      c.lineTo(0, i * 64 - 224)
      c.fill()
    }
  })
  const pole = cyl(scene, new T.MeshBasicMaterial({ map: spiral }), -1.735, 1.54, -11.72, 0.102, 0.84)
  for (const y of [1.1, 1.98]) {
    cyl(shell, steel, -1.735, y, -11.72, 0.127, 0.084)
    ball(shell, glow(0xffebca), -1.735, y, -11.72, 0.108)
  }
  lamp(-1.35, 1.89, -11.44, 0xffb86c, 2.65, 3.5)
  box(shell, wood, 0, 1.33, -20.06, 4, 2.7, 0.12)
  const curtain = group(scene, 0.716, 0, -12.18)
  for (let i = -15; i < 38; i++)
    box(
      curtain,
      i % 2 ? 0xa2492f : 0xba5937,
      -0.631 + i * 0.034,
      1.24,
      -0.042 * Math.sin(i * 0.57),
      0.042,
      2.32,
      0.049,
    )
  batch(curtain)
  const door = group(shell, 0.72, 0, -12.13)
  door.rotation.y = pi
  box(door, wood, 0, 1.12, 0, 1.14, 2.24, 0.08)
  for (const s of [-1, 1]) box(door, brass, s * 0.576, 1.12, 0.05, 0.045, 2.27, 0.087)
  for (const y of [0.28, 1.69]) box(door, wood, 0, y, 0.057, 1.12, 0.149, 0.067)
  ball(door, brass, -0.416, 0.9, 0.14, 0.065)
  const nail = group(scene, 0.72, 1.69, -12.267)
  for (const x of [0, -0.314]) {
    const a = x === 0 ? nail : group(shell, 0.72 + x, 1.69, -12.267)
    rod(a, chrome, [0, 0, 0.127], [0, 0, -0.045], 0.011)
    ball(a, brass, 0, 0, -0.046, 0.03, 0.03, 0.008)
  }
  lamp(0.45, 2.03, -13.39, 0xffa560, 1.67, 3)
  for (const s of [-1, 1]) {
    const a = group(shell, s * 1.968, 0, -16)
    a.rotation.y = (-s * pi) / 2
    for (let i = 0; i < 4; i++) {
      const x = i * 1.71 - 2.62
      box(a, wood, x, 1.66, 0.02, 1.33, 1.14, 0.075)
      if (i === 2) {
        box(a, glow(0x829885, 0.53), x, 1.66, 0.068, 1.24, 1.03, 0.02)
        for (let j = -4; j <= 4; j++) box(a, steel, x + j * 0.142, 1.66, 0.092, 0.023, 1.04, 0.035)
        for (const y of [1.4, 1.97]) box(a, steel, x, y, 0.11, 1.22, 0.033, 0.047)
      } else {
        box(a, old, x, 1.66, 0.07, 1.22, 1.026, 0.02)
        if (i === 1) {
          label(a, '一九八九年三月', x, 2.015, 0.09, 1.113, 0.209, false, true)
          label(a, '１４', x, 1.64, 0.091, 0.65, 0.51, false, true)
          label(a, '星期二　農曆二月初七', x, 1.246, 0.09, 1.04, 0.14)
        } else {
          label(a, i ? '上海理髮價目' : '永安髮式', x, 2.023, 0.09, 1.03, 0.19, false, true)
          const list = i
            ? ['男裝剪髮　拾元', '小童剪髮　伍元', '洗頭吹髮　捌元', '修面　　　參元']
            : ['男仕西裝　平頭', '女仕電髮　恤髮', '染髮護理　焗油', '星期三照常營業']
          list.forEach((str, j) => label(a, str, x, 1.811 - j * 0.184, 0.09, 0.93, 0.159))
        }
      }
    }
    for (let i = 0; i < 3; i++) {
      const x = (s > 0 ? -1 : 1) * (1.12 + i * 0.686)
      box(a, wood, x, 0.28, 0.32, 0.63, 0.44, 0.54)
      box(a, 0x533227, x, 0.71, 0.102, 0.612, 0.42, 0.13)
      ao(a, x, 0.006, 0.39, 1.17, 1.24)
      if (i === 1)
        for (let j = 0; j < 5; j++)
          box(a, old, x, 0.52 + j * 0.017, 0.35, 0.43, 0.016, 0.32).rotation.y = r() * 0.25
    }
  }
  box(shell, wood, 0, 0.39, -19.661, 3.96, 0.78, 0.65)
  box(shell, steel, 0, 0.79, -19.65, 4, 0.055, 0.74)
  for (let i = 0; i < 6; i++) {
    const x = -1.634 + i * 0.652
    box(shell, wood, x, 0.46, -19.32, 0.614, 0.56, 0.053)
    rod(shell, brass, [x - 0.095, 0.604, -19.25], [x + 0.095, 0.604, -19.25], 0.015)
  }
  for (let i = 0; i < 29; i++) {
    const x = -1.24 + i * 0.108,
      z = -19.58 - r() * 0.153,
      y = 0.063 + r() * 0.134
    if (Math.abs(x) < 0.42) continue
    const m = [0x386d5d, 0x793717, 0xd7c698, 0x314948][i % 4]
    lathe(shell, m, x, 0.823, z, [
      [0.039, 0],
      [0.044, 0.012],
      [0.042, y],
      [0.021, y + 0.023],
      [0.019, y + 0.049],
    ])
    cyl(shell, porcelain, x, 0.83 + y + 0.05, z, 0.022, 0.034)
    cyl(shell, i % 2 ? 0xb99966 : 0xcfc199, x, 0.818 + y * 0.52, z, 0.044, 0.048)
    ao(shell, x, 0.821, z, 0.188, 0.186)
  }
  for (let i = 0; i < 24; i++) box(shell, ink, -0.18 + i * 0.008, 0.835, -19.46, 0.004, 0.006, 0.048)
  box(shell, ink, -0.088, 0.836, -19.437, 0.201, 0.011, 0.014)
  for (const s of [-1, 1]) {
    for (let j = 0; j < 6; j++) ball(shell, glow(0xffe2a6, 3.5), s * 1.321, 1 + j * 0.2, -19.747, 0.054)
    lamp(s * 1.25, 1.65, -19.37, 0xffc285, 1.45, 3.52)
  }
  box(shell, wood, 1.635, 1.094, -19.6, 0.544, 0.446, 0.29)
  box(shell, 0x34281f, 1.635, 1.07, -19.445, 0.49, 0.27, 0.026)
  for (let i = 0; i < 15; i++) box(shell, brass, 1.443 + i * 0.027, 1.09, -19.42, 0.012, 0.2, 0.012)
  box(shell, glow(0xff931f), 1.61, 1.247, -19.44, 0.35, 0.033, 0.02)
  for (let i = 0; i < 2; i++) ball(shell, ink, 1.45 + i * 0.345, 0.932, -19.403, 0.04)
  rod(shell, chrome, [1.77, 1.28, -19.59], [1.462, 2.118, -19.59], 0.006)
  const fan = group(scene, -1.621, 1.83, -19.51)
  for (let i = 0; i < 3; i++) {
    const a = group(fan)
    a.rotation.z = (i * 2 * pi) / 3
    ball(a, 0x36594a, 0, 0.13, 0, 0.082, 0.139, 0.021)
  }
  for (let i = 1; i < 9; i++) ring(shell, steel, -1.621, 1.83, -19.44, i * 0.035, 0.004).rotation.x = 0
  for (let i = 0; i < 14; i++) {
    const a = (i * pi) / 7
    rod(
      shell,
      steel,
      [-1.621, 1.83, -19.424],
      [-1.621 + 0.28 * Math.cos(a), 1.83 + 0.28 * Math.sin(a), -19.44],
      0.004,
    )
  }
  // Fabric on the headrest gives the sitting figure a legible outline.
  for (const s of [-1, 1]) {
    const scuff = group(shell, s * 1.885, 0.006, -16)
    for (let i = 0; i < 14; i++) ao(scuff, 0, 0.0001 * i, 3.8 - i * 0.582, 0.81, 1.86)
  }
  const chair = group(scene, 0, 0, -17.73)
  ao(shell, 0, 0.008, -17.73, 2.45, 2.17)
  lathe(shell, chrome, 0, 0, -17.73, [
    [0.392, 0.011],
    [0.39, 0.05],
    [0.307, 0.093],
    [0.199, 0.107],
    [0.14, 0.176],
    [0.105, 0.192],
    [0.092, 0.475],
  ])
  const hide = new T.MeshPhongMaterial({ color: 0x923927, shininess: 21, specular: 0x57453a })
  function pad(x: number, y: number, z: number, w: number, d: number, b: number) {
    box(chair, hide, x, y, z, w, d, b)
    for (const s of [-1, 1]) {
      rod(chair, hide, [x - w / 2, y, z + (s * b) / 2], [x + w / 2, y, z + (s * b) / 2], 0.041)
      rod(chair, hide, [x + (s * w) / 2, y, z - b / 2], [x + (s * w) / 2, y, z + b / 2], 0.041)
    }
  }
  pad(0, 0.491, 0, 0.552, 0.121, 0.511)
  box(chair, hide, 0, 0.823, 0.282, 0.584, 0.592, 0.134)
  for (let i = 0; i < 9; i++) ball(chair, hide, -0.244 + 0.061 * i, 0.83, 0.215, 0.049, 0.29, 0.033)
  pad(0, 1.222, 0.29, 0.286, 0.184, 0.124)
  box(chair, 0xcbbea2, 0, 1.227, 0.215, 0.26, 0.21, 0.047)
  box(chair, 0xcabb9e, 0, 1.302, 0.285, 0.26, 0.052, 0.21)
  for (const s of [-1, 1]) {
    rod(chair, chrome, [s * 0.097, 0.933, 0.327], [s * 0.097, 1.223, 0.327], 0.013)
    curve(
      chair,
      chrome,
      [
        [s * 0.29, 0.453, -0.236],
        [s * 0.346, 0.694, -0.227],
        [s * 0.346, 0.708, 0.221],
        [s * 0.27, 0.49, 0.24],
      ],
      0.024,
    )
    pad(s * 0.344, 0.748, 0, 0.079, 0.065, 0.46)
    curve(
      chair,
      steel,
      [
        [s * 0.218, 0.452, -0.169],
        [s * 0.218, 0.15, -0.51],
        [s * 0.218, 0.121, -0.726],
      ],
      0.022,
    )
  }
  for (let i = 0; i < 11; i++)
    rod(chair, chrome, [-0.246, 0.136, -0.526 - i * 0.019], [0.246, 0.136, -0.526 - i * 0.019], 0.009)
  batch(chair)
  const booster = group(scene)
  box(booster, wood, 0, 0, 0, 0.61, 0.086, 0.321)
  box(booster, hide, 0, 0.065, 0, 0.55, 0.067, 0.292)
  const cape = lathe(scene, 0xada693, 0, 0.474, -17.83, [
    [0.44, 0],
    [0.421, 0.291],
    [0.295, 0.524],
    [0.122, 0.636],
  ])
  cape.scale.z = 1.38
  const book = group(scene, 0, 1.009, -18.151)
  book.rotation.x = 0.61
  box(book, wood, 0, 0, 0, 0.56, 0.038, 0.347)
  for (const s of [-1, 1]) {
    box(book, porcelain, s * 0.135, 0.024, 0, 0.25, 0.012, 0.311)
    box(book, ink, s * 0.135, 0.034, 0, 0.205, 0.006, 0.206)
  }
  cape.material.side = T.DoubleSide
  const hair = Array.from({ length: 51 }, () => {
    const a = box(scene, ink, 0, 0, 0, 0.002, 0.003, 0.014 + 0.032 * r())
    a.rotation.set(r(), r() * pi, r())
    return a
  })
  for (let i = 0; i < 208; i++) {
    const a = r() * pi * 2,
      d = 0.43 + r() * 0.692
    box(
      shell,
      ink,
      d * Math.cos(a),
      0.006,
      -17.73 + d * Math.sin(a),
      0.002,
      0.003,
      0.02 + r() * 0.06,
    ).rotation.y = r() * pi
  }
  const shears = group(scene)
  for (const s of [-1, 1]) {
    const blade = group(shears)
    blade.rotation.y = s * 0.184
    ring(blade, chrome, 0, 0, 0.062, 0.014, 0.003)
    box(blade, chrome, 0, 0, -0.015, 0.007, 0.004, 0.135)
  }
  batch(shell)
  return {
    scene,
    gate,
    mirrors,
    torch,
    drop,
    visitor,
    self,
    barber,
    kid,
    mother,
    gran,
    doors,
    feet,
    prints,
    pole,
    fan,
    curtain,
    nail,
    chair,
    booster,
    cape,
    hair,
    book,
    shears,
    washLight,
    coldTube,
    reflect(on: boolean) {
      showSelf = on
    },
  }
}
