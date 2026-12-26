import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch(); const t0 = Date.now();
try {
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(6000); const p = await c.newPage();
  await p.goto(`${B}/bilesenler/grup-acilir-katman/`, { waitUntil: 'load' }).catch((e) => console.log(String(e).slice(0, 80)));
  await sleep(500);
  console.log('başlık', await p.title(), await p.evaluate(() => [...document.querySelectorAll('h1,h2,h3')].map((x) => `${x.tagName}:${x.textContent.trim().slice(0, 40)}@${Math.round(x.getBoundingClientRect().top + scrollY)}`).join(' | ')));
  await p.evaluate(() => { const e = [...document.querySelectorAll('h2')].find((x) => /Hangisini/.test(x.textContent)); if (e) scrollTo({ top: e.getBoundingClientRect().top + scrollY - 90, behavior: 'instant' }); }); await sleep(500);
  await p.screenshot({ path: `${OUT}/hangisi-1280.png` });
  // marka sözü ana sayfada
  await p.goto(`${B}/`, { waitUntil: 'load' }); await sleep(400);
  console.log('ana sayfada marka', JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('main *')].filter((x) => x.children.length === 0 && /marka|Kerte|Pırpır/i.test(x.textContent)).map((x) => x.textContent.trim().slice(0, 100)))));
  console.log('ana sayfa storybook bağları', JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('a')].filter((a) => /storybook/i.test(a.getAttribute('href') || '')).map((a) => `${a.textContent.trim()} -> ${a.getAttribute('href')}`))));
  // renk değerleri
  console.log('değerler', JSON.stringify(await p.evaluate(() => { const s = getComputedStyle(document.documentElement); const o = {}; for (const k of ['--tg-surface-page', '--tg-surface-card', '--tg-surface-soft', '--tg-text-default', '--tg-text-soft', '--tg-fill-primary-default', '--tg-fill-secondary-default', '--tg-fill-accent-default', '--tg-border-default', '--tg-radius-card', '--tg-radius-control-lg', '--tg-size-control-md', '--tg-size-control-lg', '--tg-space-sm', '--tg-space-md']) o[k] = s.getPropertyValue(k).trim(); return o; })));
  // arama dizini
  const seen = []; p.on('response', async (r) => { try { const u = r.url().replace(B, ''); const len = (await r.body()).length; seen.push(`${u} ${len}`); } catch {} });
  await p.keyboard.press('/'); await sleep(1200); await p.keyboard.type('toast'); await sleep(900);
  console.log('arama açılınca inenler', JSON.stringify(seen));
  console.log('süre', Date.now() - t0);
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
