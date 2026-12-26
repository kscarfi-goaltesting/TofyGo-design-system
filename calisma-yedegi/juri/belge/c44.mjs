import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch(); const t0 = Date.now();
try {
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(9000); const p = await c.newPage();
  for (const id of ['loading-state', 'tabs', 'date-range-picker', 'segmented-control', 'theme-switch', 'list-item']) {
    await p.goto(`${B}/storybook/?path=/docs/${id}--belge`, { waitUntil: 'load' });
    let f; for (let i = 0; i < 50 && !f; i++) { f = p.frames().find((x) => /iframe\.html/.test(x.url())); await sleep(100); }
    await f.waitForFunction(() => [...document.querySelectorAll('h2')].some((x) => /^Tek bakışta/.test(x.textContent))); await sleep(1500);
    await f.evaluate(() => { const e = [...document.querySelectorAll('h2')].find((x) => /^Tek bakışta/.test(x.textContent)); scrollTo({ top: e.getBoundingClientRect().top + scrollY - 70, behavior: 'instant' }); });
    await sleep(4500); await p.screenshot({ path: `${OUT}/yon-tek-${id}.png` });
    console.log(id, Date.now() - t0);
  }
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
