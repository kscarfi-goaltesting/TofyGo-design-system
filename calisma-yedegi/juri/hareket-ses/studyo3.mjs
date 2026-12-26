import { open, doc, DIR, over } from './ortak.mjs'
const { browser, context } = await open({ viewport: { width: 1280, height: 800 } })
const page = await context.newPage()
const wait = async () => { for (let k = 0; k < 50; k++) { await page.waitForTimeout(100); const t = await page.evaluate(() => document.querySelector('.doc-studio__main').innerText); if (!/Ölçülüyor/.test(t)) return } }
for (const m of ['switch-on', 'object-found', 'city-done', 'hold']) {
  await page.goto('about:blank')
  await page.goto(doc('temel-ses--belge') + '#studyo=' + m, { waitUntil: 'load' })
  await page.waitForTimeout(1200)
  await wait()
  await page.evaluate(() => { const r = document.querySelector('.doc-studio__stage').getBoundingClientRect(); window.scrollBy(0, r.top - 60) })
  await page.waitForTimeout(500)
  console.log(m, await page.evaluate(() => document.querySelector('.doc-studio__head').innerText.replace(/\n+/g, ' ') + ' secili=' + document.querySelector('.doc-studio__rail [aria-selected=true]')?.dataset.moment))
  await page.screenshot({ path: `${DIR}/studyo-${m}.png`, clip: { x: 20, y: 0, width: 960, height: 800 } })
}
await browser.close()
