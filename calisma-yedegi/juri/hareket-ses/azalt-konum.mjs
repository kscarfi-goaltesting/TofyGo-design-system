// Azaltılmış harekette konumu ara değerlerden geçen öğe var mı? (web + native, getAnimations'tan bağımsız)
import { open, story, over } from './ortak.mjs'
import fs from 'node:fs'
const kit = process.argv[2]; const want = process.argv.slice(3); const g = process.env.G || 'motion:reduce'
const idx = JSON.parse(fs.readFileSync(`/tmp/claude-0/s/845220281294/scratchpad/site-juri/${kit}/index.json`)).entries
const { browser, context } = await open()
await context.addInitScript(() => {
  window.__rec = null
  const f = () => {
    if (window.__rec) {
      const els = document.querySelectorAll('#storybook-root *, body > [data-radix-popper-content-wrapper] *, [role=dialog], [role=dialog] *, [role=menu], [role=menu] *')
      let n = 0
      for (const e of els) { if (++n > 700) break; if (e.closest('.sb-loader')) continue; const r = e.getBoundingClientRect(); if (!r.width) continue; const k = `${Math.round(r.left * 2) / 2},${Math.round(r.top * 2) / 2},${Math.round(r.width * 2) / 2},${Math.round(r.height * 2) / 2}`; let l = window.__rec.get(e); if (!l) window.__rec.set(e, l = []); if (l[l.length - 1] !== k) l.push(k) }
    }
    requestAnimationFrame(f)
  }
  requestAnimationFrame(f)
})
const page = await context.newPage(); let ok = 0, tried = 0
for (const id of want.filter((w) => idx[w])) {
  if (over()) { console.log('SURE', id); break }
  tried++
  try {
    await page.goto(story(id, g, kit), { waitUntil: 'load' }); await page.waitForTimeout(500)
    await page.evaluate(() => { window.__rec = new Map() })
    const b = page.locator('#storybook-root button:visible:not([disabled]):not([aria-disabled=true]), #storybook-root [role=radio]:visible, #storybook-root [role=switch]:visible, #storybook-root [role=checkbox]:visible, #storybook-root input[type=checkbox]:visible').first()
    let clicked = false
    if (await b.count()) { await b.click({ timeout: 900 }).then(() => { clicked = true }).catch(() => {}) }
    await page.waitForTimeout(650)
    const bad = await page.evaluate(() => { const o = []; for (const [e, l] of window.__rec) if (l.length > 3) o.push([(e.className?.baseVal ?? e.className ?? '').toString().split(' ')[0] || e.tagName, (e.innerText || '').replace(/\n/g, ' ').slice(0, 18), l.length, l[0], l[Math.floor(l.length / 2)], l[l.length - 1]]); window.__rec = null; return o.sort((a, b) => b[2] - a[2]).slice(0, 3) })
    if (bad.length) console.log(id, clicked ? '(tık)' : '(tıksız)', JSON.stringify(bad)); else ok++
  } catch (e) { console.log(id, 'HATA', String(e).slice(0, 80)) }
}
console.log(kit, 'temiz', ok, '/', tried); await browser.close()
