// f-gen.mjs kit id name k w h cols thumb times [buton metni regex | auto] [clipH]
import { open, ready, story } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const [,, kit, id, name, k, w, h, cols, thumb, times, btn = '', clipH = '', g = 'theme:light'] = process.argv
const { browser, context } = await open({ viewport: { width: +w, height: +h } })
const { page, speed } = await slowPage(context)
await ready(page, story(id, g, kit)); await page.waitForTimeout(500)
console.log('butonlar', await page.evaluate(() => [...document.querySelectorAll('#storybook-root button, #storybook-root a, #storybook-root input')].slice(0, 20).map((b) => (b.innerText || b.ariaLabel || b.type || '').replace(/\n/g, ' ')).join(' | ')))
const t = btn.startsWith('css=') ? page.locator(btn.slice(4)).first() : page.getByRole('button', { name: new RegExp(btn) }).first()
const r = await film(page, speed, { k: +k, name, cols: +cols, w: +thumb, at: times.split(',').map(Number), clip: { x: 0, y: 0, width: +w, height: +(clipH || h) }, action: btn ? () => t.click() : null, hold: false })
console.log(r.map((x) => x.t).join(','))
await browser.close()
