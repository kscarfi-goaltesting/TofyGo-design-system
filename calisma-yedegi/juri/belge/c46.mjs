import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch(); const t0 = Date.now();
try {
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const c = await ctx(b, w, h); c.setDefaultTimeout(9000); const p = await c.newPage();
    for (const id of ['date-range-picker', 'letter-tile']) {
      await p.goto(`${B}/storybook/?path=/docs/${id}--belge`, { waitUntil: 'load' });
      let f; for (let i = 0; i < 50 && !f; i++) { f = p.frames().find((x) => /iframe\.html/.test(x.url())); await sleep(100); }
      await f.waitForFunction(() => [...document.querySelectorAll('h2')].some((x) => /^Parçaları/.test(x.textContent))); await sleep(1500);
      await f.evaluate(() => { const e = [...document.querySelectorAll('h2')].find((x) => /^Parçaları/.test(x.textContent)); scrollTo({ top: e.getBoundingClientRect().top + scrollY - 60, behavior: 'instant' }); });
      await sleep(3000); await p.screenshot({ path: `${OUT}/yon-par-${id}-${w}.png` });
      console.log(id, w, Date.now() - t0);
    }
    await c.close();
  }
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
