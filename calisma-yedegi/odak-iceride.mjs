import { createRequire } from 'node:module'; const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] }); const p = await b.newPage({ viewport: { width: 1280, height: 1000 } });
await p.goto('http://127.0.0.1:6006/iframe.html?id=ekranlar-soru--belge&viewMode=docs'); const f = p.frameLocator('.doc-screens iframe').first(); await f.getByRole('radio').first().waitFor({ timeout: 30000 });
console.log('açılışta', await p.evaluate(() => document.activeElement?.tagName)); const frame = p.frames().find((x) => x.url().includes('ekranlar-soru--') && x.url().includes('viewMode=story'));
await f.getByRole('radio').first().click(); await p.waitForTimeout(300); const check = f.getByRole('button', { name: 'Check' }); if (await check.count()) await check.click(); await p.waitForTimeout(1200);
console.log('cevaptan sonra çerçevede', await frame.evaluate(() => document.activeElement?.className + ' | ' + document.activeElement?.textContent?.slice(0, 30)));
await b.close();
