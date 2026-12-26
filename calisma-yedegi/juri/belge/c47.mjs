import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch(); const t0 = Date.now();
const go = async (p, id, sec) => {
  await p.goto(`${B}/storybook/?path=/docs/${id}--belge`, { waitUntil: 'load' });
  let f; for (let i = 0; i < 50 && !f; i++) { f = p.frames().find((x) => /iframe\.html/.test(x.url())); await sleep(100); }
  await f.waitForFunction((s) => [...document.querySelectorAll('h2')].some((x) => new RegExp('^' + s).test(x.textContent)), sec); await sleep(1500);
  await f.evaluate((s) => { const e = [...document.querySelectorAll('h2')].find((x) => new RegExp('^' + s).test(x.textContent)); scrollTo({ top: e.getBoundingClientRect().top + scrollY - 60, behavior: 'instant' }); }, sec);
  await sleep(2500); return f;
};
try {
  for (const w of [1600, 1920]) {
    const c = await ctx(b, w, 900); c.setDefaultTimeout(9000); const p = await c.newPage();
    await go(p, 'date-range-picker', 'Parçaları'); await p.screenshot({ path: `${OUT}/yon-par-date-range-picker-${w}.png` });
    console.log('drp', w, Date.now() - t0); await c.close();
  }
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(9000); const p = await c.newPage();
  for (const id of ['calendar', 'number-pad', 'table', 'language-switch']) {
    await go(p, id, 'Tek bakışta'); await p.screenshot({ path: `${OUT}/yon-tek-${id}.png` }); console.log(id, Date.now() - t0);
  }
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
