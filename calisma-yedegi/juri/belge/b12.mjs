import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(5000);
  const F = (p) => p.frames().find((x) => /iframe\.html\?.*temel-markalar/.test(x.url()));
  const p = await c.newPage();
  const errs = []; p.on('response', (r) => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()));
  await p.goto(B + '/storybook/?path=/docs/temel-markalar--belge', { waitUntil: 'load' }); await sleep(6000);
  let f = F(p);
  await p.screenshot({ path: `${OUT}/marka-1.png` });
  await f.locator('label', { hasText: 'Koyu' }).first().click(); await sleep(5000);
  await p.screenshot({ path: `${OUT}/marka-2.png` });
  await f.locator('select').first().selectOption({ label: 'Pasaport' }); await sleep(5000);
  await p.screenshot({ path: `${OUT}/marka-4.png` });
  await f.locator('label', { hasText: 'Native' }).first().click(); await sleep(9000);
  await p.screenshot({ path: `${OUT}/marka-5.png` });
  console.log(errs, p.frames().map((x) => x.url().slice(0, 170)).slice(2, 6));
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
