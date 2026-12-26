import { open, doc, DIR, over } from './ortak.mjs'
const from = +process.argv[2] || 0
const { browser, context } = await open({ viewport: { width: 1280, height: 900 } }); const page = await context.newPage()
await page.goto(doc('temel-ses--belge'), { waitUntil: 'load' }); await page.waitForSelector('.doc-studio'); await page.waitForTimeout(2500)
const names = await page.evaluate(() => [...document.querySelectorAll('.doc-studio code')].map((c) => c.innerText)); const list = [...new Set(names)]
if (!from) console.log(list.length, list.join(' '))
const text = () => page.evaluate(() => document.querySelector('.doc-studio').innerText.replace(/\n+/g, ' / '))
for (const n of list.slice(from)) {
  if (over()) { console.log('SURE, kaldığı', list.indexOf(n)); break }
  const b = page.locator('.doc-studio').getByRole('button').filter({ has: page.locator(`code:text-is("${n}")`) }).first()
  const c = (await b.count()) ? b : page.locator('.doc-studio').locator(`code:text-is("${n}")`).first()
  await c.click({ timeout: 2000 }).catch(() => {})
  let s = ''; for (let i = 0; i < 14; i++) { await page.waitForTimeout(350); s = await text(); if (/en büyük fark|vuruşu yok|vuruş yok/.test(s)) break }
  const m = s.match(/Görüntü \d[^/]*\/ [^/]*(aşılıyor[^/]*)?/); if (!m || /aşılıyor/.test(m[0]) || +(/fark (\d+)/.exec(m[0])?.[1] ?? 0) > 15) console.log(n, '→', m ? m[0].slice(0, 130) : 'ölçü yok: ' + s.slice(s.search(/Tarayıcı/), s.search(/Tarayıcı/) + 120))
  if (m && /aşılıyor/.test(m[0]) && !globalThis.shot) { globalThis.shot = 1; await page.evaluate(() => { const e = [...document.querySelectorAll('.doc-studio *')].find((x) => x.children.length < 3 && /aşılıyor/.test(x.innerText || '')); scrollTo(0, e.getBoundingClientRect().top + scrollY - 700) }); await page.waitForTimeout(250); await page.screenshot({ path: `${DIR}/kusur-sinir.png` }) }
}
await browser.close()
