import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800);
  const p = await c.newPage();
  const errs = []; p.on('console', (m) => ['error', 'warning'].includes(m.type()) && errs.push(m.text().slice(0, 200))); p.on('pageerror', (e) => errs.push('PE ' + String(e).slice(0, 200)));
  await p.goto(B + '/storybook/?path=/docs/temel-harita--belge', { waitUntil: 'load' }); await sleep(4000);
  const F = () => p.frames().find((x) => /iframe\.html/.test(x.url()));
  let f = F();
  // seçim kutusundan
  const cb = f.locator('input[role=combobox]').first();
  await cb.click(); await cb.fill('Stamp'); await sleep(600);
  await p.screenshot({ path: `${OUT}/harita-kutu.png` });
  await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await sleep(1500);
  console.log('kutudan Stamp:', await cb.inputValue(), '| başlık:', await f.evaluate(() => [...document.querySelectorAll('.doc-main a, a')].map((a) => a.textContent.trim()).filter(Boolean).slice(0, 3)), p.url().split('#')[1]);
  await p.screenshot({ path: `${OUT}/harita-kutu-sonra.png` });
  console.log('hatalar', errs);
  // token gezgini
  await p.goto(B + '/storybook/?path=/docs/temel-tokenlar--belge', { waitUntil: 'load' }); await sleep(4500);
  f = F();
  const head = () => f.evaluate(() => [...document.querySelectorAll('h3')].filter((x) => x.offsetParent).map((x) => x.textContent).slice(0, 8));
  console.log('token başta', await head());
  const rows = f.locator('button', { hasText: /^text\.|^space\.|^radius\.|^fill\./ });
  console.log('satır', await rows.count());
  const r = f.locator('button', { hasText: 'fill.accent.default' }).first();
  if (await r.count()) { await r.scrollIntoViewIfNeeded(); await r.click(); await sleep(1500); console.log('token seçince', await head(), p.url().split('#')[1]); await p.screenshot({ path: `${OUT}/token-secim.png` }); }
  const link = f.locator('a', { hasText: /^button\.accent\.fill$/ }).first();
  console.log('zincir bağı', await link.count());
  if (await link.count()) { await link.click(); await sleep(2500); f = F(); console.log('zincirden', await head(), p.url().split('#')[1]); }
} finally { await b.close(); }
