import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const seen = [];
page.on('response', async (r) => { if (/react-native\.tsx|Heading\.tsx/.test(r.url())) seen.push([r.url(), r.status(), r.fromServiceWorker(), (await r.text().catch(() => '')).includes('balance')]); });
await page.goto('http://127.0.0.1:6007/iframe.html?id=heading--overview&viewMode=story');
await page.waitForTimeout(6000);
console.log(seen);
await browser.close();
