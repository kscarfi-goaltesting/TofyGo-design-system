import { open, ready, story, DIR } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const { browser, context } = await open({ viewport: { width: 390, height: 520 } })
const { page, speed } = await slowPage(context)
const st = () => page.evaluate(() => { const d = [...document.querySelectorAll('#storybook-root *')].find((x) => x.children.length === 0 && x.textContent === 'Deniz'); const open = [...document.querySelectorAll('*')].some((x) => x.children.length === 0 && /Actions for Deniz/.test(x.textContent) && x.getBoundingClientRect().width); return { satirX: d ? Math.round(d.getBoundingClientRect().x) : null, sayfa: open } })
for (const x0 of [345, 120, 250]) {
  await ready(page, story('swipe-actions--default', 'theme:light', 'native')); const y = 58
  await page.mouse.move(x0, y); await page.mouse.down(); for (let i = 1; i <= 12; i++) { await page.mouse.move(x0 - i * 9, y); await page.waitForTimeout(16) } await page.mouse.up(); await page.waitForTimeout(700)
  console.log('fare', x0, JSON.stringify(await st()))
}
await browser.close()
const b2 = await open({ viewport: { width: 390, height: 520 }, hasTouch: true, isMobile: true }); const p2 = await b2.context.newPage(); const cdp = await b2.context.newCDPSession(p2)
const st2 = () => p2.evaluate(() => { const d = [...document.querySelectorAll('#storybook-root *')].find((x) => x.children.length === 0 && x.textContent === 'Deniz'); const open = [...document.querySelectorAll('*')].some((x) => x.children.length === 0 && /Actions for Deniz/.test(x.textContent) && x.getBoundingClientRect().width); return { satirX: d ? Math.round(d.getBoundingClientRect().x) : null, sayfa: open } })
for (const x0 of [345, 120]) {
  await ready(p2, story('swipe-actions--default', 'theme:light', 'native')); const y = 58
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x0, y }] }); for (let i = 1; i <= 12; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 - i * 9, y }] }); await p2.waitForTimeout(16) } await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p2.waitForTimeout(700)
  console.log('parmak', x0, JSON.stringify(await st2()))
}
await b2.browser.close()
