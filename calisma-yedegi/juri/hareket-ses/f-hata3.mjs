import { open, ready, story, DIR } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const { browser, context } = await open({ viewport: { width: 390, height: 640 }, deviceScaleFactor: 2 })
const { page, speed } = await slowPage(context)
const B = (n) => page.getByRole('button', { name: n, exact: true }).first()
const clip = { x: 0, y: 0, width: 390, height: 500 }
// tek harf, web
await ready(page, story('form--default', 'theme:light', 'storybook'))
await B('Save the class').click(); await page.waitForTimeout(900)
const top = () => page.evaluate(() => Math.round(document.querySelector('#storybook-root input').getBoundingClientRect().top))
await page.locator('#storybook-root input').first().click(); await page.waitForTimeout(200)
const a = await top(); await page.keyboard.type('B'); await page.waitForTimeout(500)
console.log('tek harf: alanın üstü', a, '->', await top())
// native film
await ready(page, story('form--default', 'theme:light', 'native'))
await B('Save the class').click(); await page.waitForTimeout(900)
let r = await film(page, speed, { k: 14, name: 'kusur-hata-ozeti-native', cols: 3, w: 420, clip, at: [30, 70, 240], action: async () => { await page.locator('#storybook-root input').first().fill('Blue Whales') } })
console.log(JSON.stringify(r.map((x) => x.t)))
await browser.close()
