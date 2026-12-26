import { open, ready, story, DIR } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const { browser, context } = await open({ viewport: { width: 390, height: 700 } })
const { page, speed } = await slowPage(context)
const info = () => page.evaluate(() => [...document.querySelectorAll('button')].filter((b) => b.getBoundingClientRect().width && !b.closest('.sb-wrapper')).map((b) => (b.ariaLabel || b.innerText).replace(/\n/g, ' ').slice(0, 30)).join(' | '))
await ready(page, story('toast--live')); console.log('toast--live', await info())
const first = page.locator('#storybook-root button').first(); await first.click(); await page.waitForTimeout(900); console.log('  basınca', await info())
await page.screenshot({ path: `${DIR}/_tl.png` })
const x = page.getByRole('button', { name: /Close|Bring it back|Undo|Put/ }).first(); if (await x.count()) { await x.click(); await page.waitForTimeout(700); console.log('  kapatınca/geri alınca', await info()) }
await ready(page, story('file-upload--uploading')); const inp = page.locator('#storybook-root input[type=file]')
const mk = (n) => ({ name: n, mimeType: 'text/csv', buffer: Buffer.from('a,b\n1,2\n') })
let r = await film(page, speed, { k: 8, name: 'dosya-ekle', cols: 7, w: 176, clip: { x: 0, y: 0, width: 390, height: 560 }, at: [0, 40, 80, 130, 190, 260, 400], action: () => inp.setInputFiles([mk('grade-3.csv'), mk('grade-4.csv')]).catch(() => inp.setInputFiles([mk('grade-3.csv')])) })
await page.waitForTimeout(400); console.log('file-upload--uploading', await info())
const rm = page.getByRole('button', { name: /^Remove/ }).first()
if (await rm.count()) { r = await film(page, speed, { k: 10, name: 'dosya-cikar', cols: 7, w: 176, clip: { x: 0, y: 0, width: 390, height: 560 }, at: [0, 40, 80, 130, 190, 260, 400], action: () => rm.click() }); console.log('  çıkınca', await info()) }
await browser.close()
