import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800);
  const p = await c.newPage();
  await p.goto(`${B}/storybook/?path=/docs/button--belge`, { waitUntil: 'load' }); await sleep(4000);
  let f = p.frames().find((x) => /iframe\.html/.test(x.url()));
  await f.locator('.doc-contents__link', { hasText: 'Bağlar' }).click(); await sleep(1200);
  await f.getByRole('link', { name: 'Haritada gör' }).first().click(); await sleep(3500);
  console.log('Haritada gör →', p.url());
  await p.screenshot({ path: `${OUT}/haritada-gor.png` });
  f = p.frames().find((x) => /iframe\.html/.test(x.url()));
  // çipe dokun
  const chip = f.getByRole('button', { name: 'AudioButton', exact: true }).first();
  console.log('chip var', await chip.count());
  await chip.click(); await sleep(700);
  console.log('chip sonrası', p.url(), await f.evaluate(() => document.querySelector('[class*="map"] h3')?.textContent));
  await p.screenshot({ path: `${OUT}/harita-cip.png` });
  // ada dokun → sayfa
  await f.locator('h3 a').first().click(); await sleep(3000);
  console.log('ad →', p.url());
  await p.goBack(); await sleep(2500); console.log('geri →', p.url());
  f = p.frames().find((x) => /iframe\.html/.test(x.url()));
  console.log('geri dönünce seçili', await f.evaluate(() => document.querySelector('[class*="map"] h3')?.textContent));
} finally { await b.close(); }
