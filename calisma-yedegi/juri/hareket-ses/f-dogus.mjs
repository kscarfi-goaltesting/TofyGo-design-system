// Doğuştan film: f-dogus.mjs kit id name k w h cols thumb times [clipH] [globals]
import { open, story } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const [,, kit, id, name, k, w, h, cols, thumb, times, clipH = '', g = 'theme:light'] = process.argv
const { browser, context } = await open({ viewport: { width: +w, height: +h } })
const { page, cdp } = await slowPage(context)
await page.addInitScript((k) => { window.__setSlow(k); const o = new MutationObserver(() => { if (document.querySelector('#storybook-root > *')) { window.__born = window.__vnow(); o.disconnect() } }); o.observe(document, { childList: true, subtree: true }) }, +k)
await cdp.send('Animation.setPlaybackRate', { playbackRate: 1 / +k })
await page.goto(story(id, g, kit), { waitUntil: 'commit' }); await page.waitForFunction(() => window.__born)
const late = await page.evaluate(() => window.__vnow() - window.__born)
const r = await film(page, async () => {}, { k: +k, name, cols: +cols, w: +thumb, at: times.split(',').map((x) => Math.max(0, +x - late)), clip: { x: 0, y: 0, width: +w, height: +(clipH || h) } })
console.log(name, 'gecikme', Math.round(late), r.map((x) => x.t).join(','))
await browser.close()
