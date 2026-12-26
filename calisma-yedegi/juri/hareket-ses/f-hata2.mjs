import { open, ready, story, DIR } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const kit = process.argv[2] || 'storybook'
const { browser, context } = await open({ viewport: { width: 390, height: 640 }, deviceScaleFactor: 2 })
const { page, speed } = await slowPage(context)
const B = (n) => page.getByRole('button', { name: n, exact: true }).first()
const clip = { x: 0, y: 0, width: 390, height: 500 }
await ready(page, story('form--default', 'theme:light', kit))
await B('Save the class').click(); await page.waitForTimeout(900)
await page.screenshot({ path: `${DIR}/_once.png`, clip })
let r = await film(page, speed, { k: 14, name: `kusur-hata-ozeti-${kit}`, cols: 3, w: 420, clip, at: [30, 70, 240], action: async () => { await page.locator('#storybook-root input').first().fill('Blue Whales') } })
console.log(JSON.stringify(r.map((x) => x.t)))
await browser.close()
