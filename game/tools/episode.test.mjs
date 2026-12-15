import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { Episode, clips } from '../src/episode.ts'
import { messages, languages, resolveLocale } from '../src/i18n.ts'
import { interactions } from '../src/walk.ts'
import { wing } from '../src/plan.ts'

const make = () => {
  const pose = {},
    calls = [],
    effects = []
  const ep = new Episode(pose, {
    say: id => calls.push(id),
    quiet: () => calls.push('quiet'),
    effect: id => effects.push(id),
  })
  const tick = (t, d = 14, x = 1, ch = 1, dt = 1 / 60) => ep.tick(t, dt, x, -d, ch)
  return { ep, pose, calls, effects, tick }
}
test('Five language columns cover HTML, prompts and every audio cue', () => {
  assert.deepEqual(
    languages.map(([tag]) => tag),
    ['zh-Hant', 'en', 'zh-Hans', 'ja', 'ko'],
  )
  const html = readFileSync('index.html', 'utf8')
  for (const [, key] of html.matchAll(/data-(?:text|label)="([^"]+)"/g)) assert.ok(messages[key], key)
  for (const [key, row] of Object.entries(messages)) {
    assert.equal(row.length, 5, key)
    assert.ok(
      row.every(str => str.trim().length > 0),
      key,
    )
  }
  const { ep } = make()
  for (const { id } of interactions) assert.ok(messages[ep.prompt(id, 0)], id)
  for (const [id, clip] of Object.entries(clips)) {
    assert.ok(messages[clip.speaker] && messages[id], id)
  }
  assert.deepEqual(
    readdirSync('public/sound')
      .filter(name => name.endsWith('.mp3'))
      .sort(),
    Object.values(clips)
      .filter(c => c.url !== 'tvMeal')
      .map(c => c.url + '.mp3')
      .sort(),
  )
})
test('Explicit links, saved selection, language fallbacks and Chinese scripts', () => {
  for (const tag of ['zh-TW', 'zh_hk', 'zh-MO', 'yue', 'zh-Hant-CN'])
    assert.equal(resolveLocale(tag, null, []), 'zh-Hant')
  for (const tag of ['zh-Hans-HK', 'zh-SG', 'zh-CN']) assert.equal(resolveLocale(tag, null, []), 'zh-Hans')
  assert.equal(resolveLocale('ja', 'ko', ['zh-HK']), 'ja')
  assert.equal(resolveLocale('pt', 'ko-KR', ['ja']), 'ko')
  assert.equal(resolveLocale(null, null, ['zh-HK', 'ja-JP']), 'en')
  assert.equal(resolveLocale('not-a-tag', 'x', []), 'en')
})
test('Local voices and subtitles follow channel changes and the approach', () => {
  const { ep, calls, tick } = make()
  tick(0, 0.3)
  assert.equal(ep.caption, undefined)
  tick(2, 3, 0, 2)
  tick(5, 4, 0, 2)
  tick(6.51, 6, 0, 2)
  assert.equal(ep.caption, 'rain')
  ep.retune(6.7)
  tick(7.33, 6, 0, 0)
  assert.equal(ep.caption, undefined)
  tick(7.88, 6, 0, 1)
  tick(8.39, 9.44)
  tick(10, 13)
  tick(15.5, 14)
  tick(15.8, 14)
  assert.deepEqual(calls, ['clock', 'rain', 'quiet', 'intro', 'quiet', 'announcement', 'request'])
  tick(20)
  assert.equal(ep.caption, undefined)
  ep.act('radio', 21)
  assert.equal(ep.caption, 'announcement')
})
test('Faucet, voice, animation, lights and new game reset stay synchronized', () => {
  const { pose, calls, effects, ep, tick } = make()
  tick(1)
  ep.act('tap', 2)
  assert.equal(ep.prompt('tap', 0), 'checkTap')
  tick(2.6)
  assert.equal(pose.flow, 0)
  assert.equal(ep.caption, undefined)
  assert.equal(ep.act('tap', 2.64), 'dry')
  tick(3.34)
  assert.equal(ep.caption, 'thanks')
  assert.equal(pose.glimpse, 1)
  tick(6.25)
  assert.equal(pose.glimpse, 0)
  assert.equal(ep.caption, undefined)
  tick(6.99)
  assert.equal(ep.caption, 'lights')
  ep.act('cord', 7)
  tick(7.31)
  assert.equal(pose.power, 0)
  tick(9.61, 17.97)
  assert.equal(pose.power, 0)
  tick(9.85, 20.4)
  tick(10.12, 20.4)
  assert.equal(pose.power, 1)
  ep.act('cord', 14)
  tick(19, 21)
  assert.equal(pose.power, 0)
  assert.deepEqual(effects, ['stop', 'dry', 'switch', 'reignite', 'switch'])
  assert.deepEqual(calls, ['announcement', 'quiet', 'thanks', 'lights'])
  new Episode(pose, {})
  assert.deepEqual(pose, { flow: 1, needle: 0, power: 1, pull: 0, open: 0, glimpse: 0 })
})
test('Taking the side alley does not start the request. Either exit can trigger the relight.', () => {
  for (const [d, x] of [
    [10, 0],
    [18, -2],
  ]) {
    const { ep, tick, calls } = make()
    tick(1, 14, -2)
    tick(12, 14, -2)
    assert.deepEqual(calls, ['announcement'])
    ep.act('cord', 13)
    tick(14, d, x)
    assert.equal(ep.powered, false)
    tick(15.2, d, x)
    assert.equal(ep.powered, true)
  }
})
test('A dark room needs no second request. A lifted curtain never shows the outline.', () => {
  const { ep, pose, tick, calls } = make()
  ep.act('cord', 1)
  ep.act('tap', 2)
  ep.act('curtain', 2.3)
  tick(3.4)
  assert.equal(pose.glimpse, 0)
  tick(7.45)
  assert.deepEqual(calls, ['thanks'])
})
test('The curtain cannot close on a player and the scale settles after a press', () => {
  const { ep, pose, tick } = make()
  ep.act('curtain', 1)
  ep.act('scale', 1)
  tick(1.04, 17, 2, 1, 0.04)
  assert.equal(ep.passageOpen, false)
  tick(1.19, 17, 2, 1, 0.15)
  assert.ok(pose.needle > 0.8)
  assert.ok(ep.passageOpen)
  assert.equal(ep.prompt('curtain', wing.curtain[2]), undefined)
  assert.equal(ep.prompt('curtain', -19.28), 'shut')
  ep.act('curtain', 1.95)
  tick(3, 17, 2, 1, 0.23)
  assert.ok(Math.abs(pose.needle) < 0.001)
  assert.equal(ep.passageOpen, false)
})

