import { open, ready, story, over } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const { browser, context } = await open()
const { page, speed } = await slowPage(context)
const btns = () => page.evaluate(() => [...document.querySelectorAll('#storybook-root button, #storybook-root a')].map((b) => b.className.split(' ')[0] + ':' + b.innerText.replace(/\n/g, ' ') + ':' + (b.getAttribute('aria-label') || '') + (b.disabled ? ' KAPALI' : '')).join(' | '))
for (const id of ['screen-transition--default', 'screen-transition--city']) {
  await ready(page, story(id))
  console.log(id, await btns())
  const el = page.locator('#storybook-root button:not([aria-disabled=true])').first()
  const n = id.split('--')[1]
  const r = await film(page, speed, { k: 10, name: 'gecis-' + n, cols: 8, w: 154, at: [0, 60, 120, 180, 240, 300, 360, 420, 480, 560, 640, 740, 860, 1000, 1200, 1500], action: () => el.click() })
  console.log(JSON.stringify(r.map((x) => x.t)))
  await page.waitForTimeout(600)
  console.log(await btns())
}
await browser.close()
