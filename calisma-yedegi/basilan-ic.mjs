// Basılan parçanın sıfırladığı özel değişkenlerden, dışında (aynı bileşenin kökünde) yazılıp içinde okunanları bulur.
//   SITE=<site kökü> node basilan-ic.mjs
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const site = process.env.SITE.replace(/\/$/, '');
const names = ['--_line', '--_pressed', '--_within', '--_state-border', '--_state-fill', '--_state-line'];
const index = await (await fetch(`${site}/storybook/index.json`)).json();
const ids = Object.values(index.entries).filter((e) => e.type === 'story').map((e) => e.id);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const found = new Map();
const queue = [...ids];
const work = async () => {
  const p = await (await b.newContext({ viewport: { width: 840, height: 844 }, reducedMotion: 'reduce' })).newPage();
  while (queue.length) {
    const id = queue.shift();
    try {
      await p.goto(`${site}/storybook/iframe.html?id=${id}&viewMode=story`, { waitUntil: 'load', timeout: 45000 });
      await p.waitForSelector('#storybook-root > *', { state: 'attached', timeout: 30000 });
      const hits = await p.evaluate((names) => {
        // Hangi seçici hangi değişkeni yazıyor ya da okuyor
        const rules = [];
        const walk = (list) => { for (const r of list) { if (r.selectorText) rules.push(r); if (r.cssRules) walk(r.cssRules); } };
        for (const sheet of document.styleSheets) { try { walk(sheet.cssRules); } catch {} }
        const out = [];
        const matches = (el, selector) => { try { return el.matches(selector.replace(/::?(before|after|placeholder|backdrop)/g, '')); } catch { return false; } };
        for (const press of document.querySelectorAll('.ds-press')) {
          for (const name of names) {
            const inside = [press, ...press.querySelectorAll('*')];
            const readers = inside.filter((el) => !(el !== press && el.closest('.ds-press') !== press)).filter((el) => rules.some((r) => r.cssText.includes(`var(${name}`) && matches(el, r.selectorText)));
            for (const el of readers) {
              // Basılan parça ile okuyan arasında (ikisi dahil) kendi yazanı var mı
              let node = el, own = false;
              while (node) { if (rules.some((r) => r.style?.getPropertyValue(name) && r.style.getPropertyValue(name).trim() !== 'initial' && matches(node, r.selectorText))) { own = true; break; } if (node === press) break; node = node.parentElement; }
              if (own) continue;
              // Dışarıda, aynı bileşenin kökünde yazılmış mı
              let up = press.parentElement, writer = null;
              while (up && up.id !== 'storybook-root') { if (rules.some((r) => r.style?.getPropertyValue(name) && r.style.getPropertyValue(name).trim() !== 'initial' && matches(up, r.selectorText))) { writer = up; break; } up = up.parentElement; }
              if (writer) out.push(`${name} | okuyan .${String(el.className.baseVal ?? el.className).split(' ')[0]} | basılan .${press.className.split(' ')[0]} | dışarıda yazan .${String(writer.className).split(' ')[0]}`);
            }
          }
        }
        return [...new Set(out)];
      }, names);
      for (const hit of hits) found.set(hit, [...(found.get(hit) ?? []), id]);
    } catch (error) { console.log('açılmadı', id, String(error).slice(0, 80)); }
  }
};
await Promise.all(Array.from({ length: 5 }, work));
for (const [hit, where] of [...found].sort()) console.log(hit, '|', where.length, 'hikâye |', where.slice(0, 3).join(' '));
console.log('bitti', ids.length);
await b.close();
