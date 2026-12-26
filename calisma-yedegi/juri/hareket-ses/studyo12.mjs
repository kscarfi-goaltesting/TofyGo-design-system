import { open, doc, DIR, over } from './ortak.mjs'
const { browser, context } = await open({ viewport: { width: 1280, height: 900 } }); const page = await context.newPage()
for (let i = 0; i < 9 && !over(); i++) {
  await page.goto('about:blank'); await page.goto(doc('temel-ses--belge') + '#studyo=character-walk', { waitUntil: 'load' })
  let s = ''; for (let t = 0; t < 12; t++) { await page.waitForTimeout(600); s = await page.evaluate(() => document.querySelector('.doc-studio')?.innerText.replace(/\n+/g, ' / ') ?? ''); if (/en büyük fark/.test(s)) break }
  const bad = /aşılıyor/.test(s); console.log(i, /fark \d+ ms/.exec(s)?.[0], bad)
  if (bad) { await page.evaluate(() => { const e = document.querySelector('.doc-studio'); scrollTo(0, e.getBoundingClientRect().bottom + scrollY - 890) }); await page.waitForTimeout(300); await page.screenshot({ path: `${DIR}/kusur-sinir.png` }); break }
}
await browser.close()
