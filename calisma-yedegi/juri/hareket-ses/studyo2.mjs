import { open, doc, DIR, over } from './ortak.mjs'
const { browser, context } = await open({ viewport: { width: 1280, height: 800 } })
const page = await context.newPage()
const errs = []
page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)) })
page.on('pageerror', (e) => errs.push('PAGEERR ' + String(e).slice(0, 160)))
await page.goto(doc('temel-ses--belge'), { waitUntil: 'load' })
await page.waitForTimeout(1500)
await page.evaluate(() => document.querySelector('.doc-studio').scrollIntoView({ block: 'start' }))
const items = page.locator('.doc-studio__rail button, .doc-studio__rail [role=radio], .doc-studio__rail [role=option], .doc-studio__rail label, .doc-studio__rail a')
const n = await items.count()
console.log('an sayısı', n, await items.first().evaluate((e) => e.outerHTML.slice(0, 200)))
const from = Number(process.argv[2] || 0), to = Number(process.argv[3] || n)
for (let i = from; i < Math.min(n, to) && !over(); i++) {
  const it = items.nth(i)
  const label = (await it.innerText()).replace(/\n+/g, ' / ')
  await it.click()
  // ölçüm bitsin
  let txt = ''
  for (let k = 0; k < 40; k++) {
    await page.waitForTimeout(100)
    txt = await page.evaluate(() => { const s = document.querySelector('.doc-studio__strips'); let n = s.nextElementSibling; let o = ''; while (n) { o += ' ' + n.innerText.replace(/\n+/g, ' '); n = n.nextElementSibling } return o })
    if (!/Ölçülüyor/.test(txt)) break
  }
  const lanes = await page.evaluate(() => [...document.querySelectorAll('.doc-studio__lane')].map((l) => l.innerText.trim() + '#' + l.children.length).join(' | '))
  console.log(i, label, '=>', txt.replace(/Dik çizgi vuruştur.*$/, '').trim(), '||', lanes)
}
console.log('hata', errs)
await browser.close()
