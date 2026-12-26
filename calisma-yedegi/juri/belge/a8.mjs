// on iki bileşen: ilk ekran, bölümler, yükseklik
import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const ids = process.argv[2].split(',');
const ws = (process.argv[3] || '1280,390').split(',').map(Number);
const b = await launch();
try {
  for (const w of ws) {
    const h = w === 390 ? 844 : 800;
    const c = await ctx(b, w, h);
    for (const id of ids) {
      const p = await c.newPage();
      const errs = [];
      p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 160)));
      p.on('pageerror', (e) => errs.push('PE ' + String(e).slice(0, 160)));
      p.on('response', (r) => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()));
      const t = Date.now();
      await p.goto(`${B}/storybook/iframe.html?id=${id}--belge&viewMode=docs`, { waitUntil: 'load' });
      await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetParent), null, { timeout: 15000 }).catch(() => errs.push('h1 yok'));
      await sleep(1300);
      await p.screenshot({ path: `${OUT}/ilk-${id}-${w}.png` });
      const r = await p.evaluate(() => {
        const hs = [...document.querySelectorAll('h1,h2')].filter((x) => x.offsetParent).map((x) => x.textContent.trim() + '@' + Math.round(x.getBoundingClientRect().top));
        const links = [...document.querySelectorAll('nav a')].map((a) => a.textContent.trim());
        return { H: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth, hs, nav: links.slice(0, 14) };
      });
      console.log(id, w, 'H', r.H, 'sw', r.sw, Date.now() - t, 'ms', errs, '\n   ', r.hs.join(' | '));
      await p.close();
    }
    await c.close();
  }
} finally { await b.close(); }
