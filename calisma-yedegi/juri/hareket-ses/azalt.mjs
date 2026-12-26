// Hareket azaltılmış: hikâye doğarken ve ana buton/şık basılınca yer değiştiren animasyon var mı?
import { open, story, over } from './ortak.mjs'
import fs from 'node:fs'
const kit = process.argv[2]; const from = +process.argv[3], n = +process.argv[4]
const idx = JSON.parse(fs.readFileSync(`/tmp/claude-0/s/845220281294/scratchpad/site-juri/${kit}/index.json`)).entries
const ids = Object.values(idx).filter((e) => e.type === 'story' && !/--overview$|--pill$/.test(e.id)).map((e) => e.id).slice(from, from + n)
const { browser, context } = await open()
await context.addInitScript(() => {
  window.__bad = new Map()
  const moves = (kf) => { const p = ['transform', 'translate', 'scale', 'rotate', 'left', 'top', 'offsetDistance', 'height', 'width', 'blockSize', 'inlineSize', 'gridTemplateRows']; for (const x of p) { const v = new Set(kf.map((k) => k[x]).filter((v) => v !== undefined)); if (v.size > 1) return x + ' ' + [...v].slice(0, 3).join(' > ') } return null }
  const seen = new WeakSet()
  const f = () => {
    for (const a of document.getAnimations()) { if (seen.has(a)) continue; seen.add(a); const e = a.effect; if (!e || !e.getKeyframes) continue; const t = e.getComputedTiming(); if (!(t.endTime > 0.02) && t.duration !== Infinity) { if (t.duration <= 1) continue } if (t.duration <= 1) continue; const m = moves(e.getKeyframes()); if (m) { const el = e.target; if ((el?.className?.baseVal ?? el?.className ?? '').toString().startsWith('sb-')) continue; const k = (el?.className?.baseVal ?? el?.className ?? el?.tagName ?? '?').toString().split(' ')[0] + (e.pseudoElement || '') + ' ' + m; window.__bad.set(k, Math.round(t.duration) + 'ms x' + t.iterations) } }
    requestAnimationFrame(f)
  }
  requestAnimationFrame(f)
})
const page = await context.newPage(); let ok = 0
for (const id of ids) {
  if (over()) { console.log('SURE, kaldığı yer', from + ids.indexOf(id)); break }
  try {
    await page.goto(story(id, 'motion:reduce', kit), { waitUntil: 'load' }); await page.waitForTimeout(260)
    const b = page.locator('#storybook-root button:visible:not([disabled]):not([aria-disabled=true]), #storybook-root [role=radio]:visible, #storybook-root input[type=checkbox]:visible').first()
    if (await b.count()) { await b.click({ timeout: 700 }).catch(() => {}); await page.waitForTimeout(320) }
    const bad = await page.evaluate(() => [...window.__bad])
    if (bad.length) console.log(id, JSON.stringify(bad.slice(0, 4))); else ok++
  } catch (e) { console.log(id, 'HATA', String(e).slice(0, 80)) }
}
console.log('temiz', ok, '/', ids.length); await browser.close()
