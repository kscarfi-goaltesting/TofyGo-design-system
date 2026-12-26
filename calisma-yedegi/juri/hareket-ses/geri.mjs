import { open, ready, story, doc, DIR } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const { browser, context } = await open({ viewport: { width: 390, height: 700 } })
const { page, speed } = await slowPage(context)
const info = () => page.evaluate(() => [...document.querySelectorAll('#storybook-root button, #storybook-root input')].map((b) => (b.ariaLabel || b.innerText || b.placeholder || b.value || b.type).replace(/\n/g, ' ').slice(0, 26)).join(' | '))
await ready(page, story('tag-input--default')); console.log('etiket', await info())
const inp = page.locator('#storybook-root input').first(); await inp.click()
let r = await film(page, speed, { k: 10, name: 'geri-ekle', cols: 7, w: 176, clip: { x: 0, y: 0, width: 390, height: 230 }, at: [0, 40, 80, 130, 190, 260, 400], action: async () => { await inp.fill('umbrella'); await page.keyboard.press('Enter') } })
console.log(await info())
await page.waitForTimeout(400)
const undo0 = await page.getByRole('button', { name: /Undo|Put back|Bring/ }).count()
const rm = page.getByRole('button', { name: /Remove|Take/ }).first(); console.log('çıkar düğmesi', await rm.count())
if (await rm.count()) { await rm.click(); await page.waitForTimeout(600); console.log('çıkınca', await info(), '| geri al', undo0, await page.getByRole('button', { name: /Undo|Put back|Bring/ }).count()) }
const u = page.getByRole('button', { name: /Undo|Put back|Bring/ }).first()
if (await u.count()) { r = await film(page, speed, { k: 10, name: 'geri-al', cols: 7, w: 176, clip: { x: 0, y: 0, width: 390, height: 230 }, at: [0, 40, 80, 130, 190, 260, 400], action: () => u.click() }); console.log('geri alındı', await info()) }
await browser.close()
