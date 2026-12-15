// Early reflection (seconds), short and long reverb sends, high frequency limit.
const rooms = {
  alley: [0.025, 0.14, 0.18, 4200],
  stall: [0.012, 0.32, 0.065, 6900],
  corridor: [0.041, 0.19, 0.25, 4600],
  flat: [0.014, 0.126, 0.038, 2500],
  court: [0.092, 0.071, 0.32, 5400],
  workshop: [0.031, 0.257, 0.093, 3720],
  supper: [0.009, 0.107, 0.022, 2100],
} as const
export function zone(x: number, z: number) {
  if (x >= 43.85) return 'supper'
  if (x > 24) return 'workshop'
  if (x > 7.81 && z < -33) return 'court'
  if (z < -33.65) return x > 1.25 ? 'flat' : 'corridor'
  return z < -12 && z > -19.9 && x > -1.16 ? 'stall' : 'alley'
}
// Two fixed stereo impulse responses. Change only the sends at thresholds,
// leaving the previous space's tail free to decay without an abrupt cut.
export function reflections(c: AudioContext, output: AudioNode) {
  const input = c.createGain()
  const send = (duration: number, pre: number) => {
    const gain = c.createGain(),
      verb = c.createConvolver()
    const impulse = c.createBuffer(2, Math.round(c.sampleRate * duration), c.sampleRate)
    for (let ch = 0; ch < 2; ch++) {
      const v = impulse.getChannelData(ch)
      for (let i = 0; i < v.length; i++) {
        const t = i / c.sampleRate - pre
        v[i] = t < 0 ? 0 : (Math.random() * 2 - 1) * Math.exp((-6.5 * t) / duration)
      }
    }
    verb.buffer = impulse
    gain.gain.value = 0
    input.connect(gain).connect(verb).connect(output)
    return gain
  }
  const short = send(0.38, 0.007),
    long = send(2.04, 0.051)
  const tone = c.createBiquadFilter()
  tone.type = 'lowpass'
  tone.Q.value = 0.38
  input.connect(tone)
  // Fixed taps avoid pitch bends while crossing a doorway.
  const taps = Object.values(rooms).map(([seconds]) => {
    const delay = c.createDelay(0.2),
      level = c.createGain()
    delay.delayTime.value = seconds
    level.gain.value = 0
    tone.connect(delay).connect(level).connect(output)
    return { seconds, level }
  })
  let current = ''
  return {
    input,
    update(x: number, z: number, override?: keyof typeof rooms) {
      const name = override ?? zone(x, z)
      if (current === name) return
      const [seconds, dry, wet, hz] = rooms[name]
      const now = c.currentTime
      for (const tap of taps) tap.level.gain.setTargetAtTime(seconds === tap.seconds ? 0.083 : 0, now, 0.115)
      for (const [param, value] of [
        [short.gain, dry],
        [long.gain, wet],
        [tone.frequency, hz],
      ] as const) {
        if (!current) param.value = value
        else param.setTargetAtTime(value, now, 0.18)
      }
      current = name
    },
  }
}
// Transmission through a closed grille drops rapidly to either side of the jamb.
export function doorClarity(dx: number, dz: number) {
  return 1 / (1 + dz * dz * 2.7 + dx * dx * 0.61)
}
