// docs sayfası: yönetici içinde ilk ekran + iframe boyunca kaydırma
import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const [id, ws, max, dark] = process.argv.slice(2);
const b = await launch();
try {
  for (const w of (ws || '1280,390').split(',').map(Number)) {
    const h = w === 390 ? 844 : w === 820 ? 1180 : 800;
    const c = await ctx(b, w, h, { dark: dark === '1' });
    const p = await c.newPage();
    const errs = [];
    p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 200)));
    p.on('response', (r) => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()));
    const g = dark === '1' ? '&globals=theme:dark' : '';
    await p.goto(`${B}/storybook/iframe.html?id=${id}&viewMode=docs${g}`, { waitUntil: 'load' });
    await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetParent), null, { timeout: 15000 }).catch(() => {});
    await sleep(1500);
    const info = async () => p.evaluate(() => ({ H: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth, h: [...document.querySelectorAll('h1,h2')].map((x) => x.textContent.trim() + '@' + Math.round(x.getBoundingClientRect().top + scrollY)) }));
    let i0 = await info();
    const n = Math.min(+(max || 20), Math.ceil(i0.H / (h - 60)));
    for (let i = 0; i < n; i++) {
      await p.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), i * (h - 60)); await sleep(i < 2 ? 700 : 450);
      await p.screenshot({ path: `${OUT}/d-${id}-${w}${dark === '1' ? '-koyu' : ''}-${String(i).padStart(2, '0')}.png` });
    }
    const i1 = await info();
    console.log(id, w, 'H', i0.H, '->', i1.H, 'sw', i1.sw, 'n', n, errs, '\n', i1.h.join(' | '));
    await c.close();
  }
} finally { await b.close(); }
