import { open, ready, story, DIR } from './ortak.mjs'
const { browser, context } = await open({ viewport: { width: 390, height: 844 } }); const page = await context.newPage()
await ready(page, story('offline-state--default')); await page.waitForTimeout(700)
console.log(JSON.stringify(await page.evaluate(() => { const q = (s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round) }; return { sahne: q('.ds-character-stage'), cizim: q('.ds-character-stage svg, .ds-character-stage img'), baslik: q('.ds-heading'), buton: q('#storybook-root .ds-button'), zemin: getComputedStyle(document.querySelector('.ds-surface')).backgroundColor, baslikYazi: getComputedStyle(document.querySelector('.ds-heading')).fontSize } })))
await page.setViewportSize({ width: 390, height: 844 }); await browser.close()
