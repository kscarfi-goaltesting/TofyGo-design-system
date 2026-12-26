// son yeniden üretim
import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch(); const t0 = Date.now();
const F = (p) => p.frames().find((x) => /iframe\.html/.test(x.url()));
const open = async (p, path) => { await p.goto(`${B}/storybook/?path=${path}`, { waitUntil: 'load' }); let f; for (let i = 0; i < 60 && !f; i++) { f = F(p); await sleep(100); } await f.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetParent)); await sleep(1800); return f; };
try {
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(8000); let p = await c.newPage();
  // 1 harita
  let f = await open(p, '/docs/temel-harita--belge');
  const name = () => f.evaluate(() => { const a = [...document.querySelectorAll('a')].find((x) => x.offsetParent && x.closest('.doc-main,.doc-body') && /docs\//.test(x.getAttribute('href') || '')); return a?.textContent; });
  const s = [await name()];
  for (const n of ['AudioButton', 'Celebration', 'Soru']) { await f.getByRole('button', { name: n, exact: true }).first().click(); await sleep(900); s.push(`${n} → ${await name()}`); }
  console.log('1 harita', JSON.stringify(s), Date.now() - t0); await p.close();
  // 2 token gezgini
  p = await c.newPage(); f = await open(p, '/docs/temel-tokenlar--belge');
  const head = () => f.evaluate(() => [...document.querySelectorAll('h3')].filter((x) => x.offsetParent).map((x) => x.textContent)[0]);
  const o = [await head()];
  for (const n of ['fill.accent.default', 'fill.danger.default', 'fill.danger.default']) { await f.locator('button', { hasText: n }).first().click(); await sleep(900); o.push(`${n} → ${await head()}`); }
  console.log('2 gezgin', JSON.stringify(o), Date.now() - t0); await p.close();
  // 3 #kod
  p = await c.newPage(); f = await open(p, '/docs/button--belge#kod'); await sleep(2500);
  console.log('3 #kod', JSON.stringify(await f.evaluate(() => { const l = document.querySelector('.doc-live'); return { kutu: l && Math.round(l.getBoundingClientRect().height), H: document.documentElement.scrollHeight }; })), Date.now() - t0); await p.close();
  p = await c.newPage(); f = await open(p, '/docs/button--belge'); await sleep(1500);
  console.log('3 düz', JSON.stringify(await f.evaluate(() => { const l = document.querySelector('.doc-live'); return { kutu: l && Math.round(l.getBoundingClientRect().height), H: document.documentElement.scrollHeight }; })), Date.now() - t0); await p.close();
  console.log('süre', Date.now() - t0);
} catch (e) { console.log('HATA', String(e).slice(0, 400)); } finally { await b.close(); }
