import { open, ready, story, over } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const which = process.argv[2], kit = process.argv[3] || 'storybook'
const { browser, context } = await open({ viewport: { width: 390, height: 844 } })
const { page, speed } = await slowPage(context)
const btns = () => page.evaluate(() => [...document.querySelectorAll('#storybook-root button')].map((b) => (b.innerText || b.ariaLabel || '').replace(/\n/g, ' ') + (b.disabled || b.ariaDisabled === 'true' ? '*' : '')).join('|'))
const F = async (name, k, at, action, clip, cols = 8, w = 154) => { const r = await film(page, speed, { k, name: `${name}-${kit}`, cols, w, clip, at, action }); console.log(name, r.map((x) => x.t).join(',')) }
if (which === 'acilis') {
  await page.goto(story('app-opening--default', 'theme:light', kit), { waitUntil: 'commit' })
  await page.waitForFunction(() => document.querySelector('.ds-app-opening, [data-testid*=opening], #storybook-root > *'))
  await F('acilis', 4, [0, 120, 240, 360, 480, 620, 780, 920, 1060, 1220, 1400, 1600, 1850, 2100, 2500, 3000], null)
}
if (which === 'cevrimdisi') {
  await ready(page, story('offline-state--returning', 'theme:light', kit)); await page.waitForTimeout(500)
  await F('cevrimdisi-donus', 5, [0, 120, 300, 600, 900, 1100, 1300, 1450, 1550, 1650, 1750, 1900, 2100, 2400, 2800, 3200], () => page.getByRole('button', { name: /Try again/ }).first().click(), { x: 0, y: 0, width: 390, height: 460 })
  console.log(await btns())
}
if (which === 'iskelet') {
  await ready(page, story('skeleton--arriving', 'theme:light', kit))
  console.log(await btns())
  const b = page.locator('#storybook-root button').first()
  if (await b.count()) await F('iskelet-gelis', 8, [0, 60, 120, 200, 300, 450, 700, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500, 3000], () => b.click(), { x: 0, y: 0, width: 390, height: 460 })
}
if (which === 'silhata') {
  await ready(page, story('alert-dialog--failed', 'theme:light', kit)); await page.waitForTimeout(400)
  await F('silme-hatasi', 5, [0, 120, 300, 600, 900, 1200, 1400, 1550, 1700, 1850, 2000, 2200, 2500, 2800, 3200, 3600], () => page.getByRole('button', { name: /Delete class/ }).first().click(), { x: 0, y: 0, width: 390, height: 460 })
  console.log(await btns())
}
if (which === 'ses') {
  await ready(page, story('sound-welcome--default', 'theme:light', kit)); await page.waitForTimeout(400)
  await F('ses-karsilama', 5, [0, 100, 200, 300, 450, 600, 800, 1000, 1200, 1400, 1600, 1900], () => page.getByRole('button', { name: /Hear a sound/ }).first().click(), undefined, 6, 206)
  console.log(await btns())
}
await browser.close()
