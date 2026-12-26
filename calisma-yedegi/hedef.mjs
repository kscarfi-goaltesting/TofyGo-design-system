import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 390, height: 900 } });
await p.goto('http://127.0.0.1:6006/iframe.html?id=list-item--overview&viewMode=story&globals=audience:adult', { waitUntil: 'load' });
await p.waitForSelector('.tg-list-item__row');
await p.waitForTimeout(500);
console.log(JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('button.tg-list-item__row')].filter((e) => e.offsetHeight < 48).map((e) => { e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); const cx = r.x + r.width / 2, cy = r.y + r.height / 2; const at = (y) => { const h = document.elementFromPoint(cx, y); return h && `${h.tagName}.${h.className}`.slice(0, 60); }; return { text: e.textContent, h: r.height, up: at(cy - 23), down: at(cy + 23), gapUp: at(r.top - 2), gapDown: at(r.bottom + 2) }; })), null, 1));
await b.close();
