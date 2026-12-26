import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800);
  const F = (p) => p.frames().find((x) => /iframe\.html/.test(x.url()));
  // 1) harita: aynı çipe iki kez
  let p = await c.newPage();
  await p.goto(B + '/storybook/?path=/docs/temel-harita--belge', { waitUntil: 'load' }); await sleep(4000);
  let f = F(p);
  const name = () => f.evaluate(() => { const a = [...document.querySelectorAll('a')].find((x) => x.offsetParent && x.closest('.doc-main,.doc-body') && /docs\//.test(x.getAttribute('href') || '')); return a?.textContent; });
  const t = [];
  for (let i = 0; i < 3; i++) { await f.getByRole('button', { name: 'AudioButton', exact: true }).first().click(); await sleep(900); t.push(await name()); }
  console.log('harita AudioButton x3 →', t);
  await f.getByRole('button', { name: 'Celebration', exact: true }).first().click(); await sleep(900); console.log('Celebration →', await name());
  await p.screenshot({ path: `${OUT}/harita-yonetici-kanit.png` });
  await p.close();
  // 2) token gezgini: aynı satıra iki kez
  p = await c.newPage();
  await p.goto(B + '/storybook/?path=/docs/temel-tokenlar--belge', { waitUntil: 'load' }); await sleep(4500);
  f = F(p);
  const head = () => f.evaluate(() => [...document.querySelectorAll('h3')].filter((x) => x.offsetParent).map((x) => x.textContent)[0]);
  const r = f.locator('button', { hasText: 'fill.accent.default' }).first();
  const o = []; for (let i = 0; i < 3; i++) { await r.click(); await sleep(900); o.push(await head()); }
  console.log('token fill.accent.default x3 →', o);
  // arama kutusu
  const s = f.locator('input[type=search], input[placeholder*="kenar"]').first(); await s.fill('#ffd966'); await sleep(900);
  console.log('arama #ffd966', await f.evaluate(() => document.body.innerText.match(/\d+ token/)?.[0]));
  await p.screenshot({ path: `${OUT}/token-arama-yonetici.png` });
  await f.getByText('Ham', { exact: true }).first().click().catch(() => {}); await sleep(900);
  console.log('Ham', await f.evaluate(() => document.body.innerText.match(/\d+ token/)?.[0]));
  await p.close();
  // 3) bileşen sayfasında token izi
  p = await c.newPage();
  await p.goto(B + '/storybook/?path=/docs/button--belge', { waitUntil: 'load' }); await sleep(4000);
  f = F(p);
  await f.getByRole('switch', { name: /Token izi/ }).first().click(); await sleep(800);
  await f.locator('.doc-stage .ds-button').first().click({ force: true }); await sleep(900);
  console.log('iz', await f.evaluate(() => [...document.querySelectorAll('[aria-pressed=true],[aria-checked=true]')].map((x) => x.textContent.trim() || x.getAttribute('aria-label')).filter((x) => x && x.length < 40).slice(0, 14)));
  await p.close();
} finally { await b.close(); }
