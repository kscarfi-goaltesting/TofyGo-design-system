// yöneticinin 1280'deki çerçevesi (980x760): Tek bakışta bölümünde üst üste binen yazılar
import { launch, ctx, B, sleep } from './lib.mjs';
const ids = process.argv.slice(2);
const b = await launch(); const t0 = Date.now();
try {
  const c = await ctx(b, 980, 760); c.setDefaultTimeout(6000); const p = await c.newPage();
  for (const id of ids) {
    if (Date.now() - t0 > 54000) { console.log('KALAN', ids.slice(ids.indexOf(id)).join(' ')); break; }
    try {
      await p.goto(`${B}/storybook/iframe.html?id=${id}--belge&viewMode=docs`, { waitUntil: 'load' });
      await p.waitForFunction(() => [...document.querySelectorAll('h2')].some((x) => /^Tek bakışta/.test(x.textContent))); await sleep(450);
      const r = await p.evaluate(() => {
        const out = [];
        for (const t of document.querySelectorAll('table')) for (const tr of t.querySelectorAll('thead tr')) {
          const cs = [...tr.querySelectorAll('code')].map((x) => { const g = document.createRange(); g.selectNodeContents(x); const rs = [...g.getClientRects()]; return { t: x.textContent, l: Math.min(...rs.map((q) => q.left)), r: Math.max(...rs.map((q) => q.right)), top: Math.min(...rs.map((q) => q.top)), b: Math.max(...rs.map((q) => q.bottom)) }; }).filter((x) => x.r - x.l > 0);
          for (let i = 0; i + 1 < cs.length; i++) { const a = cs[i], d = cs[i + 1]; if (a.r - d.l > 3 && a.l < d.l && Math.min(a.b, d.b) - Math.max(a.top, d.top) > 4) out.push(`${a.t}|${d.t}:${Math.round(a.r - d.l)}`); }
          const box = t.parentElement.getBoundingClientRect(); const last = cs[cs.length - 1]; if (last && last.r > box.right + 2) out.push(`SAĞDAN ${last.t}:${Math.round(last.r - box.right)}`);
        }
        return out;
      });
      if (r.length) console.log(id, r.length, r.slice(0, 2).join('  '));
    } catch (e) { console.log(id, 'HATA', String(e).slice(0, 80)); }
  }
} finally { await b.close(); console.log('süre', Date.now() - t0); }
