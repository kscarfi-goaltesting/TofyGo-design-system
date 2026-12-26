import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto('http://127.0.0.1:6006/?path=/docs/button--belge', { waitUntil: 'load' });
await p.waitForTimeout(9000);
console.log(await p.title());
await p.screenshot({ path: 'tasarim/kabuk.png' });
await b.close();
