import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto('http://127.0.0.1:6007/iframe.html?id=ekranlar-karsilama--default&viewMode=story');
await page.getByRole('button', { name: 'Open it' }).click({ timeout: 40000 });
await page.getByRole('button', { name: 'London' }).click();
await page.waitForTimeout(1500);
console.log(await page.evaluate(() => { const h = [...document.querySelectorAll('[role=heading],h1,h2')].filter((n) => n.checkVisibility()).at(-1); const s = getComputedStyle(h); return [h.outerHTML.slice(0, 500), s.textWrap, s.whiteSpace, s.textWrapMode, s.textWrapStyle]; }));
await browser.close();
