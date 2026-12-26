import { open, ready, story, DIR } from './ortak.mjs'
const { browser, context } = await open()
const page = await context.newPage()
page.on('console', m => { if (m.type() === 'error') console.log('ERR', m.text().slice(0,200)) })
const t = Date.now()
for (const id of ['ekranlar-karsilama--default','ekranlar-soru--default','ekranlar-cevap--default','ekranlar-konusma--default','ekranlar-gun-sonu--default','ekranlar-pasaport--default','ekranlar-ayarlar--default']) {
  await ready(page, story(id))
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${DIR}/ilk-${id.replace('ekranlar-','').replace('--default','')}.png` })
  console.log(id, Date.now() - t)
}
await browser.close()
