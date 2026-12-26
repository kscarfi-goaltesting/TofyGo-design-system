import { launch, ctx, B, OUT, sleep } from './lib.mjs';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const [from, to] = process.argv.slice(2).map(Number);
const all = Object.values((await (await fetch(B + '/storybook/index.json')).json()).entries).filter((e) => e.type === 'docs' && e.title.startsWith('Bileşenler/')).map((e) => e.id);
const ids = all.slice(from, to);
const f = `${OUT}/tarama.json`;
const res = existsSync(f) ? JSON.parse(readFileSync(f)) : {};
const b = await launch();
const T0 = Date.now();
try {
  const c = await ctx(b, 1280, 800);
  const q = [...ids];
  const work = async () => {
    while (q.length && Date.now() - T0 < 85000) {
      const id = q.shift();
      const p = await c.newPage();
      const errs = [];
      p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 160)));
      p.on('pageerror', (e) => errs.push('PE ' + String(e).slice(0, 160)));
      try {
        await p.goto(`${B}/storybook/iframe.html?id=${id}&viewMode=docs`, { waitUntil: 'load' });
        await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetParent), null, { timeout: 15000 });
        await p.evaluate(() => { const h = [...document.querySelectorAll('h2')].find((x) => /^Bağları/.test(x.textContent.trim())); h?.scrollIntoView({ block: 'start' }); });
        let cap = '-';
        for (let i = 0; i < 9; i++) { await sleep(900); cap = await p.evaluate(() => (document.body.innerText.match(/(Gerçek ekranda|Geçtiği ekran)[^\n]*/) || ['-'])[0]); if (i >= 1 && cap === '-') break; }
        const r = await p.evaluate(() => {
          const vis = (e) => e.offsetParent !== null;
          const sec = [...document.querySelectorAll('h2')].filter(vis).map((x) => x.textContent.trim());
          return { H: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth, none: /Başka bir parçanın içinde geçmez/.test(document.body.innerText), sec: sec.length };
        });
        res[id] = { cap, ...r, errs };
      } catch (e) { res[id] = { hata: String(e).slice(0, 200), errs }; }
      await p.close();
    }
  };
  await Promise.all([work(), work(), work(), work(), work()]);
} finally { await b.close(); }
writeFileSync(f, JSON.stringify(res));
console.log('toplam', all.length, 'biten', Object.keys(res).length, 'süre', Date.now() - T0);
