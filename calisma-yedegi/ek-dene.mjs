import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
for (const base of process.argv.slice(2)) { await p.goto(`${base}/iframe.html?id=ekranlar-soru--default&viewMode=story`); await p.waitForTimeout(1500); console.log(base, (await p.locator('body').innerText()).slice(0, 60).replaceAll('\n', ' ')); }
await b.close();
