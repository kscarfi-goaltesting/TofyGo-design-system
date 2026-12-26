import { open, ready, story, doc, DIR } from './ortak.mjs'
const { browser, context } = await open({ viewport: { width: 1000, height: 700 } })
const page = await context.newPage()
await ready(page, story('tooltip--default')); await page.waitForTimeout(500)
const tip = () => page.evaluate(() => { const t = document.querySelector('[role=tooltip], .ds-tooltip'); if (!t) return 'yok'; const r = t.getBoundingClientRect(); return `var op=${getComputedStyle(t).opacity} ${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)} data=${t.dataset.state || ''}` })
const b = page.locator('#storybook-root button').first(); const box = await b.boundingBox()
await page.mouse.move(700, 600); console.log('başta', await tip())
let t0 = Date.now(); await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 4 })
for (const t of [100, 250, 400, 600, 800, 1100]) { await page.waitForTimeout(Math.max(0, t - (Date.now() - t0))); console.log('üstünde', Date.now() - t0, await tip()) }
await page.screenshot({ path: `${DIR}/ipucu.png`, clip: { x: 0, y: 0, width: 500, height: 240 } })
t0 = Date.now(); await page.mouse.move(700, 600, { steps: 6 })
for (const t of [60, 150, 300, 500, 800, 1500, 2500]) { await page.waitForTimeout(Math.max(0, t - (Date.now() - t0))); console.log('ayrıldı', Date.now() - t0, await tip()) }
// klavye: odaklan, Escape
await page.keyboard.press('Tab'); await page.waitForTimeout(500); console.log('odak', await tip()); await page.keyboard.press('Escape'); await page.waitForTimeout(400); console.log('escape', await tip())
// belge sayfalarında ölü düğme: file-upload ve chip ve toast
for (const [id, re] of [['file-upload', /^Remove /], ['chip', /^Remove/], ['toast', /^Close/]]) {
  await page.goto(doc(`${id}--belge`), { waitUntil: 'load' }); await page.waitForTimeout(2500)
  const l = page.getByRole('button', { name: re }); const n = await l.count(); let dead = 0, live = 0
  for (let i = 0; i < Math.min(n, 6); i++) { const e = l.nth(i); if (!(await e.isVisible().catch(() => false))) continue; await e.scrollIntoViewIfNeeded(); const before = await l.count(); await e.click({ timeout: 1500 }).catch(() => {}); await page.waitForTimeout(700); const after = await l.count(); if (after === before) dead++; else { live++; } }
  console.log(id, 'belge: kaldır/kapat düğmesi', n, 'ölü', dead, 'çalışan', live)
}
await browser.close()
