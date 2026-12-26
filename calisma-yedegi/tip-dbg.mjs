import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 700, height: 500 } });
p.on('console', (m) => m.text().startsWith('@@') && console.log(m.text()));
await p.goto('http://127.0.0.1:6006/iframe.html?id=tooltip--on-button&viewMode=story');
const btn = p.getByRole('button', { name: 'Print' }); await btn.waitFor({ timeout: 9000 });
await p.evaluate(() => { for (const t of ['pointerover', 'pointerout', 'scroll', 'pointerdown', 'keydown']) document.addEventListener(t, (e) => console.log('@@', t, e.pointerType, (e.target.className?.baseVal ?? e.target.className ?? e.target.nodeName)?.slice?.(0, 40), Math.round(performance.now())), true); });
await btn.hover();
await p.getByRole('tooltip').waitFor({ timeout: 4000 });
console.log(JSON.stringify(await p.getByRole('tooltip').boundingBox()), JSON.stringify(await btn.boundingBox()));
await p.getByRole('tooltip').hover();
for (let i = 0; i < 6; i++) { await p.waitForTimeout(150); console.log('balon', await p.getByRole('tooltip').count()); }
await b.close();
