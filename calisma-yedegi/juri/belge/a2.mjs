import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const [url, name, w, h, dark, max] = process.argv.slice(2);
const b = await launch();
try {
  const c = await ctx(b, +w, +h, { dark: dark === '1' });
  const p = await c.newPage();
  const errs = [];
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 200)));
  p.on('response', (r) => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()));
  await p.goto(url.startsWith('http') ? url : B + url, { waitUntil: 'load' });
  await sleep(1200);
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  const n = Math.min(+(max || 20), Math.ceil(H / +h));
  for (let i = 0; i < n; i++) {
    await p.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), i * (+h - 72));
    await sleep(700);
    await p.screenshot({ path: `${OUT}/${name}-${w}${dark === '1' ? '-koyu' : ''}-${String(i).padStart(2, '0')}.png` });
  }
  console.log(name, w, 'H', H, 'sw', await p.evaluate(() => document.documentElement.scrollWidth), 'shots', n, errs);
} finally { await b.close(); }
