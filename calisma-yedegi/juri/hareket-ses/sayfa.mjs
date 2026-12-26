// Belge sayfasını baştan sona dilim dilim çek
import { open, doc, TABAN, DIR, over } from './ortak.mjs'
const [,, id, name, w = '1280', h = '800', g = 'theme:light', max = '8'] = process.argv
const { browser, context } = await open({ viewport: { width: +w, height: +h } })
const page = await context.newPage()
const errs = []
page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)) })
page.on('pageerror', (e) => errs.push('PAGEERR ' + String(e).slice(0, 160)))
const url = id.startsWith('http') ? id : id.startsWith('/') ? TABAN + id : doc(id, g)
await page.goto(url, { waitUntil: 'load' })
await page.waitForTimeout(2500)
const H = await page.evaluate(() => document.scrollingElement.scrollHeight)
console.log('yükseklik', H, 'baslik', await page.title())
for (let i = 0, y = 0; y < H && i < +max && !over(); i++, y += +h - 40) {
  await page.evaluate((y) => window.scrollTo(0, y), y)
  await page.waitForTimeout(500)
  await page.screenshot({ path: `${DIR}/${name}-${i}.png` })
}
console.log('hata', errs)
await browser.close()
