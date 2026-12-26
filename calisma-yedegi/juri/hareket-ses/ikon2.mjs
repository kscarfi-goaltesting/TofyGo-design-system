import { open, ready, story, doc, DIR } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const { browser, context } = await open({ viewport: { width: 1280, height: 800 } })
const { page, speed } = await slowPage(context)
await ready(page, story('icon--playing')); await page.waitForTimeout(600)
await page.screenshot({ path: `${DIR}/ikon-playing.png`, clip: { x: 0, y: 0, width: 1000, height: 300 } })
console.log(await page.evaluate(() => document.querySelector('#storybook-root').innerHTML.slice(0, 500)))
await page.goto(doc('temel-ikonlar--belge'), { waitUntil: 'load' }); await page.waitForTimeout(2500)
console.log('yükseklik', await page.evaluate(() => document.documentElement.scrollHeight))
console.log(await page.evaluate(() => [...document.querySelectorAll('h1,h2,h3')].map((h) => `${h.tagName} ${h.innerText.slice(0, 50)} y${Math.round(h.getBoundingClientRect().top + scrollY)}`).slice(0, 30).join('\n')))
await page.screenshot({ path: `${DIR}/ikonlar-1.png` })
await browser.close()
