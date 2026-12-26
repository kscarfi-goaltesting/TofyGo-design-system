import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 390, 844); c.setDefaultTimeout(6000);
  const p = await c.newPage();
  await p.goto(`${B}/storybook/?path=/docs/temel-ses--belge`, { waitUntil: 'load' }); await sleep(5000);
  const f = p.frames().find((x) => /iframe\.html\?.*temel-ses/.test(x.url()));
  for (const y of [700, 760, 820, 880]) { await f.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y); await sleep(350); await p.screenshot({ path: `${OUT}/ses-ust-${y}.png` }); }
  // stüdyo: oynat
  const o = f.getByRole('button', { name: 'Oynat', exact: true }).first();
  await o.scrollIntoViewIfNeeded(); await o.click();
  for (let i = 0; i < 6; i++) { await sleep(350); await p.screenshot({ path: `${OUT}/studyo-390-${i}.png` }); }
  await sleep(1500); await p.screenshot({ path: `${OUT}/studyo-390-son.png` });
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
