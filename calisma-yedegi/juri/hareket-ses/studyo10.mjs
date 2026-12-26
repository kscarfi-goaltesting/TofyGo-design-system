import { open, doc, DIR, over } from './ortak.mjs'
const { browser, context } = await open({ viewport: { width: 1280, height: 900 } }); const page = await context.newPage()
for (let i = 0; i < 7; i++) {
  if (over()) break
  await page.goto('about:blank'); await page.goto(doc('temel-ses--belge') + '#studyo=character-walk', { waitUntil: 'load' })
  let t = 0, s = ''
  while (t < 9) { await page.waitForTimeout(700); t++; s = await page.evaluate(() => { const e = document.querySelector('.doc-studio'); return e ? e.innerText.replace(/\n+/g, ' / ') : '' }); if (/en büyük fark/.test(s)) break }
  const m = s.match(/Görüntü \d[^/]*\/ [^/]*(aşılıyor[^/]*)?/); console.log(i, m?.[0].slice(0, 160))
  if (i === 0) { await page.evaluate(() => { const e = document.querySelector('.doc-studio'); scrollTo(0, e.getBoundingClientRect().top + scrollY - 10) }); await page.waitForTimeout(300); await page.screenshot({ path: `${DIR}/studyo-yurume.png` }) }
}
await browser.close()
