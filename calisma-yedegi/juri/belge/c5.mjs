// yapışkan "Bu sayfada" çubuğunun üstüne çıkan parça var mı
import { launch, ctx, B, OUT, sleep } from './lib.mjs';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const W = +process.argv[2];
const all = Object.values((await (await fetch(B + '/storybook/index.json')).json()).entries).filter((e) => e.type === 'docs').map((e) => e.id);
const f = `${OUT}/ustune-${W}.json`; const res = existsSync(f) ? JSON.parse(readFileSync(f)) : {};
const q = all.filter((x) => !res[x]); const b = await launch(); const T0 = Date.now();
try {
  const c = await ctx(b, W, W === 390 ? 844 : 800);
  const work = async () => { while (q.length && Date.now() - T0 < 50000) {
    const id = q.shift(); const p = await c.newPage();
    try {
      await p.goto(`${B}/storybook/iframe.html?id=${id}&viewMode=docs`, { waitUntil: 'load' });
      await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetParent), null, { timeout: 15000 });
      await sleep(700);
      const H = await p.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < H; y += 1600) { await p.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y); await sleep(60); }
      await sleep(400);
      res[id] = await p.evaluate(() => {
        const nav = document.querySelector('.doc-contents'); if (!nav) return { nav: false };
        const out = {}; const H = document.documentElement.scrollHeight;
        for (let y = 0; y < H; y += 30) {
          scrollTo({ top: y, behavior: 'instant' }); const r = nav.getBoundingClientRect(); if (r.top > 60 || r.bottom < 0) continue;
          for (const fx of [0.2, 0.5, 0.75]) { const e = document.elementFromPoint(innerWidth * fx, r.top + r.height / 2); if (e && !nav.contains(e) && e !== nav && !nav.parentElement.isSameNode(e)) { const k = String(e.className.baseVal ?? e.className).slice(0, 50) || e.tagName; out[k] = out[k] || [y, y]; out[k][1] = y; } }
        }
        return { nav: true, out };
      });
    } catch (e) { res[id] = { hata: String(e).slice(0, 100) }; }
    await p.close();
  } };
  await Promise.all([1, 2, 3, 4, 5].map(work));
} finally { await b.close(); }
writeFileSync(f, JSON.stringify(res)); console.log(W, Object.keys(res).length, '/', all.length, Date.now() - T0);
