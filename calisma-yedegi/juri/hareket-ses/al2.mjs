import { open, ready, story, DIR } from './ortak.mjs'
const { browser, context } = await open({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 })
const page = await context.newPage()
await ready(page, story('ekranlar-karsilama--default')); await page.waitForTimeout(3200)
await page.screenshot({ path: `${DIR}/_p-kars.png` })
await page.screenshot({ path: `${DIR}/pasaport-yakin.png`, clip: { x: 60, y: 480, width: 300, height: 260 } })
await page.getByRole('button', { name: 'Open it' }).click(); await page.waitForTimeout(1000)
await page.screenshot({ path: `${DIR}/_p-nereye.png` })
await browser.close()
