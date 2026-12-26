import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
await p.goto('http://127.0.0.1:6022/TofyGo-design-system/native/iframe.html?id=swipe-actions--overview&viewMode=story');
await p.waitForTimeout(1500);
console.log(await p.evaluate(() => [innerWidth, document.documentElement.scrollWidth, ...[...document.querySelectorAll('button')].filter((e) => /Delete|Sil/.test(e.textContent)).map((e) => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width]; })].join(' | ')));
await b.close();
