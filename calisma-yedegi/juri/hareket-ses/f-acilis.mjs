import { open, story } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const [,, kit = 'storybook', id = 'app-opening--default', K = '8', name = 'acilis', times = '0,80,160,240,320,400,480,560,640,740,860,980,1100,1250,1450,1800', w = '390', h = '844', g = 'theme:light', cols = '8', thumb = '154'] = process.argv
const { browser, context } = await open({ viewport: { width: +w, height: +h } })
const { page, cdp, speed } = await slowPage(context)
await page.addInitScript((k) => { window.__setSlow(k); const o = new MutationObserver(() => { if (document.querySelector('#storybook-root > *')) { window.__born = window.__vnow(); o.disconnect() } }); o.observe(document, { childList: true, subtree: true }) }, +K)
await cdp.send('Animation.setPlaybackRate', { playbackRate: 1 / +K })
await page.goto(story(id, g, kit), { waitUntil: 'commit' })
await page.waitForFunction(() => window.__born)
console.log('doğduğu an', await page.evaluate(() => Math.round(window.__born)), 'şimdi', await page.evaluate(() => Math.round(window.__vnow())))
const late = await page.evaluate(() => window.__vnow() - window.__born)
const r = await film(page, async () => {}, { k: +K, name: `${name}-${kit}`, cols: +cols, w: +thumb, at: times.split(',').map((x) => Math.max(0, +x - late)), action: null })
console.log('etiketlere eklenecek gecikme', Math.round(late), r.map((x) => x.t).join(','))
await browser.close()
