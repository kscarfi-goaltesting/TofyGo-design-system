import { open, ready, story, over } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const { browser, context } = await open()
const { page, speed } = await slowPage(context)
const btns = () => page.evaluate(() => [...document.querySelectorAll('#storybook-root button, #storybook-root a')].map((b) => b.className.split(' ')[0] + ':' + b.innerText.replace(/\n/g, ' ') + ':' + (b.getAttribute('aria-label') || '') + (b.disabled ? ' KAPALI' : '')).join(' | '))
const which = process.argv[2]
if (which === 'karsilama') {
  await ready(page, story('ekranlar-karsilama--default'))
  await page.waitForTimeout(900)
  console.log(await btns())
  const el = page.getByRole('button', { name: 'Open it' })
  const r = await film(page, speed, { k: 10, name: 'karsilama-ac', cols: 8, w: 154, at: [0, 60, 120, 180, 240, 320, 400, 500, 600, 720, 860, 1000, 1200, 1400, 1700, 2100], action: () => el.click() })
  console.log(JSON.stringify(r.map((x) => x.t)))
  await page.waitForTimeout(700)
  console.log(await btns())
}
if (which === 'konusma') {
  await ready(page, story('ekranlar-konusma--default'))
  console.log(await btns())
  const el = page.locator('.ds-speak-button__press').first()
  const r = await film(page, speed, { k: 8, name: 'konusma-bas', cols: 8, w: 154, at: [0, 80, 160, 240, 320, 420, 560, 700, 900, 1200, 1600, 2000, 2500, 3000, 3600, 4200], action: () => el.click() })
  console.log(JSON.stringify(r.map((x) => x.t)))
  await page.waitForTimeout(500)
  console.log(await btns())
}
if (which === 'gunsonu') {
  await ready(page, story('ekranlar-gun-sonu--default'))
  await page.waitForTimeout(900)
  console.log(await btns())
  const el = page.getByRole('button', { name: 'Finish the day' })
  const r = await film(page, speed, { k: 8, name: 'gunsonu-bitir', cols: 8, w: 154, at: [0, 80, 160, 240, 320, 420, 560, 700, 900, 1200, 1600, 2000, 2500, 3000, 3600, 4200], action: () => el.click() })
  console.log(JSON.stringify(r.map((x) => x.t)))
  await page.waitForTimeout(500)
  console.log(await btns())
}
if (which === 'pasaport') {
  await ready(page, story('ekranlar-pasaport--default'))
  await page.waitForTimeout(900)
  console.log(await btns())
  const el = page.getByRole('button', { name: /Open Tokyo/ })
  const r = await film(page, speed, { k: 8, name: 'pasaport-ac', cols: 8, w: 154, at: [0, 80, 160, 240, 320, 420, 560, 700, 900, 1200, 1600, 2000, 2500, 3000, 3600, 4200], action: () => el.click() })
  console.log(JSON.stringify(r.map((x) => x.t)))
  await page.waitForTimeout(500)
  console.log(await btns())
}
if (which === 'soru') {
  await ready(page, story('ekranlar-soru--default'))
  console.log(await btns())
  const el = page.getByText('A school trip', { exact: true }).first()
  const r = await film(page, speed, { k: 10, name: 'soru-sec', cols: 8, w: 154, at: [0, 60, 120, 180, 240, 320, 400, 500, 620, 760, 900, 1100, 1300, 1600, 2000, 2600], action: () => el.click() })
  console.log(JSON.stringify(r.map((x) => x.t)))
  console.log(await btns())
}
await browser.close()
