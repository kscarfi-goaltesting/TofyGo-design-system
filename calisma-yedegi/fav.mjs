import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage(); p.on('response', (r) => r.status() >= 400 && console.log(r.status(), r.url()));
await p.goto('http://localhost:6071/'); await p.waitForTimeout(3000); await b.close();