test('The witness bulletin is withheld until the supper ending, including after a full loop', () => {
  for (const replay of [false, true]) {
    const heard = []
    const ep = new Episode({}, { say: k => heard.push(k), quiet() {}, effect() {} }, replay)
    for (let f = 0; f < 60 * 54; f++) ep.tick(f / 60, 1 / 60, 0, -5, 1)
    assert.deepEqual(
      heard.slice(0, 4),
      replay ? ['missing', 'two', 'update', 'window'] : ['intro', 'dateAir', 'missing', 'two'],
    )
    assert.equal(heard.includes('window'), replay)
    assert.equal(heard.includes('update'), replay)
  }
})
test('Shop TV interrupts news for weather, variety, silence and back to news', () => {
  const { ep, tick, calls } = make()
  for (let ch of [1, 2, 3, 0, 1]) {
    const time = calls.length + 1
    ep.retune(time)
    tick(time + 0.4, 5, 0, ch)
    assert.equal(ep.caption, [undefined, 'intro', 'clock', 'congrats'][ch])
  }
})
test('Only one self-claim message per return to the alley', () => {
  const calls = []
  const ep = new Episode({}, { say: k => calls.push(k), quiet() {}, effect() {} }, true)
  for (let i = 0; i < 12; i++) ep.act('radio', i * 10)
  assert.equal(calls.filter(k => k === 'claim').length, 1)
  for (const id of ['keys', 'clutter', 'store', 'mic']) assert.ok(calls.includes(id))
})
