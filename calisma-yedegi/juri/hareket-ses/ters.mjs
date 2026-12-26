// Yarıda ters çevirme: her karede üst kenar ve opaklık; dönüş anındaki sıçrama
import { open, ready, story, over } from './ortak.mjs'
import { slowPage } from './film.mjs'
const kit = process.argv[2] || 'storybook'
const list = process.argv.slice(3)
const { browser, context } = await open({ viewport: { width: 390, height: 844 } })
const { page, speed } = await slowPage(context)
await page.addInitScript(() => {
  window.__w = (ms) => new Promise((res) => {
    const t0 = window.__vnow(); const log = []; window.__mark = null
    const f = () => {
      const t = window.__vnow() - t0
      const c = [...document.querySelectorAll('[role=dialog],[role=alertdialog],[role=menu],[role=listbox],[role=tooltip]')].filter((e) => e.getClientRects().length)
      const e = c.at(-1)
      if (e) { let n = e, op = 1; while (n && n !== document.body) { op *= +getComputedStyle(n).opacity; n = n.parentElement } const r = e.getBoundingClientRect(); log.push([+t.toFixed(1), +r.top.toFixed(1), +r.width.toFixed(1), +op.toFixed(3), window.__mark ? 1 : 0]) } else log.push([+t.toFixed(1), null, null, null, window.__mark ? 1 : 0])
      if (t < ms) requestAnimationFrame(f); else res(log)
    }
    requestAnimationFrame(f)
  })
  addEventListener('keydown', (e) => { if (e.key === 'Escape') window.__mark = true }, true)
})
for (const raw of list) {
  if (over()) { console.log('SURE', raw); continue }
  const [id, sel, wait = '900'] = raw.split('@@')
  await ready(page, story(id, 'theme:light', kit))
  const t = sel ? page.locator(sel).first() : page.locator('#storybook-root button').first()
  await speed(10)
  const p = page.evaluate(() => window.__w(420))
  await t.click()
  await page.waitForFunction(() => [...document.querySelectorAll('[role=dialog],[role=alertdialog],[role=menu],[role=listbox]')].some((e) => e.getClientRects().length))
  await page.waitForTimeout(+wait); await page.keyboard.press('Escape')
  const log = (await p).filter((x) => x[1] != null)
  await speed(1)
  const i = log.findIndex((x) => x[4] === 1)
  console.log('##', kit, id)
  console.log('   öncesi', JSON.stringify(log.slice(Math.max(0, i - 3), i).map((x) => x.slice(0, 4))))
  console.log('   sonrası', JSON.stringify(log.slice(i, i + 6).map((x) => x.slice(0, 4))), '... son', JSON.stringify(log.at(-1)?.slice(0, 4)))
}
await browser.close()
