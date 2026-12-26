// Ağır çekim: zamanlayıcı, saat, rAF ve animasyon saati birlikte k kat yavaşlar.
import { DIR } from './ortak.mjs'
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
export const slowScript = () => {
  const st = window.setTimeout.bind(window), si = window.setInterval.bind(window), raf = window.requestAnimationFrame.bind(window)
  const pn = performance.now.bind(performance), dn = Date.now.bind(Date)
  let base = pn(), vbase = base, f = 1
  const d0 = dn() - pn()
  const vnow = () => vbase + (pn() - base) / f
  window.__setSlow = (k) => { const v = vnow(); base = pn(); vbase = v; f = k }
  window.__vnow = vnow
  window.setTimeout = (fn, ms, ...a) => st(fn, (ms || 0) * f, ...a)
  window.setInterval = (fn, ms, ...a) => si(fn, (ms || 0) * f, ...a)
  window.requestAnimationFrame = (cb) => raf(() => cb(vnow()))
  performance.now = vnow
  Date.now = () => Math.round(d0 + vnow())
}
export async function slowPage(context) {
  const page = await context.newPage()
  await page.addInitScript(slowScript)
  const cdp = await context.newCDPSession(page)
  await cdp.send('Animation.enable')
  const speed = async (k) => { await page.evaluate((k) => window.__setSlow(k), k); await cdp.send('Animation.setPlaybackRate', { playbackRate: 1 / k }) }
  return { page, cdp, speed }
}
// action(): başlatan hareket; at: sanal ms listesi (en erken bu anda çekilir)
export async function film(page, speed, { k = 10, action, at, clip, name, cols = 6, w = 200, labels = true, extra, hold }) {
  const tmp = `${DIR}/_k-${name}`
  fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true })
  await speed(k)
  const t0 = await page.evaluate(() => window.__vnow())
  const p = action ? action() : null
  if (p && !hold) await p
  const shots = []
  for (let i = 0; i < at.length; i++) {
    for (;;) { const t = (await page.evaluate(() => window.__vnow())) - t0; if (t >= at[i]) break; await page.waitForTimeout(Math.min(60, Math.max(2, (at[i] - t) * k * 0.8))) }
    const a = (await page.evaluate(() => window.__vnow())) - t0
    const f = `${tmp}/${String(i).padStart(3, '0')}.png`
    await page.screenshot({ path: f, clip })
    const b = (await page.evaluate(() => window.__vnow())) - t0
    const x = extra ? await page.evaluate(extra) : null
    shots.push({ f, t: Math.round((a + b) / 2), x })
  }
  await speed(1)
  fs.writeFileSync(`${tmp}/list.json`, JSON.stringify({ shots, cols, w, labels }))
  execFileSync('python3', [`${DIR}/serit.py`, tmp, `${DIR}/${name}.png`])
  fs.rmSync(tmp, { recursive: true, force: true })
  return shots.map((s) => ({ t: s.t, x: s.x }))
}
