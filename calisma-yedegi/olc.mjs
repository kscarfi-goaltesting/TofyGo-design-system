import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })).newPage();
await page.goto(process.argv[2]);
await page.waitForSelector(process.argv[3]);
await page.waitForTimeout(800);
console.log(JSON.stringify(await page.evaluate((selector) => { const out = []; for (let e = document.querySelector(selector); e && e.id !== 'storybook-root'; e = e.parentElement) { const c = getComputedStyle(e); const r = e.getBoundingClientRect(); out.push([e.className, c.display, Math.round(r.width) + 'x' + Math.round(r.height), c.containerType, c.getPropertyValue('--tg-celebration-stamp') || c.getPropertyValue('--ds-celebration-stamp'), c.getPropertyValue('--tg-celebration-tallest') || c.getPropertyValue('--ds-celebration-tallest')]); } return out; }, process.argv[3]), null, 1));
await browser.close();
