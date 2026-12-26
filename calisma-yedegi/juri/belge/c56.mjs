import { launch, ctx, B, sleep } from './lib.mjs';
const b = await launch(); const t0 = Date.now();
try {
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(8000); const p = await c.newPage();
  await p.goto(`${B}/bilesenler/`, { waitUntil: 'load' });
  const rows = await p.evaluate(() => [...document.querySelectorAll('table tr')].map((r) => [...r.children].map((x) => x.textContent.trim())).filter((r) => r.length >= 3));
  const k = {}; for (const r of rows) k[r[r.length - 1]] = (k[r[r.length - 1]] || 0) + 1; console.log('kitle', JSON.stringify(k), rows.length);
  const g = await p.evaluate(() => [...document.querySelectorAll('main a')].map((a) => a.textContent.trim().replace(/\s+/g, ' ')).filter((t) => /\d+ bileşen\./.test(t)).map((t) => t.match(/^(.*?)(\d+) bileşen/).slice(1, 3)));
  console.log('gruplar', JSON.stringify(g)); const n = g.map((x) => +x[1]);
  const row4 = n.reduce((a, x) => a + Math.ceil(x / 4), 0), row2 = n.reduce((a, x) => a + Math.ceil(x / 2), 0);
  console.log('toplam', n.reduce((a, x) => a + x, 0), 'dört sütun satır', row4, 'iki sütun satır', row2, '1280 boy', 476 + 80 + row4 * 220 + n.length * 88, '390 boy', 476 + 80 + row2 * 180 + n.length * 76);
  await p.goto(`${B}/ekranlar/soru/`, { waitUntil: 'load' });
  console.log('soru bileşenleri', JSON.stringify(await p.evaluate(() => [...new Set([...document.querySelectorAll('main a')].map((a) => a.getAttribute('href')).filter((h) => /bilesenler\/[a-z-]+\//.test(h || '')))])));
  await p.goto(`${B}/temeller/hareket/`, { waitUntil: 'load' });
  console.log('süreler', JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('tr, li, p, dt, dd')].map((x) => x.textContent.trim().replace(/\s+/g, ' ')).filter((t) => /\d+ ms/.test(t) && t.length < 170).slice(0, 26)), null, 1));
  // storybook ekran sayfasının listesi
  await p.goto(`${B}/storybook/iframe.html?id=ekranlar-soru--belge&viewMode=docs`, { waitUntil: 'load' }); await p.waitForFunction(() => [...document.querySelectorAll('h2')].some((x) => /Kullanılan/.test(x.textContent))); await sleep(600);
  console.log('sb liste', JSON.stringify(await p.evaluate(() => { const h = [...document.querySelectorAll('h2')].find((x) => /Kullanılan/.test(x.textContent)); let e = h; for (let i = 0; i < 4; i++) { e = e.parentElement; if (e.querySelectorAll('a').length > 5) break; } return [...e.querySelectorAll('a')].map((a) => a.textContent.trim()).filter(Boolean).slice(0, 30); })));
  console.log('süre', Date.now() - t0);
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
