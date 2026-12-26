import { open, doc, DIR } from './ortak.mjs'
import { execFileSync } from 'node:child_process'
const fl = []; let b
for (const [w, h, g] of [[390, 844, 'theme:light'], [390, 844, 'theme:dark'], [820, 1180, 'theme:dark']]) {
  const { browser, context } = await open({ viewport: { width: w, height: h } }); b = browser; const page = await context.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e).slice(0, 100)))
  await page.goto(doc('temel-ses--belge', g) + '#studyo=stamp', { waitUntil: 'load' }); await page.waitForTimeout(3200)
  const play = page.getByRole('button', { name: 'Oynat', exact: true }).first(); const y = await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => x.innerText.trim() === 'Oynat'); return Math.round(b.getBoundingClientRect().top + scrollY) })
  const st = await page.evaluate(() => { const e = document.querySelector('.doc-studio'); const r = e.getBoundingClientRect(); return [Math.round(r.top + scrollY), Math.round(r.height)] })
  await page.evaluate((t) => scrollTo(0, t), st[0] - 10); await page.waitForTimeout(500); const f = `${DIR}/_st-${w}-${g.slice(6)}.png`; await page.screenshot({ path: f }); fl.push(f)
  await page.evaluate((t) => scrollTo(0, t), y - h * 0.35); await page.waitForTimeout(400); const f2 = f.replace('.png', '-2.png'); await page.screenshot({ path: f2 }); fl.push(f2)
  console.log(w, g, 'stüdyo üstü/boyu', st, 'Oynat y', y, 'yatay taşma', await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'hata', errs.length); await browser.close()
}
execFileSync('python3', ['tabaka.py', 'studyo-dar-koyu.png', '6', '205', ...fl], { cwd: DIR, stdio: 'inherit' })
