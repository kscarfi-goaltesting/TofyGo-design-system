import { open, ready, story, DIR } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const { browser, context } = await open({ viewport: { width: 390, height: 700 } })
const { page, speed } = await slowPage(context)
await ready(page, story('file-upload--default'))
const inp = page.locator('#storybook-root input[type=file]')
const mk = (n) => ({ name: n, mimeType: 'text/csv', buffer: Buffer.from('a,b\n1,2\n') })
const st = () => page.evaluate(() => [...document.querySelectorAll('#storybook-root button')].map((b) => (b.ariaLabel || b.innerText).replace(/\n/g, ' ')).join(' | ') + ' || ' + document.querySelector('#storybook-root').innerText.replace(/\n+/g, ' / ').slice(0, 260))
console.log('başta', await st())
await inp.setInputFiles([mk('grade-3.csv'), mk('grade-4.csv'), mk('grade-5.csv')]).catch(async () => { await inp.setInputFiles([mk('grade-3.csv')]) }); await page.waitForTimeout(900)
console.log('eklendi', await st())
const rm = page.getByRole('button', { name: /^Remove/ }).first()
if (await rm.count()) { const r = await film(page, speed, { k: 10, name: 'dosya-cikar', cols: 7, w: 176, clip: { x: 0, y: 0, width: 390, height: 560 }, at: [0, 30, 70, 120, 180, 260, 400], action: () => rm.click() }); console.log(r.map((x) => x.t).join(',')); await page.waitForTimeout(600); console.log('çıktı', await st()) }
// with-files hikâyesinin kaynağı: denetimli mi?
await browser.close()
