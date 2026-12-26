import { open, ready, story, over, DIR } from './ortak.mjs'
import { slowPage } from './film.mjs'
const { browser, context } = await open({ viewport: { width: 390, height: 844 } })
const { page, speed } = await slowPage(context)
// Ekranda alttan kalkan en büyük beyaz levhanın üst kenarı
const top = () => page.evaluate(() => { let best = null; for (const e of document.querySelectorAll('body *')) { if (e.closest('#storybook-root') || e.closest('.sb-wrapper')) continue; const r = e.getBoundingClientRect(); const c = getComputedStyle(e); if (r.width >= 380 && r.height > 120 && r.height < 800 && c.backgroundColor === 'rgb(255, 255, 255)') { if (!best || r.height > best.h) best = { y: Math.round(r.y), h: r.height } } } return best?.y ?? null })
for (const id of ['dropdown-menu--default', 'dialog--default', 'sheet--default', 'select--default']) {
  if (over()) { console.log('SURE', id); break }
  await ready(page, story(id, 'theme:light', 'native'))
  const t = page.locator('#storybook-root button, #storybook-root [role=button], #storybook-root [role=combobox]').first()
  if (!(await t.count())) { console.log(id, 'tetik yok'); continue }
  await speed(10); await t.click()
  const seq = []; const t0 = await page.evaluate(() => window.__vnow()); let closed = 0
  for (let i = 0; i < 40; i++) {
    const ms = Math.round((await page.evaluate(() => window.__vnow())) - t0); const y = await top(); seq.push(`${ms}:${y}`)
    if (!closed && ms > 150) { closed = ms; await page.keyboard.press('Escape'); seq.push('KAPAT') }
    if (closed && y === null && ms > closed + 60) break
    if (ms > 700) break
    await page.waitForTimeout(90)
  }
  await speed(1); await page.waitForTimeout(500); console.log(id, seq.join(' '), '| sonunda', await top())
}
await browser.close()
