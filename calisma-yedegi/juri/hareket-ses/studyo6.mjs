import { open, doc, DIR, over } from './ortak.mjs'
const { browser, context } = await open({ viewport: { width: 1280, height: 900 } })
await context.addInitScript(() => {
  window.__s = []; const o = AudioBufferSourceNode.prototype.start
  AudioBufferSourceNode.prototype.start = function (...a) { window.__s.push(Math.round(performance.now())); return o.apply(this, a) }
  addEventListener('click', () => { window.__c = performance.now(); window.__s = []; window.__a = [] }, true)
  window.__a = []; const seen = new WeakSet()
  const f = () => { for (const a of document.getAnimations()) { if (seen.has(a)) continue; seen.add(a); const el = a.effect?.target; const c = (el?.className?.baseVal ?? el?.className ?? '').toString().split(' ')[0]; window.__a.push([c + (a.effect?.pseudoElement || ''), Math.round(performance.now())]) } requestAnimationFrame(f) }
  requestAnimationFrame(f)
})
const page = await context.newPage()
for (const m of process.argv.slice(2)) {
  if (over()) break
  await page.goto('about:blank'); await page.goto(doc('temel-ses--belge') + '#studyo=' + m, { waitUntil: 'load' })
  const play = page.getByRole('button', { name: 'Oynat', exact: true }).first(); await play.waitFor({ timeout: 15000 }); await play.scrollIntoViewIfNeeded(); await page.waitForTimeout(3500)
  for (let i = 0; i < 3; i++) {
    await play.click(); await page.waitForTimeout(2300)
    const r = await page.evaluate(() => ({ c: window.__c, s: window.__s, a: window.__a }))
    console.log(m, i + 1, 'ses', r.s.map((x) => '+' + Math.round(x - r.c)).join(','), '| hareket', r.a.filter((x) => !/^(sb-|css-)/.test(x[0])).slice(0, 5).map((x) => x[0] + '+' + Math.round(x[1] - r.c)).join(' '))
  }
}
await browser.close()
