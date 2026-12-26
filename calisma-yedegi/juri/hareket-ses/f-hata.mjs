import { open, ready, story } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const kit = process.argv[2] || 'storybook'
const { browser, context } = await open({ viewport: { width: 390, height: 640 } })
const { page, speed } = await slowPage(context)
const B = (n) => page.getByRole('button', { name: n, exact: true }).first()
const clip = { x: 0, y: 0, width: 390, height: 560 }
await ready(page, story('error-summary--fixing', 'theme:light', kit))
await B('Save').click(); await page.waitForTimeout(900)
let r = await film(page, speed, { k: 10, name: `hata-ozet-${kit}`, cols: 7, w: 176, clip, at: [0, 20, 40, 70, 110, 160, 260], action: async () => { await page.locator('#storybook-root input').first().fill('Blue Whales') } })
console.log(JSON.stringify(r.map((x) => x.t)))
await ready(page, story('text-field--checking', 'theme:light', kit))
await B('Check').click(); await page.waitForTimeout(900)
r = await film(page, speed, { k: 10, name: `hata-alan-${kit}`, cols: 7, w: 176, clip: { x: 0, y: 0, width: 390, height: 260 }, at: [0, 20, 40, 70, 110, 160, 260], action: async () => { await page.locator('#storybook-root input').first().fill('ada@example.com'); await B('Check').click() } })
console.log(JSON.stringify(r.map((x) => x.t)))
await browser.close()
