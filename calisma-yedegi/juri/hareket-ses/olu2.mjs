import { open, doc, DIR } from './ortak.mjs'
const { browser, context } = await open({ viewport: { width: 1280, height: 900 } })
const page = await context.newPage()
for (const [id, re] of [['toast', /^Close/], ['chip', /^Remove/], ['file-upload', /^(Remove|Try again)/]]) {
  await page.goto(doc(`${id}--belge`), { waitUntil: 'load' }); await page.waitForTimeout(2600)
  const info = await page.evaluate((src) => { const re = new RegExp(src); return [...document.querySelectorAll('button')].filter((b) => re.test(b.ariaLabel || b.innerText)).map((b) => { const r = b.getBoundingClientRect(); let h = b; let sec = ''; while (h && !sec) { let s = h.previousElementSibling; while (s && !sec) { const q = s.matches?.('h2,h3') ? s : s.querySelector?.('h2,h3'); if (q) sec = q.innerText; s = s.previousElementSibling } h = h.parentElement } return `${(b.ariaLabel || b.innerText).slice(0, 26)} y${Math.round(r.top + scrollY)} [${sec.replace(/\n/g, ' ').slice(0, 30)}] ${b.closest('[inert]') ? 'inert' : ''}${b.closest('[aria-hidden=true]') ? 'gizli' : ''}` }) }, re.source)
  console.log('==', id, info.length); console.log(info.slice(0, 10).join('\n'))
  await page.screenshot({ path: `${DIR}/_olu-${id}.png` })
}
await browser.close()
