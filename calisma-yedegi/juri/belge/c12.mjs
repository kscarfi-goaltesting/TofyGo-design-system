import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(6000);
  await c.addInitScript(() => {
    window.__ses = [];
    const P = window.AudioBufferSourceNode?.prototype; if (P) { const s = P.start; P.start = function (...a) { window.__ses.push([Math.round((this.buffer?.duration || 0) * 1000), Math.round(performance.now() - (window.__t0 || 0))]); return s.apply(this, a); }; }
  });
  for (const [ad, bekle] of [['Şehir bitti', 600], ['Damga basıldı', 200], ['Şehir bitti', 1500]]) {
    const p = await c.newPage();
    await p.goto(`${B}/storybook/?path=/docs/temel-ses--belge`, { waitUntil: 'load' }); await sleep(2500);
    const f = p.frames().find((x) => /iframe\.html\?.*temel-ses/.test(x.url()));
    const olcAll = () => f.evaluate(() => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (/Ölçülüyor/.test(n.data)) return true; return false; });
    let t = Date.now(); while (await olcAll() && Date.now() - t < 6000) await sleep(100);
    await f.locator('.doc-studio button, .doc-studio a').filter({ hasText: ad }).first().click(); await sleep(bekle);
    await f.evaluate(() => { window.__ses = []; window.__t0 = performance.now(); });
    await f.getByRole('button', { name: 'Oynat', exact: true }).first().click(); t = Date.now();
    const log = [];
    let son = '';
    while (Date.now() - t < 9000) { const s = await f.evaluate(() => { const b = [...document.querySelectorAll('.doc-studio button')].map((x) => x.textContent.trim()).find((x) => /^(Oynat|Durdur)$/.test(x)); const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n, o = false; while ((n = w.nextNode())) if (/Ölçülüyor/.test(n.data)) o = true; return b + '|' + (o ? 'ölçülüyor' : 'çizim var') + '|' + window.__ses.length; }); if (s !== son) { log.push([Date.now() - t, s]); son = s; } await sleep(100); }
    console.log(ad, 'bekleme', bekle, JSON.stringify(log), JSON.stringify(await f.evaluate(() => window.__ses)));
    await p.close();
  }
} catch (e) { console.log('HATA', String(e).slice(0, 500)); } finally { await b.close(); }
