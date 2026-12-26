import { open, ready, story, DIR } from './ortak.mjs'
const { browser, context } = await open()
const page = await context.newPage()
for (const kit of ['storybook', 'native']) {
  await ready(page, story('ekranlar-pasaport--default', 'theme:light', kit)); await page.waitForTimeout(600)
  const st = () => page.evaluate(() => [...document.querySelectorAll('#storybook-root h1, #storybook-root [role=heading]')].map((h) => h.innerText).slice(0, 3).join(' / ') + ' || ' + [...document.querySelectorAll('#storybook-root button')].map((b) => b.innerText.replace(/\n/g, ' ') || b.ariaLabel).join(' | '))
  console.log(kit, '0', await st())
  for (let i = 1; i < 4; i++) { const b = page.getByRole('button', { name: /Open Tokyo/ }).first(); if (!(await b.count())) break; await b.click(); await page.waitForTimeout(900); console.log(kit, i, await st()) }
}
await browser.close()
