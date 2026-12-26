import { open, doc, DIR } from './ortak.mjs'
const { browser, context } = await open({ viewport: { width: 1280, height: 800 } })
const page = await context.newPage()
await page.goto(doc('temel-ikonlar--belge'), { waitUntil: 'load' }); await page.waitForTimeout(2500)
await page.evaluate(() => scrollTo(0, 360)); await page.waitForTimeout(600)
await page.screenshot({ path: `${DIR}/ikonlar-bul.png` })
console.log(await page.evaluate(() => [...document.querySelectorAll('button, [role=tab], select, input')].filter((b) => { const r = b.getBoundingClientRect(); return r.width && r.top > 0 && r.top < 800 }).map((b) => (b.ariaLabel || b.innerText || b.placeholder || b.type || '').replace(/\n/g, ' ').slice(0, 22)).slice(0, 60).join(' | ')))
console.log(await page.evaluate(() => [...document.querySelectorAll('*')].filter((e) => e.children.length === 0 && /(hareket|oynat|canlan)/i.test(e.textContent) && !['STYLE', 'SCRIPT'].includes(e.tagName)).map((e) => e.tagName + ':' + e.textContent.trim().slice(0, 80) + ' y' + Math.round(e.getBoundingClientRect().top + scrollY)).slice(0, 20).join('\n')))
await browser.close()
