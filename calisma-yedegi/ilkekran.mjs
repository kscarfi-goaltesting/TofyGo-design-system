import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
await p.goto(`http://127.0.0.1:6052/TofyGo-design-system/storybook/iframe.html?id=${process.argv[2]}--belge&viewMode=story`, { waitUntil: 'networkidle' });
await p.waitForTimeout(1500);
await p.screenshot({ path: process.argv[3] });
await b.close();
