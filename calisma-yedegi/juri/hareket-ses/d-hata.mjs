import { open, ready, story, DIR } from './ortak.mjs'
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
const bench = 'data:image/svg+xml;base64,' + fs.readFileSync('/home/user/tofygo-design-system/brands/tofygo/pictures/word/bench.svg').toString('base64')
const { browser, context } = await open({ viewport: { width: 390, height: 844 } }); const page = await context.newPage(); const fl = []
for (const [t, bg, paw, ink] of [['light', '#FFF4E0', '#FFE7BF', ''], ['dark', '', '', '']]) {
  await ready(page, story('offline-state--default', `theme:${t}`)); await page.waitForTimeout(900); await page.screenshot({ path: `${DIR}/_h-${t}-0.png` }); fl.push(`_h-${t}-0.png`)
  await page.evaluate(([bench, bg, paw]) => {
    const s = document.querySelector('.ds-surface'); if (bg) { s.style.background = bg; s.querySelectorAll('.ds-surface__emblem *').forEach((e) => { e.style.fill = paw }) }
    const c = document.querySelector('.ds-character-stage'); const r = c.getBoundingClientRect(); c.innerHTML = `<img src="${bench}" style="width:240px;height:auto;display:block;margin:${Math.round(r.height - 200)}px auto 0">`
    const h = document.querySelector('.ds-heading'); h.textContent = 'This page did not open.'
    const p = [...document.querySelectorAll('.ds-text')].find((e) => /stamps/.test(e.textContent)); p.textContent = 'Your stamps are safe.'
  }, [bench, bg, paw]); await page.waitForTimeout(250); await page.screenshot({ path: `${DIR}/_h-${t}-1.png` }); fl.push(`_h-${t}-1.png`)
}
await browser.close(); execFileSync('python3', ['tabaka.py', 'deneme-hata.png', '4', '300', ...fl], { cwd: DIR, stdio: 'inherit' })
