import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800, { dsf: 2 });
  const p = await c.newPage();
  await p.goto(`${B}/storybook/iframe.html?id=button--belge&viewMode=docs`, { waitUntil: 'load' });
  await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetParent), null, { timeout: 15000 });
  await sleep(1200);
  const sw = p.getByRole('switch', { name: /Token izi/ }).first();
  await sw.scrollIntoViewIfNeeded(); await sw.click(); await sleep(600);
  await p.evaluate(() => document.querySelector('.doc-stage').scrollIntoView({ block: 'start' })); await p.evaluate(() => scrollBy(0, -70)); await sleep(400);
  await p.screenshot({ path: `${OUT}/iz-z1.png`, clip: { x: 480, y: 120, width: 320, height: 110 } });
  await p.locator('.doc-stage .ds-button').first().click({ force: true }); await sleep(600);
  await p.screenshot({ path: `${OUT}/iz-z2.png`, clip: { x: 480, y: 120, width: 320, height: 110 } });
  await p.getByRole('button', { name: 'Zemin', exact: true }).or(p.getByRole('radio', { name: 'Zemin' })).first().click().catch(() => {}); await sleep(400);
  await p.evaluate(() => scrollBy(0, 330)); await sleep(400);
  await p.screenshot({ path: `${OUT}/iz-z3.png`, clip: { x: 20, y: 60, width: 1240, height: 520 } });
  const n = await p.evaluate(() => [...document.querySelectorAll('[class*="trace"] a')].slice(0, 4).map((a) => a.textContent + ' ' + a.getAttribute('href') + ' ' + a.target));
  console.log(n);
} finally { await b.close(); }
