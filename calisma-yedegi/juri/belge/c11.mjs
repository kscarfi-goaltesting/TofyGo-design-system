import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(6000);
  await c.addInitScript(() => {
    window.__ses = [];
    const P = window.AudioBufferSourceNode?.prototype; if (P) { const s = P.start; P.start = function (...a) { window.__ses.push(['buffer', Math.round((this.buffer?.duration || 0) * 1000), Math.round(performance.now())]); return s.apply(this, a); }; }
  });
  const p = await c.newPage(); const errs = [];
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 200))); p.on('pageerror', (e) => errs.push('PE ' + String(e).slice(0, 200)));
  await p.goto(`${B}/storybook/?path=/docs/temel-ses--belge`, { waitUntil: 'load' }); await sleep(3000);
  const f = p.frames().find((x) => /iframe\.html\?.*temel-ses/.test(x.url()));
  const olc = () => f.evaluate(() => [...document.querySelectorAll('.doc-studio *, main *')].some((x) => x.children.length === 0 && /^Ölçülüyor/.test(x.textContent.trim())));
  const olcAll = () => f.evaluate(() => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (/Ölçülüyor/.test(n.data)) return true; return false; });
  const T0 = Date.now();
  let t = Date.now(); while (await olcAll() && Date.now() - t < 8000) await sleep(100); console.log('ilk ölçüm', Date.now() - t);
  for (const ad of ['Şehir bitti', 'Henüz değil', 'Damga basıldı', 'Pasaport açıldı', 'Ana buton', 'Kart döndü']) {
    if (Date.now() - T0 > 42000) break;
    const li = f.locator('.doc-studio button, .doc-studio a').filter({ hasText: ad }).first();
    if (!(await li.count())) { console.log('yok', ad); continue; }
    await li.click(); t = Date.now(); await sleep(150); const basla = await olcAll();
    while (await olcAll() && Date.now() - t < 9000) await sleep(100);
    const olcum = Date.now() - t; const bitti = !(await olcAll());
    await f.evaluate(() => { window.__ses = []; });
    await f.getByRole('button', { name: 'Oynat', exact: true }).first().click(); await sleep(1500);
    const v = await f.evaluate(() => window.__ses); console.log(ad, 'ölçülüyor görüldü', basla, 'ölçüm ms', olcum, 'bitti', bitti, 'ses', JSON.stringify(v));
    if (ad === 'Şehir bitti') await p.screenshot({ path: `${OUT}/st-sehir-olculdu.png` });
    const dur = f.getByRole('button', { name: 'Durdur', exact: true }).first(); if (await dur.count()) await dur.click().catch(() => {});
  }
  console.log('hatalar', errs.slice(0, 5));
} catch (e) { console.log('HATA', String(e).slice(0, 500)); } finally { await b.close(); }
