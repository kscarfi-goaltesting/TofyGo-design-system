import { open, ready, story, DIR } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const { browser, context } = await open({ viewport: { width: 390, height: 640 }, deviceScaleFactor: 2 })
const { page, speed } = await slowPage(context)
const B = (n) => page.getByRole('button', { name: n, exact: true }).first()
for (const kit of ['storybook', 'native']) {
  await ready(page, story('text-field--checking', 'theme:light', kit)); await page.waitForTimeout(400)
  const y = () => page.evaluate(() => { const b = [...document.querySelectorAll('#storybook-root button')].find((x) => x.innerText.trim() === 'Check'); return Math.round(b.getBoundingClientRect().top) })
  const y0 = await y()
  const r = await film(page, speed, { k: 14, name: `ileti-gelir-${kit}`, cols: 5, w: 252, clip: { x: 0, y: 0, width: 390, height: 230 }, at: [2, 25, 50, 110, 260], action: () => B('Check').click() })
  const y1 = await y(); await page.waitForTimeout(300)
  await page.locator('#storybook-root input').first().fill('ada@example.com'); await page.waitForTimeout(500); const y2 = await y()
  await B('Check').click(); await page.waitForTimeout(600)
  console.log(kit, r.map((x) => x.t).join(','), 'buton y', y0, '->', y1, 'yazınca', y2, 'yeniden denetleyince', await y())
}
await browser.close()
