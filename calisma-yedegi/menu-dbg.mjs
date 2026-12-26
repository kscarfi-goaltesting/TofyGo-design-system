import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1024, height: 768 } });
p.on('console', (m) => m.type() !== 'debug' && console.log('konsol:', m.text().slice(0, 300)));
await p.goto('http://127.0.0.1:6006/iframe.html?id=dropdown-menu--choices&viewMode=story&globals=audience:adult');
await p.getByRole('button', { name: 'View' }).click();
for (let i = 0; i < 6; i++) {
  await p.waitForTimeout(120);
  console.log(await p.evaluate(() => { const o = document.querySelector('.tg-overlay'); if (!o) return 'yok'; const r = (e) => { const x = e.getBoundingClientRect(); return [x.x, x.y, x.width, x.height].map(Math.round).join(); }; const i = o.querySelector('[role=menuitemcheckbox]'); const c = i.getBoundingClientRect(); const hit = document.elementFromPoint(c.x + c.width / 2, c.y + c.height / 2); return JSON.stringify({ kok: r(o), panel: r(o.querySelector('.tg-overlay__panel')), satir: r(i), hit: hit?.className, attr: [...o.attributes].map((a) => a.name + '=' + a.value.slice(0, 60)).join(' '), active: document.activeElement?.outerHTML.slice(0, 120) }); }));
}
await p.getByRole('menuitemcheckbox', { name: 'Names' }).click({ timeout: 3000 }).then(() => console.log('tık oldu'), (e) => console.log(e.message.slice(0, 600)));
await b.close();
