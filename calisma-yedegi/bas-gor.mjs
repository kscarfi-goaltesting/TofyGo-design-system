// Native önizlemede bileşenleri içeriğine göre daralan kapta çizer: node bas-gor.mjs çıktı.png id…   (SITE ortamı)
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';
const [out, platform, ...ids] = process.argv.slice(2);
const site = process.env.SITE.replace(/\/$/, '');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const shots = []; const queue = [...ids];
await Promise.all([0, 1, 2, 3].map(async () => { for (let id; (id = queue.shift()); ) {
  const c = await b.newContext({ viewport: { width: 430, height: 420 }, reducedMotion: 'reduce' }); const p = await c.newPage();
  await p.goto(`${site}/${platform === 'web' ? 'storybook' : 'native'}/iframe.html?id=${id}--default&viewMode=story&globals=theme:light`, { waitUntil: 'load', timeout: 60000 });
  await p.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount, null, { timeout: 60000 });
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.evaluate((name) => {
    const root = document.querySelector('#storybook-root');
    let el = root.querySelector(`.ds-${name}`);
    if (!el) { // native: tek çocuklu kutuları in, bileşenin kendi kutusu dallanan ilk kutudur
      el = root; while (el.children.length === 1 && el.firstElementChild.children.length) el = el.firstElementChild;
    }
    const holder = el.parentElement;
    holder.style.cssText += ';display:flex !important;flex-direction:column !important;align-items:flex-start !important';
    el.style.outline = '1px dashed #c39';
  }, id);
  await p.waitForTimeout(500);
  shots.push([id, (await p.screenshot()).toString('base64')]); await c.close();
} }));
const p = await b.newPage({ viewport: { width: 1320, height: 400 } });
shots.sort((x, y) => ids.indexOf(x[0]) - ids.indexOf(y[0]));
await p.setContent(`<body style="margin:0;background:#888;font:12px sans-serif;color:#fff;display:flex;flex-wrap:wrap;gap:8px">${shots.map(([n, s]) => `<div>${n}<br><img width=430 src="data:image/png;base64,${s}"></div>`).join('')}</body>`);
await p.waitForTimeout(300); await p.screenshot({ path: out, fullPage: true }); await b.close();
