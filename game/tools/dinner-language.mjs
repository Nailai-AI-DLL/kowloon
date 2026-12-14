import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
const b = await chromium.launch({ channel: 'chrome', headless: true })
try {
  for (const offline of [false, true]) {
    const url = offline ? pathToFileURL('releases/04A.1/Kowloon.html').href : 'http://127.0.0.1:5193/'
    const p = await b.newPage({ viewport: { width: 960, height: 540 }, locale: 'zh-TW' })
    const errors = []
    p.on('pageerror', e => errors.push(e.message))
    if (offline) await p.context().setOffline(true)
    const verify = async (query, lang) => {
      await p.goto(url + query)
      await p.waitForSelector('body[data-state=title] #go', { timeout: 45000 })
      assert.equal(await p.locator('#language').inputValue(), lang)
      console.log(offline ? 'offline' : 'built', query, lang, await p.innerText('#go'))
    }
    await verify('?start=dinner', 'en')
    await p.selectOption('#language', 'ko')
    await verify('?start=dinner&again', 'ko')
    await verify('?start=dinner&lang=ja', 'ja')
    await p.click('#go')
    await p.waitForSelector('#speech.show')
    assert.match(await p.innerText('#line'), /アーミン|阿明/)
    assert.deepEqual(errors, [])
    await p.close()
  }
} finally {
  await b.close()
}
