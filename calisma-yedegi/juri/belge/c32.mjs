import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1600, 900); c.setDefaultTimeout(9000); const p = await c.newPage();
  for (const id of ['temel-tokenlar', 'temel-erisilebilirlik']) {
    await p.goto(`${B}/storybook/?path=/docs/${id}--belge`, { waitUntil: 'load' });
    let f; for (let i = 0; i < 40 && !f; i++) { f = p.frames().find((x) => /iframe\.html/.test(x.url())); await sleep(200); }
    await f.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.getClientRects().length)); await sleep(1500);
    await p.screenshot({ path: `${OUT}/genis-${id}.png` });
  }
  await p.screenshot({ path: `${OUT}/genis-kesik.png`, clip: { x: 290, y: 330, width: 640, height: 180 } });
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
