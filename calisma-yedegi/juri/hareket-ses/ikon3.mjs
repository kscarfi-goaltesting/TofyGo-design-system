import { open, ready, story, doc, DIR } from './ortak.mjs'
import { slowPage, film } from './film.mjs'
const { browser, context } = await open({ viewport: { width: 1280, height: 800 } })
const { page, speed } = await slowPage(context)
await page.goto(doc('temel-ikonlar--belge'), { waitUntil: 'load' }); await page.waitForTimeout(2500)
const h = page.getByRole('heading', { name: /küçük hareketi/ }); await h.scrollIntoViewIfNeeded(); await page.evaluate(() => { const e = [...document.querySelectorAll('h2')].find((x) => /küçük hareketi/.test(x.innerText)); scrollTo(0, e.getBoundingClientRect().top + scrollY - 20) }); await page.waitForTimeout(900)
await page.screenshot({ path: `${DIR}/ikonlar-hareket.png` })
const btns = await page.evaluate(() => { const e = [...document.querySelectorAll('h2')].find((x) => /küçük hareketi/.test(x.innerText)); const y = e.getBoundingClientRect().top; return [...document.querySelectorAll('button')].map((b) => [b, b.getBoundingClientRect()]).filter(([, r]) => r.top > y && r.top < y + 380 && r.width).map(([b, r]) => `${(b.ariaLabel || b.innerText).replace(/\n/g, ' ').slice(0, 24)} ${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)}`) })
console.log(btns.length, btns.join(' | '))
await browser.close()
