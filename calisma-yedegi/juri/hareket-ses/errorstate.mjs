import { open, TABAN, DIR } from './ortak.mjs'
import { execFileSync } from 'node:child_process'
const { browser, context } = await open({ viewport: { width: 1000, height: 800 } }); const page = await context.newPage(); const fl = []
for (const p of ['app-opening', 'filter-bar']) {
  const r = await page.goto(`${TABAN}/bilesenler/${p}/`, { waitUntil: 'load' }); await page.evaluate(() => document.fonts.ready)
  const box = await page.evaluate(() => { const c = [...document.querySelectorAll('code')].find((x) => x.textContent === 'ErrorState'); if (!c) return null; const row = c.closest('tr') ?? c.parentElement; row.scrollIntoView({ block: 'center' }); const b = row.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height, t: row.innerText.replace(/\s+/g, ' '), link: !!c.closest('a') } })
  console.log(p, r.status(), JSON.stringify(box)); await page.waitForTimeout(200)
  await page.screenshot({ path: `${DIR}/_es-${p}.png`, clip: { x: 0, y: Math.max(0, box.y - 90), width: 1000, height: box.h + 180 } }); fl.push(`_es-${p}.png`)
}
const r = await page.goto(`${TABAN}/bilesenler/error-state/`); console.log('error-state', r.status())
await page.waitForTimeout(400); await page.screenshot({ path: `${DIR}/_es-404.png`, clip: { x: 0, y: 0, width: 1000, height: 420 } }); fl.push('_es-404.png')
const i = await page.evaluate(async (t) => { const r = await (await fetch(t + '/storybook/index.json')).json(); return Object.keys(r.entries).filter((k) => /error/.test(k)) }, TABAN); console.log('error adlı hikâyeler', i.join(' '))
await browser.close(); execFileSync('python3', ['tabaka.py', 'kusur-errorstate.png', '1', '1000', ...fl], { cwd: DIR, stdio: 'inherit' })
