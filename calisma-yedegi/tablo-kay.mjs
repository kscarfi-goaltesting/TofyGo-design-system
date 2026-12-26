// Tablonun sütunları yüklenirken ve satırlar gelince aynı yerde mi? Kelime bölünüyor mu?
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const base = process.argv[2] ?? 'http://127.0.0.1:6006';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const read = (p) => p.evaluate(() => { const t = document.querySelector('table.ds-table__sheet'); if (!t) return 'kart';
  const heads = [...t.querySelectorAll('thead th')].map((h) => Math.round(h.getBoundingClientRect().left));
  const cut = []; const walk = document.createTreeWalker(t, 4); let n; while ((n = walk.nextNode())) { const r = document.createRange(); for (const m of n.data.matchAll(/\S+/g)) { r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); if (r.getClientRects().length > 1) cut.push(m[0]); } }
  return `${Math.round(t.getBoundingClientRect().width)}/${Math.round(t.parentElement.clientWidth)} başlıklar ${heads.join(' ')}${cut.length ? ' BÖLÜNEN ' + cut.join(',') : ''}`; });
await Promise.all([640, 700, 820, 1024, 1280, 1920].map(async (w) => { const p = await b.newPage({ viewport: { width: w, height: 800 } }); const out = [];
  for (const id of ['table--loading', 'table--default', 'ekranlar-ogretmen-paneli--default', 'table--overview']) { await p.goto(`${base}/iframe.html?id=${id}&viewMode=story`, { waitUntil: 'load' }); await p.waitForSelector('.ds-table'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250); out.push(`${id}: ${await read(p)}`); }
  console.log(w + '\n  ' + out.join('\n  ')); await p.close(); }));
await b.close();
