import { open, ready, story } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const { browser, context } = await open()
const { page, speed } = await slowPage(context)
await ready(page, story('ekranlar-cevap--default'))
console.log(await page.evaluate(() => [...document.querySelectorAll('#storybook-root button')].map((b) => b.className.split(' ')[0] + ':' + b.innerText.replace(/\n/g, ' ') + ':' + (b.getAttribute('aria-label') || ''))))
const el = page.getByText('umbrella', { exact: true }).first()
const r = await film(page, speed, { k: 12, name: 'cevap-dogru', cols: 7, w: 176, at: [0, 30, 60, 100, 140, 180, 220, 280, 340, 400, 480, 560, 660, 800, 950, 1100, 1300, 1500, 1800, 2200, 2700], action: () => el.click() })
console.log(JSON.stringify(r.map((x) => x.t)))
await browser.close()
