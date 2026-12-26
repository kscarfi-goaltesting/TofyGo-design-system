import { open, doc, DIR, over } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const { browser, context } = await open({ viewport: { width: 1280, height: 800 } })
const { page, speed } = await slowPage(context)
await page.addInitScript(() => {
  window.__ses = []
  const S = window.AudioBufferSourceNode?.prototype
  if (S) { const st = S.start; S.start = function (...a) { window.__ses.push(['buffer', Math.round(performance.now()), a[0], this.buffer && +this.buffer.duration.toFixed(3), this.context.currentTime]); return st.apply(this, a) } }
  const pl = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__ses.push(['media', Math.round(performance.now()), this.currentSrc.split('/').pop()]); return pl.apply(this) }
  navigator.vibrate = (p) => { window.__ses.push(['vibrate', Math.round(performance.now()), JSON.stringify(p)]); return true }
})
const wait = async () => { for (let k = 0; k < 50; k++) { await page.waitForTimeout(100); const t = await page.evaluate(() => document.querySelector('.doc-studio__main').innerText); if (!/Ölçülüyor/.test(t)) return } }
await page.goto(doc('temel-ses--belge') + '#studyo=stamp', { waitUntil: 'load' })
await page.waitForTimeout(1200); await wait()
await page.evaluate(() => { const r = document.querySelector('.doc-studio__stage').getBoundingClientRect(); window.scrollBy(0, r.top - 60) })
await page.waitForTimeout(400)
const box = await page.evaluate(() => { const r = document.querySelector('.doc-studio__main').getBoundingClientRect(); return { x: r.x - 8, y: 0, width: r.width + 16, height: 760 } })
const play = page.getByRole('button', { name: 'Oynat', exact: true })
const r = await film(page, speed, { k: 8, name: 'studyo-oynat', cols: 4, w: 312, clip: box, at: [0, 120, 240, 320, 400, 520, 700, 1000], action: () => play.click(), extra: () => { const b = [...document.querySelectorAll('.doc-studio__buttons button')].map((x) => x.innerText + (x.disabled || x.getAttribute('aria-disabled') ? '*' : '')).join('|'); return b } })
console.log(JSON.stringify(r))
console.log('ses', JSON.stringify(await page.evaluate(() => window.__ses)))
await page.waitForTimeout(800)
await page.evaluate(() => { window.__ses = [] })
await page.getByRole('button', { name: 'Yavaş oynat' }).click()
await page.waitForTimeout(700)
await page.screenshot({ path: `${DIR}/studyo-yavas.png`, clip: box })
console.log('yavasta ses', JSON.stringify(await page.evaluate(() => window.__ses)), await page.evaluate(() => [...document.querySelectorAll('.doc-studio__buttons button')].map((x) => x.innerText).join('|')))
await browser.close()
