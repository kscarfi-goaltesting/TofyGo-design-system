import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1280, height: 1000 }, deviceScaleFactor: 2 });
await p.goto('http://127.0.0.1:6006/iframe.html?viewMode=docs&id=button--belge&globals=platform:native;theme:dark'); await p.waitForTimeout(6000);
const box = await p.locator('.doc-phone').first().boundingBox();
await p.screenshot({ path: process.argv[2], clip: { x: box.x + box.width / 2 - 215, y: box.y, width: 430, height: 160 } });
await b.close();
