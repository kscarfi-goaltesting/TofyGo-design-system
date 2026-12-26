// Storybook belge sayfalarından kitaba giden bağlar
import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const all = Object.values((await (await fetch(B + '/storybook/index.json')).json()).entries).filter((e) => e.type === 'docs').map((e) => e.id);
const pick = all.filter((x) => /^(temel|ekranlar|baslangic|katki)/.test(x)).concat(['button--belge', 'dialog--belge', 'answer-option--belge', 'alert-dialog--belge']);
const b = await launch(); const T0 = Date.now(); const res = {};
try {
  const c = await ctx(b, 1280, 800); const q = [...pick];
  await Promise.all([1, 2, 3, 4, 5].map(async () => { while (q.length && Date.now() - T0 < 48000) { const id = q.shift(); const p = await c.newPage(); try { await p.goto(`${B}/storybook/iframe.html?id=${id}&viewMode=docs`, { waitUntil: 'load' }); await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetParent), null, { timeout: 12000 }); await sleep(800);
    res[id] = await p.evaluate(() => [...document.querySelectorAll('a[href]')].filter((a) => a.getClientRects().length && !/storybook\/|^#/.test(a.getAttribute('href')) && !/path=/.test(a.getAttribute('href'))).map((a) => a.textContent.trim().slice(0, 40) + ' -> ' + a.getAttribute('href'))); } catch (e) { res[id] = String(e).slice(0, 80); } await p.close(); } }));
} finally { await b.close(); }
for (const [k, v] of Object.entries(res)) console.log(k, JSON.stringify(v).slice(0, 400));
