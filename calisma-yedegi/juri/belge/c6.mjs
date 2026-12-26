import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  for (const [w, h] of [[390, 844], [1280, 800]]) {
    const c = await ctx(b, w, h); c.setDefaultTimeout(6000);
    for (const [id, y] of [['feedback-bar', w === 390 ? 640 : 560], ['navigation-bar', w === 390 ? 610 : 560], ['action-bar', w === 390 ? 590 : 540]]) {
      const p = await c.newPage();
      await p.goto(`${B}/storybook/?path=/docs/${id}--belge`, { waitUntil: 'load' }); await sleep(4000);
      const f = p.frames().find((x) => new RegExp('iframe\\.html\\?.*' + id).test(x.url()));
      await p.mouse.move(w / 2, h / 2);
      const top = await f.evaluate(() => { const s = document.querySelector('.doc-stage'); return s.getBoundingClientRect().top + scrollY; });
      const st = await f.evaluate((i) => { const e = document.querySelector('.doc-stage .ds-' + i); const r = e.getBoundingClientRect(); return { t: r.top + scrollY, h: r.height }; }, id);
      await f.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), Math.round(st.t + 12)); await sleep(500);
      await p.screenshot({ path: `${OUT}/ustune-${id}-${w}.png` });
      await p.close();
    }
    await c.close();
  }
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
