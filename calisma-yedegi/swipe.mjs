import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
await p.goto('http://127.0.0.1:6022/TofyGo-design-system/native/iframe.html?id=swipe-actions--overview&viewMode=story');
await p.waitForTimeout(1500);
console.log(await p.evaluate(() => [...document.querySelectorAll('button,[role=button]')].map((e) => { const r = e.getBoundingClientRect(); const h = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return [e.textContent.slice(0, 20), Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height), h?.tagName, h?.textContent.slice(0, 20), h && (e.contains(h) || h.contains(e))].join(' | '); }).join('\n')));
await p.screenshot({ path: '/tmp/claude-0/s/845220281294/scratchpad/swipe.png' });
await b.close();
