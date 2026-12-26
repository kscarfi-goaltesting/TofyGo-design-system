import { open, doc, DIR, over } from './ortak.mjs'
const { browser, context } = await open({ viewport: { width: 1280, height: 900 } }); const page = await context.newPage()
for (const m of ['character-rest', 'character-walk', 'stamp', 'letter', 'passport-open']) {
  if (over()) break
  await page.goto('about:blank'); await page.goto(doc('temel-ses--belge') + '#studyo=' + m, { waitUntil: 'load' })
  let t = 0, s = ''
  while (t < 12) { await page.waitForTimeout(1000); t++; s = await page.evaluate(() => { const e = document.querySelector('.doc-studio'); return e ? e.innerText.replace(/\n+/g, ' / ') : '' }); if (s && !/Ölçülüyor/.test(s)) break }
  const i = s.search(/Görüntü \d|fark|Ölçülüyor|yok/); console.log(m, t + ' sn', '…' + s.slice(Math.max(0, i - 20), i + 230))
}
await browser.close()
