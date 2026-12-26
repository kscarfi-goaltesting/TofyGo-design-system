// "Tek bakışta" bölümünü bileşen bileşen çeker
import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const ids = process.argv.slice(2);
const b = await launch();
const t0 = Date.now();
try {
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(6000); const p = await c.newPage();
  for (const id of ids) {
    if (Date.now() - t0 > 52000) { console.log('KALAN', ids.slice(ids.indexOf(id)).join(' ')); break; }
    try {
      await p.goto(`${B}/storybook/iframe.html?id=${id}--belge&viewMode=docs`, { waitUntil: 'load' });
      await p.waitForFunction(() => [...document.querySelectorAll('h2')].some((x) => /^Tek bakışta/.test(x.textContent))); await sleep(500);
      const r = await p.evaluate(() => { const e = [...document.querySelectorAll('h2')].find((x) => /^Tek bakışta/.test(x.textContent)); const n = [...document.querySelectorAll('h2')].find((x) => /^Doğru ve yanlış/.test(x.textContent)); const y = e.getBoundingClientRect().top + scrollY; scrollTo({ top: y - 70, behavior: 'instant' }); return [y, n ? n.getBoundingClientRect().top + scrollY - y : 0]; });
      await sleep(450); await p.screenshot({ path: `${OUT}/tek/${id}.png` });
      console.log(id, Math.round(r[1]));
    } catch (e) { console.log(id, 'HATA', String(e).slice(0, 80)); }
  }
} finally { await b.close(); }
