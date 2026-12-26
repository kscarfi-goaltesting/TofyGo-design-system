import { open, ready, story, doc, DIR, over } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
import { execFileSync } from 'node:child_process'
const { browser, context } = await open({ viewport: { width: 1280, height: 800 } })
const { page, speed } = await slowPage(context)
await page.goto(doc('temel-ikonlar--belge'), { waitUntil: 'load' }); await page.waitForTimeout(2200)
const names = []
for (const n of ['listen', 'speak', 'bookmark', 'retry', 'download', 'vibration']) {
  if (over()) break
  const s = page.getByPlaceholder(/uçak/); await s.fill(n); await page.waitForTimeout(500)
  const tile = page.getByRole('button', { name: new RegExp('^' + n + '$') }).first(); if (!(await tile.count())) { console.log(n, 'yok'); continue }
  await tile.click(); await page.waitForTimeout(400)
  const play = page.getByRole('button', { name: /^Oynat/ }).first(); if (!(await play.count())) { console.log(n, 'oynat yok'); continue }
  await play.scrollIntoViewIfNeeded(); await page.waitForTimeout(250); const box = await page.evaluate(() => { const svg = [...document.querySelectorAll('svg')].filter((x) => x.getBoundingClientRect().width > 150 && x.getBoundingClientRect().width < 260 && x.getBoundingClientRect().top > 0).sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top); const r = svg[0]?.getBoundingClientRect(); return r && [r.left, r.top, r.width, r.height] })
  await film(page, speed, { k: 8, name: 'ik-' + n, cols: 9, w: 138, at: [0, 45, 90, 140, 190, 250, 310, 370, 430], clip: { x: box[0] - 10, y: box[1] - 10, width: 212, height: 212 }, action: () => play.click() }); names.push('ik-' + n)
}
await browser.close()
execFileSync('python3', ['tabaka.py', 'ikon-filmi.png', '1', '1260', ...names.map((x) => x + '.png')], { cwd: DIR, stdio: 'inherit' })
