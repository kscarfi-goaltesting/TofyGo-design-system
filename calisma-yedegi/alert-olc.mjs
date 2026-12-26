// Alert ve Banner'ın eylemi hangi genişlikte yana geçiyor? İki platformda, kabın genişliği adım adım.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const T = 'http://127.0.0.1:6022/TofyGo-design-system';
for (const [ad, taban] of [['web', `${T}/storybook`], ['native', `${T}/native`]]) {
  for (const w of [480, 560, 600, 620, 632, 640, 660, 700, 760, 840, 1024, 1280]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    await p.goto(`${taban}/iframe.html?id=alert--overview&viewMode=story&globals=theme:light`, { waitUntil: 'networkidle' });
    const r = await p.evaluate(() => {
      const button = [...document.querySelectorAll('button,[role="button"]')].find((e) => /Save again|Open|Update|Turn on|Settings/.test(e.textContent));
      const box = button?.getBoundingClientRect();
      let up = button;
      while (up && up.parentElement && up.getBoundingClientRect().width < 250) up = up.parentElement;
      // Kutunun kendisi: zemini olan en yakın üst öge
      let k = button?.parentElement;
      while (k && getComputedStyle(k).backgroundColor === 'rgba(0, 0, 0, 0)') k = k.parentElement;
      const kb = k?.getBoundingClientRect();
      return { ad: button?.textContent, sol: Math.round(box?.left - kb?.left), ust: Math.round(box?.top - kb?.top), kutu: [Math.round(kb?.width), Math.round(kb?.height)] };
    });
    console.log(ad, w, JSON.stringify(r));
    await p.close();
  }
}
await b.close();
