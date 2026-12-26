import { open, ready, story, DIR } from './ortak.mjs'
const { browser, context } = await open()
const page = await context.newPage()
await ready(page, story('spell-row--default'))
const dump = () => page.evaluate(() => [...document.querySelectorAll('#storybook-root button.ds-letter')].map((b) => `${b.dataset.status || '-'}:${b.innerText || '_'}${b.getAttribute('aria-disabled') === 'true' ? '*' : ''}`).join(' '))
console.log('0', await dump())
for (const c of ['b', 'r', 'e', 'a', 'd']) {
  const l = page.locator(`#storybook-root button.ds-letter:not([aria-disabled=true])`).filter({ hasText: new RegExp(`^${c}$`) })
  console.log(c, 'aday', await l.count())
  if (await l.count()) await l.first().click()
  await page.waitForTimeout(500); console.log('  ', await dump())
}
await page.waitForTimeout(800); await page.screenshot({ path: `${DIR}/harf-son.png`, clip: { x: 0, y: 0, width: 390, height: 420 } })
await browser.close()
