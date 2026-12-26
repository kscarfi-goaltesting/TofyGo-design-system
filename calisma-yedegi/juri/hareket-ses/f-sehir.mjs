import { open, ready, story } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const { browser, context } = await open()
const { page, speed } = await slowPage(context)
await ready(page, story('screen-transition--city'))
const el = page.locator('#storybook-root button:not([aria-disabled=true])').first()
const r = await film(page, speed, { k: 5, name: 'gecis-city-uzun', cols: 8, w: 154, at: [0, 300, 700, 1100, 1500, 1900, 2300, 2600, 2800, 2950, 3100, 3250, 3400, 3600, 3900, 4300], action: () => el.click() })
console.log(JSON.stringify(r.map((x) => x.t)))
await browser.close()
