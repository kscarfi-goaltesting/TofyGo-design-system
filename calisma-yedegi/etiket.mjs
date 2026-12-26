import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1280, height: 1000 } });
await p.goto('http://127.0.0.1:6006/iframe.html?viewMode=docs&id=select--belge'); await p.locator('#parcalar').scrollIntoViewIfNeeded(); await p.waitForTimeout(2500);
console.log(await p.evaluate(() => document.querySelector('.doc-anatomy__stage .doc-live').innerHTML.slice(0, 900)));
await b.close();
