import { open, ready, story, DIR } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const { browser, context } = await open({ viewport: { width: 390, height: 520 }, hasTouch: false })
const { page, speed } = await slowPage(context)
const info = () => page.evaluate(() => [...document.querySelectorAll('[role=button],button')].filter((b) => b.getBoundingClientRect().width && !b.closest('.sb-wrapper')).map((b) => { const r = b.getBoundingClientRect(); return `${(b.ariaLabel || b.innerText).replace(/\n/g, ' ').slice(0, 34)} @${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}` }).join(' | '))
await ready(page, story('swipe-actions--default', 'theme:light', 'native')); console.log(await info())
console.log(await page.evaluate(() => document.querySelector('#storybook-root').innerText.replace(/\n+/g, ' / ')))
await page.screenshot({ path: `${DIR}/_sw0.png` })
const row = await page.evaluate(() => { const e = [...document.querySelectorAll('#storybook-root *')].filter((x) => x.children.length === 0 && /Deniz|Ada|Can/.test(x.textContent)).map((x) => { const r = x.getBoundingClientRect(); return [x.textContent, r.x, r.y, r.width, r.height] }); return e })
console.log(JSON.stringify(row))
const y = row[0][2] + row[0][4] / 2
await page.mouse.move(330, y); await page.mouse.down(); for (let i = 1; i <= 12; i++) { await page.mouse.move(330 - i * 16, y); await page.waitForTimeout(16) } await page.mouse.up(); await page.waitForTimeout(700)
await page.screenshot({ path: `${DIR}/_sw1.png` }); console.log('kaydırınca', await info())
await browser.close()
