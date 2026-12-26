import { open, ready, story, over } from './ortak.mjs'
import { recorder, step } from './zipla.mjs'
const kit = process.argv[2] || 'storybook'
const only = process.argv.slice(3)
const { browser, context } = await open()
const page = await context.newPage(); await page.addInitScript(recorder)
const btn = (re) => page.getByRole('button', { name: re }).first()
const S = {
  'tag-input--filled': async () => {
    await step(page, 'ekle', async () => { const i = page.locator('#storybook-root input').last(); await i.click(); await i.fill('Colours'); await page.keyboard.press('Enter') })
    await step(page, 'ilkini çıkar', () => btn(/Remove Animals/).click())
    console.log('     geri al butonu:', await page.evaluate(() => [...document.querySelectorAll('button')].map((b) => b.innerText || b.ariaLabel).join('|')))
  },
  'file-upload--with-files': async () => { await step(page, 'ilk satırı sil', () => btn(/Remove grade-3/).click()) },
  'table--default': async () => { await step(page, 'sırala', () => btn(/Word list/).click(), 1300) },
  'process-frames--ordering': async () => { await step(page, 'ilk kareyi sona', () => page.getByRole('button', { name: /Move later/ }).first().click(), 1300) },
  'alert--live': async () => { await step(page, 'uyarı gelir', () => btn(/Save the word/).click()); await step(page, 'kapat', () => btn(/Close|Dismiss/).click()) },
  'banner--closable': async () => { await step(page, 'kapat', () => btn(/Close/).click()) },
  'action-bar--selecting': async () => { await step(page, 'seç', () => page.locator('#storybook-root input').first().click()); await step(page, 'seçimi kaldır', () => page.locator('#storybook-root input').first().click()) },
  'multi-select--default': async () => { console.log('     ', await page.evaluate(() => [...document.querySelectorAll('button')].map((b) => b.innerText || b.ariaLabel).join('|'))) },
}
for (const id of (only.length ? only : Object.keys(S))) {
  if (over()) { console.log('SURE', id); continue }
  console.log('##', kit, id)
  try { await ready(page, story(id, 'theme:light', kit)); await S[id]() } catch (e) { console.log('   HATA', String(e).slice(0, 200)) }
}
await browser.close()
