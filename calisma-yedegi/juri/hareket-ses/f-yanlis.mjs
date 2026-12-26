import { open, ready, story } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const { browser, context } = await open()
const { page, speed } = await slowPage(context)
await ready(page, story('ekranlar-cevap--default'))
const el = page.getByText('hat', { exact: true }).first()
const r = await film(page, speed, { k: 12, name: 'cevap-yanlis', cols: 7, w: 176, at: [0, 60, 100, 140, 180, 220, 280, 340, 400, 480, 560, 700, 900, 1200], action: () => el.click() })
console.log(JSON.stringify(r.map((x) => x.t)))
await page.waitForTimeout(1200)
console.log(await page.evaluate(() => [...document.querySelectorAll('#storybook-root button')].map((b) => b.className.split(' ')[0] + ':' + b.innerText.replace(/\n/g, ' ') + ':' + (b.getAttribute('aria-label') || '') + (b.disabled ? ' KAPALI' : ''))))
// Try again
const again = page.locator('.ds-feedback-bar button').last()
console.log('buton', await again.innerText())
const r2 = await film(page, speed, { k: 12, name: 'cevap-yanlis-sonra', cols: 7, w: 176, at: [0, 60, 100, 140, 180, 220, 280, 340, 400, 480, 560, 700, 900, 1200], action: () => again.click() })
console.log(JSON.stringify(r2.map((x) => x.t)))
console.log(await page.evaluate(() => [...document.querySelectorAll('#storybook-root button')].map((b) => b.className.split(' ')[0] + ':' + b.innerText.replace(/\n/g, ' ') + ':' + (b.getAttribute('aria-label') || '') + (b.disabled ? ' KAPALI' : ''))))
await browser.close()
