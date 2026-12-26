import { open, story, doc, TABAN, over } from './ortak.mjs'
const list = process.argv.slice(4); const [,, w, h] = process.argv
const { browser, context } = await open({ viewport: { width: +w, height: +h } })
await context.addInitScript(() => {
  window.__ls = []
  new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__ls.push({ v: +e.value.toFixed(4), t: Math.round(e.startTime), giris: e.hadRecentInput, ne: (e.sources || []).slice(0, 3).map((s) => { const n = s.node; const el = n && (n.nodeType === 1 ? n : n.parentElement); return (el ? el.tagName.toLowerCase() + '.' + String(el.className?.baseVal ?? el.className ?? '').split(' ')[0] : '?') + ' ' + Math.round(s.previousRect.top) + '>' + Math.round(s.currentRect.top) + ' h' + Math.round(s.previousRect.height) + '>' + Math.round(s.currentRect.height) }) }) }).observe({ type: 'layout-shift', buffered: true })
})
for (const raw of list) {
  if (over()) { console.log('SURE', raw); continue }
  const page = await context.newPage()
  const url = raw.startsWith('/') ? TABAN + raw : raw.startsWith('native:') ? story(raw.slice(7), 'theme:light', 'native') : raw.endsWith('--belge') ? doc(raw) : story(raw)
  try {
    await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(2600)
    const ls = await page.evaluate(() => window.__ls)
    const sum = ls.reduce((a, x) => a + x.v, 0)
    console.log(raw, 'CLS', sum.toFixed(4), ls.length ? JSON.stringify(ls.sort((a, b) => b.v - a.v).slice(0, 3)) : '')
  } catch (e) { console.log(raw, 'HATA', String(e).slice(0, 100)) }
  await page.close()
}
await browser.close()
