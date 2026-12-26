import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto('http://127.0.0.1:6007/iframe.html?id=heading--overview&viewMode=story');
await page.waitForTimeout(6000);
console.log(await page.evaluate(() => [...document.querySelectorAll('[role=heading]')].filter((n) => n.checkVisibility()).slice(0, 3).map((h) => [h.getAttribute('style'), getComputedStyle(h).textWrap, Object.entries(h).filter(([k]) => k.startsWith('__reactProps')).map(([, v]) => JSON.stringify(v.style))])));
await browser.close();
