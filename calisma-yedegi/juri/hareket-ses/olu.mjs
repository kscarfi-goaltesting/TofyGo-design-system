import { open, ready, story, DIR, over } from './ortak.mjs'
const kit = process.argv[2]
const { browser, context } = await open()
const page = await context.newPage()
const txt = () => page.evaluate(() => document.querySelector('#storybook-root').innerText.replace(/\n+/g, ' / ').slice(0, 400))
const T = async (id, re, note) => {
  await ready(page, story(id, 'theme:light', kit)); await page.waitForTimeout(400)
  const list = await page.evaluate(() => [...document.querySelectorAll('#storybook-root button')].map((b) => (b.ariaLabel || b.innerText).replace(/\n/g, ' ').slice(0, 40)))
  const a = await txt(); const b = page.getByRole('button', { name: re }).first()
  if (!(await b.count())) { console.log(id, 'buton yok', JSON.stringify(list)); return }
  await b.click({ timeout: 2500 }).catch((e) => console.log('tık', String(e).slice(0, 80))); await page.waitForTimeout(1600)
  const c = await txt(); console.log(`${id} [${re}] ${a === c ? 'DEĞİŞMEDİ' : 'değişti'}\n   önce: ${a.slice(0, 170)}\n   sonra: ${c.slice(0, 170)}`)
}
for (const [id, re] of [['file-upload--with-files', /Remove/], ['file-upload--with-files', /Try again/], ['chip--removable', /Remove/], ['toast--default', /Close|Dismiss/], ['toast--default', /Undo/], ['banner--default', /Close|Dismiss/], ['tag-input--default', /Remove/]]) { if (over()) break; await T(id, re).catch((e) => console.log(id, 'HATA', String(e).slice(0, 100))) }
await browser.close()
