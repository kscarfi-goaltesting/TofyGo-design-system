import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  for (const [w, h, dark] of [[1280, 800, false], [390, 844, false], [1280, 800, true]]) {
    const c = await ctx(b, w, h, { dark });
    const p = await c.newPage();
    const errs = [];
    p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    p.on('requestfailed', (r) => errs.push('FAILED ' + r.url()));
    p.on('response', (r) => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()));
    const t = Date.now();
    await p.goto(B + '/', { waitUntil: 'load' });
    console.log(w, dark, 'load', Date.now() - t);
    for (const d of [100, 400, 900, 2000]) {
      await sleep(d === 100 ? 100 : d === 400 ? 300 : d === 900 ? 500 : 1100);
      await p.screenshot({ path: `${OUT}/kitap-ana-${w}${dark ? '-koyu' : ''}-t${d}.png` });
    }
    console.log(await p.evaluate(() => ({ h: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth, title: document.title })));
    console.log(errs);
    await c.close();
  }
} finally { await b.close(); }
