// Üç markada kısa gün adlarının eni (14 px yardımcı yazı ve kalın hâli), iki dilde.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const base = 'http://127.0.0.1:6052/TofyGo-design-system';
for (const [ad, yol] of [['tofygo', ''], ['kerte', '/marka/kerte'], ['pirpir', '/marka/pirpir']]) {
  const p = await b.newPage({ viewport: { width: 390, height: 800 } });
  await p.goto(`${base}${yol}/storybook/iframe.html?id=visited-days--default&viewMode=story`);
  await p.waitForSelector('.ds-visited-days__day');
  await p.evaluate(() => document.fonts.ready);
  console.log(ad, JSON.stringify(await p.evaluate(async () => {
    const root = document.querySelector('.ds-visited-days');
    const out = {};
    for (const [locale] of [['en'], ['tr']]) {
      const names = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' }).format(Date.UTC(2024, 0, 1 + i)));
      for (const type of ['helper', 'helper-strong']) {
        const w = names.map((name) => { const s = document.createElement('span'); s.style.cssText = `position:absolute;white-space:nowrap;font:var(--ds-type-${type})`; s.textContent = name; root.append(s); return s; });
        await Promise.all(names.map((n) => document.fonts.load(getComputedStyle(w[0]).font, n)));
        out[`${locale} ${type}`] = w.map((s, i) => `${names[i]} ${s.getBoundingClientRect().width.toFixed(1)}`).join(', ');
        w.forEach((s) => s.remove());
      }
    }
    return out;
  }), null, 1));
  await p.close();
}
await b.close();
