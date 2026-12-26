import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const ids = process.argv.slice(2);
const b = await launch();
try {
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(9000); const p = await c.newPage();
  for (const id of ids) {
    try {
      await p.goto(`${B}/storybook/iframe.html?id=${id}--belge&viewMode=docs`, { waitUntil: 'load' });
      await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.getClientRects().length), null, { timeout: 9000 }); await sleep(900);
      const r = await p.evaluate(() => { const t = document.body.innerText; const f = (re) => [...new Set(t.match(re) || [])]; return { ds: f(/(?:--|\.)ds-[\w-]+/g), tg: f(/(?:--|\.)tg-[\w-]+/g), dsSay: (t.match(/(?:--|\.)ds-[\w-]+/g) || []).length, tgSay: (t.match(/(?:--|\.)tg-[\w-]+/g) || []).length, at: f(/@ds\/[\w-]+/g) }; });
      console.log(id, 'ds', r.dsSay, r.ds.slice(0, 5).join(' '), '| tg', r.tgSay, r.tg.slice(0, 4).join(' '), '| @ds', r.at.join(' '));
    } catch (e) { console.log(id, 'HATA', String(e).slice(0, 100)); }
  }
} finally { await b.close(); }
