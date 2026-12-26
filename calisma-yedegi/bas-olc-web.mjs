// Yalnızca web: bileşenin kendi kutusu, içeriğine göre daralan kapta kaç px istiyor? Native sonuçlarıyla yan yana yazar.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';
const site = process.env.SITE.replace(/\/$/, '');
const native = new Map(readFileSync('/tmp/claude-0/s/845220281294/scratchpad/bas-olc-native.txt', 'utf8').split('\n').flatMap((line) => { const m = /^(\S+--default) .*native (\d+)→(\d+)/.exec(line); return m ? [[m[1], [+m[2], +m[3]]]] : []; }));
const ids = [...native.keys()]; const rows = []; let i = 0;
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
await Promise.all(Array.from({ length: 6 }, async () => { while (i < ids.length) {
  const id = ids[i++]; const c = await b.newContext({ viewport: { width: 900, height: 900 }, reducedMotion: 'reduce' }); const p = await c.newPage();
  try {
    await p.goto(`${site}/storybook/iframe.html?id=${id}&viewMode=story&globals=theme:light`, { waitUntil: 'load', timeout: 60000 });
    await p.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount, null, { timeout: 60000 });
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    rows.push({ id, ...(await p.evaluate(async (name) => {
      const root = document.querySelector('#storybook-root');
      const target = root.querySelector(`.ds-${name}`) ?? [...root.querySelectorAll('[class*="ds-"]')].find((e) => /^ds-(?!scope|stack|surface|overlay)/.test(e.className));
      if (!target) return { yok: true };
      const before = Math.round(target.getBoundingClientRect().width); const holder = target.parentElement;
      holder.style.cssText += ';display:flex !important;flex-direction:column !important;align-items:flex-start !important';
      await new Promise((done) => setTimeout(done, 250));
      return { cls: String(target.className.baseVal ?? target.className).split(' ')[0], before, after: Math.round(target.getBoundingClientRect().width) };
    }, id.replace('--default', ''))) });
  } catch (e) { rows.push({ id, hata: String(e).slice(0, 80) }); }
  await c.close();
} }));
await b.close();
for (const { id, hata, yok, cls, before, after } of rows.sort((a, b) => a.id.localeCompare(b.id))) { const [n0, n1] = native.get(id); if (hata || yok || Math.abs(after - n1) > Math.max(24, 0.12 * Math.max(after, n1))) console.log(id.replace('--default', '').padEnd(22), hata ?? (yok ? 'web kutusu yok' : `web ${before}→${after} ${cls}`), `| native ${n0}→${n1}`); }
console.log('bakılan', rows.length);
