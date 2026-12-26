import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const width of [800, 358]) { const p = await b.newPage({ viewport: { width, height: 700 }, reducedMotion: 'reduce' }); p.on('console', (m) => m.type() === 'error' && console.log(m.text()));
await p.goto('http://127.0.0.1:6018/iframe.html?id=city-window--default&viewMode=story&globals=theme:light;motion:reduce'); 
for (const t of [500, 1000, 2500, 5000]) { await p.waitForTimeout(t); console.log(width, t, await p.evaluate(() => document.querySelectorAll('.tg-city-window__toe').length)); } }
await b.close();
