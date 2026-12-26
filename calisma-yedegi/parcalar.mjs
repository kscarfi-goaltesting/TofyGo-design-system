import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const base = process.argv[2] ?? 'http://127.0.0.1:6022/storybook'; const only = process.argv[3]?.split(','); const width = Number(process.argv[4] ?? 1280);
const kebab = (n) => n.replace(/(?<=[a-z])(?=[A-Z])/g, '-').toLowerCase();
const names = JSON.parse(readFileSync('/home/user/tofygo-design-system/docs/bilesen-matrisi.json', 'utf8')).components.map((c) => kebab(c.name)).filter((n) => !only?.[0] || only.includes(n));
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] }); let bad = 0; const queue = [...names];
await Promise.all([1, 2, 3, 4].map(async () => { const p = await b.newPage({ viewport: { width, height: 1000 } });
  for (let n = queue.shift(); n; n = queue.shift()) {
    await p.goto(`${base}/iframe.html?viewMode=docs&id=${n}--belge`); await p.locator('#parcalar').scrollIntoViewIfNeeded({ timeout: 30000 }); await p.waitForTimeout(n.match(/keyboard|pull|swipe/) ? 7000 : 1900);
    const r = await p.evaluate(() => { const list = [...document.querySelectorAll('.doc-anatomy__item')]; const dots = [...document.querySelectorAll('.doc-anatomy__stage .doc-anatomy__number')].map((d) => { const x = d.getBoundingClientRect(); return { n: d.textContent, x: x.x + x.width / 2, y: x.y + x.height / 2, r: x.width / 2 }; });
      const stage = document.querySelector('.doc-anatomy__stage').getBoundingClientRect(); const close = []; for (const [i, a] of dots.entries()) { for (const c of dots.slice(i + 1)) if (Math.hypot(a.x - c.x, a.y - c.y) < a.r + c.r) close.push(`${a.n}-${c.n}`); if (a.x - a.r < stage.x - 1 || a.x + a.r > stage.right + 1 || a.y - a.r < stage.y - 1 || a.y + a.r > stage.bottom + 1) close.push(`${a.n} dışarıda`); }
      const st = document.querySelector('.doc-anatomy__stage'); const missing = list.filter((_, i) => !dots.some((d) => d.n === String(i + 1))).map((li) => { const sel = li.querySelector('code').textContent; const el = st.querySelector(sel); const e = el?.getBoundingClientRect(); return sel + (el ? ` ${Math.round(e.width)}x${Math.round(e.height)}` : ' YOK'); }); return { list: list.length, dots: dots.map((d) => d.n), missing, close }; });
    if (r.dots.length !== r.list || r.close.length || !r.list) { bad++; console.log(n, JSON.stringify(r)); }
  } }));
console.log(names.length, 'sayfa,', bad, 'sorunlu'); await b.close();
