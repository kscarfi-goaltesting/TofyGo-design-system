import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1280, height: 844 } });
await p.goto('http://127.0.0.1:6022/TofyGo-design-system/native/iframe.html?id=swipe-actions--overview&viewMode=story');
await p.waitForTimeout(1200);
const look = () => p.evaluate(() => [innerWidth, ...[...document.querySelectorAll('button')].filter((e) => /Delete|Sil/.test(e.textContent)).map((e) => { const r = e.getBoundingClientRect(); const h = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), h?.textContent.slice(0, 12)]; })].join(' | '));
console.log('1280', await look());
await p.screenshot({ path: '/tmp/claude-0/s/845220281294/scratchpad/swipe-1280.png' });
await p.setViewportSize({ width: 390, height: 844 });
for (const t of [30, 100, 300, 1000]) { await p.waitForTimeout(t); console.log('390 +' + t, await look()); }
await p.screenshot({ path: '/tmp/claude-0/s/845220281294/scratchpad/swipe-390.png' });
await b.close();
