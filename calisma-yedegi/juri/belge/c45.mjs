// node c45.mjs <bölüm> <genişlik> <yükseklik> <klasör> id...
import { mkdirSync } from 'node:fs';
import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const [sec, w, h, dir, ...ids] = process.argv.slice(2);
mkdirSync(`${OUT}/${dir}`, { recursive: true });
const b = await launch(); const t0 = Date.now();
try {
  const c = await ctx(b, +w, +h); c.setDefaultTimeout(6000); const p = await c.newPage();
  for (const id of ids) {
    if (Date.now() - t0 > 52000) { console.log('KALAN', ids.slice(ids.indexOf(id)).join(' ')); break; }
    try {
      await p.goto(`${B}/storybook/iframe.html?id=${id}--belge&viewMode=docs`, { waitUntil: 'load' });
      await p.waitForFunction((s) => [...document.querySelectorAll('h2')].some((x) => new RegExp('^' + s).test(x.textContent)), sec); await sleep(500);
      await p.evaluate((s) => { const e = [...document.querySelectorAll('h2')].find((x) => new RegExp('^' + s).test(x.textContent)); scrollTo({ top: e.getBoundingClientRect().top + scrollY - 60, behavior: 'instant' }); }, sec);
      await sleep(650); await p.screenshot({ path: `${OUT}/${dir}/${id}.png` });
    } catch (e) { console.log(id, 'HATA', String(e).slice(0, 80)); }
  }
} finally { await b.close(); }
