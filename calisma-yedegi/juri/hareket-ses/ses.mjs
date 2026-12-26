// Sesin başlama anı ile görüntünün vuruş anı: gerçek hız, stüdyodan bağımsız
import { open, ready, story, DIR, over } from './ortak.mjs'
const { browser, context } = await open()
await context.addInitScript(() => {
  window.__s = []
  const log = (k, node, when) => { const c = node.context; const now = performance.now(); const d = Math.max(0, (when || 0) - c.currentTime) * 1000; window.__s.push({ k, t: Math.round(now), planned: Math.round(now + d), lat: Math.round(((c.baseLatency || 0) + (c.outputLatency || 0)) * 1000), state: c.state, dur: node.buffer ? Math.round(node.buffer.duration * 1000) : null }) }
  for (const C of [window.AudioBufferSourceNode, window.OscillatorNode]) { if (!C) continue; const o = C.prototype.start; C.prototype.start = function (w, ...r) { try { log(C.name, this, w) } catch (e) {} return o.call(this, w ?? 0, ...r) } }
  const p = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__s.push({ k: 'media', t: Math.round(performance.now()), planned: Math.round(performance.now()), src: this.src.slice(-30) }); return p.call(this) }
  const v = Navigator.prototype.vibrate; window.__v = []; if (v) Navigator.prototype.vibrate = function (x) { window.__v.push([Math.round(performance.now()), JSON.stringify(x)]); return v.call(this, x) }
  window.__down = 0; addEventListener('pointerdown', () => { window.__down = performance.now() }, true)
  addEventListener('click', () => { window.__click = performance.now() }, true)
  // animasyon günlüğü: ilk görüldüğü an ve zaman bilgisi
  window.__a = []; const seen = new WeakSet()
  const f = () => { for (const a of document.getAnimations()) { if (seen.has(a)) continue; seen.add(a); const e = a.effect; if (!e?.getKeyframes) continue; const el = e.target; const c = (el?.className?.baseVal ?? el?.className ?? '').toString().split(' ')[0]; if (c.startsWith('sb-')) continue; const t = e.getComputedTiming(); const kf = e.getKeyframes(); window.__a.push({ c: c + (e.pseudoElement || ''), at: Math.round(a.startTime ?? a.timeline.currentTime), delay: Math.round(t.delay), dur: Math.round(+t.duration), tr: kf.map((k) => k.transform || k.scale || '').filter(Boolean).slice(0, 5), n: kf.length, off: kf.map((k) => +k.computedOffset.toFixed(2)) }) } requestAnimationFrame(f) }
  requestAnimationFrame(f)
})
const page = await context.newPage()
const G = 'theme:light;sound:on'
const which = process.argv.slice(2)
const show = async (name) => {
  const r = await page.evaluate(() => ({ s: window.__s, a: window.__a, v: window.__v, down: window.__down, click: window.__click }))
  const z = r.click || r.down
  console.log(`== ${name}: basış ${Math.round(r.down - z)} tık 0`)
  console.log('  ses  ', r.s.map((x) => `${x.k.replace('AudioBufferSourceNode', 'tampon')} +${x.planned - Math.round(z)} (çağrı +${x.t - Math.round(z)}, gecikme ${x.lat}, süre ${x.dur}, ${x.state})`).join(' ; ') || 'YOK')
  if (r.v.length) console.log('  titreşim', r.v.map((x) => `+${Math.round(x[0] - z)} ${x[1]}`).join(' ; '))
  console.log('  hareket', r.a.filter((x) => x.at + x.delay - z > -40).slice(0, 14).map((x) => `${x.c}+${Math.round(x.at + x.delay - z)}/${x.dur}`).join(' ; '))
  return r
}
for (const w of which) {
  if (over()) break
  const [id, re] = w.split('@@'); await ready(page, story(id, G)); await page.waitForTimeout(900)
  await page.evaluate(() => { window.__s = []; window.__a = []; window.__v = [] })
  const b = re ? page.locator(re).first() : page.locator('#storybook-root button').first()
  await b.click({ timeout: 2500 }).catch((e) => console.log('tık', String(e).slice(0, 80))); await page.waitForTimeout(2200); await show(id)
  await page.evaluate(() => { window.__s = []; window.__a = []; window.__v = [] })
  if (process.env.IKI) { await b.click({ timeout: 2500 }).catch(() => {}); await page.waitForTimeout(1800); await show(id + ' (ikinci)') }
}
await browser.close()
