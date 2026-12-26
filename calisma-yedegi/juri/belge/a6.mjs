import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const c = await ctx(b, w, h);
    const p = await c.newPage();
    const errs = [];
    p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 200)));
    let bytes = 0, n = 0;
    p.on('response', async (r) => { n++; try { const l = +(r.headers()['content-length'] || 0); bytes += l; } catch {} });
    const t = Date.now();
    await p.goto(B + '/storybook/', { waitUntil: 'load' });
    const tl = Date.now() - t;
    for (const s of [300, 1000, 2500, 5000]) { await sleep(s === 300 ? 300 : s === 1000 ? 700 : s === 2500 ? 1500 : 2500); await p.screenshot({ path: `${OUT}/sb-ilk-${w}-t${s}.png` }); }
    console.log(w, 'load', tl, 'istek', n, 'KB', Math.round(bytes / 1024), p.url(), errs);
    await c.close();
  }
} finally { await b.close(); }
