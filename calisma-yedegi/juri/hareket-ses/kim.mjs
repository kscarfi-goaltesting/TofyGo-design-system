import { open, ready, story } from './ortak.mjs'
const { browser, context } = await open(); const page = await context.newPage()
for (const id of process.argv.slice(3)) { await ready(page, story(id, 'theme:light', process.argv[2])); await page.waitForTimeout(300); console.log(id, await page.evaluate(() => [...document.querySelectorAll('#storybook-root button, #storybook-root input, #storybook-root [role], #storybook-root a')].slice(0, 12).map((e) => `${e.tagName.toLowerCase()}[${e.getAttribute('role') || e.type || ''}] ${(e.ariaLabel || e.innerText || e.className || '').toString().replace(/\n/g, ' ').slice(0, 30)}`).join(' | '))) }
await browser.close()
