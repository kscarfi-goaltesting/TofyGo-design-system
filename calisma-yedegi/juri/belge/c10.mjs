import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(6000);
  await c.addInitScript(() => {
    window.__ses = [];
    const P = window.AudioBufferSourceNode?.prototype; if (P) { const s = P.start; P.start = function (...a) { window.__ses.push(['buffer', Math.round((this.buffer?.duration || 0) * 1000), Math.round(performance.now())]); return s.apply(this, a); }; }
    const O = window.OscillatorNode?.prototype; if (O) { const s = O.start; O.start = function (...a) { window.__ses.push(['osc', 0, Math.round(performance.now())]); return s.apply(this, a); }; }
    const pl = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__ses.push(['media', this.src.split('/').pop(), Math.round(performance.now())]); return pl.apply(this); };
  });
  const p = await c.newPage(); const errs = [];
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 200))); p.on('pageerror', (e) => errs.push('PE ' + String(e).slice(0, 200)));
  p.on('response', (r) => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
  await p.goto(`${B}/storybook/?path=/docs/temel-ses--belge`, { waitUntil: 'load' }); await sleep(4500);
  const f = p.frames().find((x) => /iframe\.html\?.*temel-ses/.test(x.url()));
  const ses = async (t) => { const v = await f.evaluate(() => { const x = window.__ses; window.__ses = []; return x; }); console.log(t, JSON.stringify(v)); };
  const url = () => f.evaluate(() => location.hash);
  await p.screenshot({ path: `${OUT}/st-0.png` });
  await f.getByRole('button', { name: 'Oynat', exact: true }).first().click(); await sleep(200); await p.screenshot({ path: `${OUT}/st-1.png` }); await sleep(900); await ses('Doğru cevap, Oynat');
  await f.getByRole('button', { name: 'Yavaş oynat' }).first().click(); for (let i = 0; i < 3; i++) { await sleep(500); await p.screenshot({ path: `${OUT}/st-yavas-${i}.png` }); } await sleep(1500); await ses('Yavaş oynat');
  // başka an seç
  const list = f.locator('.doc-studio button, .doc-studio a').filter({ hasText: 'Şehir bitti' }).first();
  console.log('liste var', await list.count());
  if (await list.count()) { await list.click(); await sleep(1500); await p.screenshot({ path: `${OUT}/st-sehir.png` }); await f.getByRole('button', { name: 'Oynat', exact: true }).first().click(); for (let i = 0; i < 4; i++) { await sleep(400); await p.screenshot({ path: `${OUT}/st-sehir-${i}.png` }); } await ses('Şehir bitti, Oynat'); }
  for (const l of ['Android', 'Tarayıcı']) { await f.locator('label', { hasText: new RegExp('^' + l + '$') }).first().click(); await sleep(500); await p.screenshot({ path: `${OUT}/st-${l}.png` }); console.log(l, await f.evaluate(() => { const e = [...document.querySelectorAll('p,div')].filter((x) => /en büyük fark|sınır|titremez|titreşim yok|yok/i.test(x.textContent) && x.children.length < 4 && x.textContent.length < 200); return e.slice(0, 3).map((x) => x.textContent); })); }
  // karo çal
  const tile = f.getByRole('button', { name: /Damga basıldı/ }).first(); console.log('karo', await tile.count()); if (await tile.count()) { await tile.scrollIntoViewIfNeeded(); await tile.click(); await sleep(150); await p.screenshot({ path: `${OUT}/st-karo.png` }); await sleep(600); await ses('Damga karosu'); }
  console.log('hatalar', errs.slice(0, 5));
} catch (e) { console.log('HATA', String(e).slice(0, 500)); } finally { await b.close(); }
