import { open, doc, DIR, over } from './ortak.mjs'
const { browser, context } = await open({ viewport: { width: 1280, height: 800 } })
const page = await context.newPage()
await page.addInitScript(() => {
  window.__ses = []
  const S = window.AudioBufferSourceNode?.prototype
  if (S) { const st = S.start; S.start = function (...a) { window.__ses.push(['ses', performance.now(), this.buffer && +this.buffer.duration.toFixed(3), a[0], this.context.currentTime, this.context.state]); return st.apply(this, a) } }
})
const wait = async () => { for (let k = 0; k < 50; k++) { await page.waitForTimeout(100); const t = await page.evaluate(() => document.querySelector('.doc-studio__main').innerText); if (!/Ölçülüyor/.test(t)) return } }
for (const m of ['correct', 'stamp', 'press', 'switch-on', 'match']) {
  await page.goto('about:blank')
  await page.goto(doc('temel-ses--belge') + '#studyo=' + m, { waitUntil: 'load' })
  await page.waitForTimeout(900); await wait(); await page.waitForTimeout(400)
  for (let rep = 0; rep < 2; rep++) {
    const r = await page.evaluate(async () => {
      window.__ses = []
      const stage = document.querySelector('.doc-studio__stage')
      const btn = [...document.querySelectorAll('.doc-studio__buttons button')].find((b) => /Oynat/.test(b.innerText) && !/Yavaş/.test(b.innerText))
      const t0 = performance.now(); btn.click()
      const seen = new Map(); let first = null
      return await new Promise((res) => {
        const f = () => {
          for (const a of stage.getAnimations({ subtree: true })) { if (!seen.has(a)) { seen.set(a, 1); if (first == null) first = [performance.now() - t0, a.animationName || a.transitionProperty || 'waapi'] } }
          const done = performance.now() - t0 > 2600
          if (done) res({ first, ses: window.__ses.map((s) => [Math.round(s[1] - t0), s[2], s[3], s[5]]) }); else requestAnimationFrame(f)
        }
        requestAnimationFrame(f)
      })
    })
    console.log(m, rep, JSON.stringify(r))
  }
}
await page.evaluate(() => { const h = [...document.querySelectorAll('h2')].find((x) => /Tahta/.test(x.innerText)); h.scrollIntoView({ block: 'start' }) })
await page.waitForTimeout(600)
await page.screenshot({ path: `${DIR}/ses-liste-1280.png` })
await browser.close()
