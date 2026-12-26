import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const c = await ctx(b, w, h);
    for (const id of ['journey-map', 'table']) {
      const p = await c.newPage();
      await p.goto(`${B}/storybook/?path=/docs/${id}--belge#kod`, { waitUntil: 'load' });
      const out = [];
      for (const t of [1500, 3000, 5000, 8000]) {
        await sleep(t === 1500 ? 1500 : t === 3000 ? 1500 : t === 5000 ? 2000 : 3000);
        const f = p.frames().find((x) => /iframe\.html/.test(x.url()));
        out.push(await f?.evaluate(() => ({ H: document.documentElement.scrollHeight, y: Math.round(scrollY), kod: Math.round(document.getElementById('kod-title')?.getBoundingClientRect().top ?? -1) })).catch((e) => String(e).slice(0, 60)));
      }
      console.log(w, id, JSON.stringify(out));
      await p.screenshot({ path: `${OUT}/kalici-${id}-${w}.png` });
      await p.close();
    }
    await c.close();
  }
} finally { await b.close(); }
