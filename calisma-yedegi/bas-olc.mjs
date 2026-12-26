// Bileşen içeriğine göre daralan bir kapta (`align="start"`) iki platformda aynı eni mi istiyor?
//   SITE=<site kökü> node bas-olc.mjs [genişlik]
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';
const site = process.env.SITE.replace(/\/$/, ''); const width = Number(process.argv[2] ?? 900);
const index = async (kind) => (await (await fetch(`${site}/${kind}/index.json`)).json()).entries;
const web = await index('storybook'), native = await index('native');
const ids = Object.keys(web).filter((id) => native[id] && web[id].type === 'story' && /--default$/.test(id) && !/^(ekranlar|temel)-/.test(id));
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const rows = []; let i = 0;
const measure = async (kind, id) => {
  const c = await b.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' }); const p = await c.newPage();
  try {
    await p.goto(`${site}/${kind}/iframe.html?id=${id}&viewMode=story&globals=theme:light`, { waitUntil: 'load', timeout: 60000 });
    await p.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount, null, { timeout: 60000 });
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
    return await p.evaluate(async () => {
      // Hikâyenin çizdiği en dıştaki tek parçaya in; onu saran kabı "başa yasla" yap.
      let box = document.querySelector('#storybook-root');
      while (box.children.length === 1 && box.firstElementChild.children.length > 0 && !/\bds-(?!root|app)/.test(box.firstElementChild.className) && !box.firstElementChild.matches('[data-testid]')) { if (box.firstElementChild.querySelectorAll('*').length < 2) break; const next = box.firstElementChild; if (next.children.length !== 1 && !/css-/.test(next.className)) break; box = next; if (box.children.length !== 1) break; }
      const target = box.children.length === 1 ? box.firstElementChild : box;
      const before = Math.round(target.getBoundingClientRect().width);
      const holder = target.parentElement;
      holder.style.cssText += ';display:flex !important;flex-direction:column !important;align-items:flex-start !important';
      await new Promise((done) => setTimeout(done, 400));
      return { cls: String(target.className).split(' ')[0], before, after: Math.round(target.getBoundingClientRect().width) };
    });
  } catch (e) { return { hata: String(e).slice(0, 80) }; } finally { await c.close(); }
};
await Promise.all(Array.from({ length: 6 }, async () => { while (i < ids.length) { const id = ids[i++]; const [w, n] = [await measure('storybook', id), await measure('native', id)]; rows.push({ id, w, n }); } }));
await b.close();
for (const { id, w, n } of rows.sort((a, b) => a.id.localeCompare(b.id))) if (w.hata || n.hata || Math.abs(w.after - n.after) > Math.max(24, 0.12 * Math.max(w.after, n.after))) console.log(id.padEnd(34), 'web', w.hata ?? `${w.before}→${w.after} ${w.cls}`, '| native', n.hata ?? `${n.before}→${n.after}`);
console.log('bakılan', rows.length);
