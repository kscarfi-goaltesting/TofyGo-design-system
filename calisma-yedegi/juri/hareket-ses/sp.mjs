import { open, ready, story } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const { browser, context } = await open()
const { page, speed } = await slowPage(context)
await ready(page, story('spell-row--default'))
console.log(await page.evaluate(() => [...document.querySelectorAll('#storybook-root button')].map((b) => b.className.split(' ')[0] + '/' + b.innerText + '/' + b.ariaLabel + '/' + b.disabled + '/' + b.getAttribute('aria-disabled')).join(' | ')))
const letters = page.locator('#storybook-root button.ds-letter:not([aria-disabled=true])')
console.log(await letters.count())
const order = ['b', 'r', 'e', 'a', 'd']
const pick = (c) => page.locator('#storybook-root button').filter({ hasText: c }).last()
const r = await film(page, speed, { k: 8, name: 'oyun-harf', cols: 8, w: 154, clip: { x: 0, y: 0, width: 390, height: 300 }, at: [0, 40, 80, 130, 190, 260, 340, 460], action: () => pick('b').click() })
console.log(r.map((x) => x.t).join(','))
for (const c of ['r', 'e', 'a']) { await pick(c).click(); await page.waitForTimeout(350) }
const r2 = await film(page, speed, { k: 8, name: 'oyun-kelime', cols: 8, w: 154, clip: { x: 0, y: 0, width: 390, height: 300 }, at: [0, 60, 120, 200, 300, 420, 600, 900], action: () => pick('d').click() })
console.log(r2.map((x) => x.t).join(','))
await browser.close()
