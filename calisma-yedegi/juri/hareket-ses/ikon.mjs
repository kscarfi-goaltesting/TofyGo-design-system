import { open, ready, story, doc, DIR, TABAN, over } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const which = process.argv[2]
const { browser, context } = await open({ viewport: { width: which === 'site' ? 1280 : 1000, height: 800 } })
if (which === 'film') {
  const { page, speed } = await slowPage(context)
  await ready(page, story('icon--playing')); await page.waitForTimeout(500)
  console.log(await page.evaluate(() => [...document.querySelectorAll('#storybook-root button')].map((b) => (b.ariaLabel || b.innerText).slice(0, 20)).join('|')), await page.evaluate(() => { const r = document.querySelector('#storybook-root').getBoundingClientRect(); return [r.width, r.height] }))
  const b = page.locator('#storybook-root button').first()
  const r = await film(page, speed, { k: 8, name: 'ikon-oynar', cols: 6, w: 206, at: [0, 60, 120, 180, 240, 300, 360, 420, 480, 560, 640, 800], clip: { x: 0, y: 0, width: 1000, height: 420 }, action: (await b.count()) ? () => b.click() : null })
  console.log(r.map((x) => x.t).join(','))
}
if (which === 'site') {
  const page = await context.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(String(e).slice(0, 120)))
  await page.goto(`${TABAN}/hareket/`, { waitUntil: 'load' }); await page.waitForTimeout(1500)
  console.log(await page.title(), 'yükseklik', await page.evaluate(() => document.documentElement.scrollHeight), 'hata', errs.length)
  console.log(await page.evaluate(() => [...document.querySelectorAll('h1,h2,h3')].map((h) => h.tagName + ' ' + h.innerText.slice(0, 60)).slice(0, 40).join('\n')))
  await page.screenshot({ path: `${DIR}/site-hareket-1.png` })
  await page.evaluate(() => scrollTo(0, 800)); await page.waitForTimeout(700); await page.screenshot({ path: `${DIR}/site-hareket-2.png` })
}
await browser.close()
