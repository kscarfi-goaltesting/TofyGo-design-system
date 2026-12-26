// Bandın butonu dar yerde: iki önizleme, verilen genişlikler ve yazı boyu.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [out, web, native] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const [name, base] of [['web', web], ['native', native]])
  for (const [width, text] of [[320, 100], [390, 100], [320, 200], [600, 100]]) {
    const p = await b.newPage({ viewport: { width, height: 900 } });
    await p.goto(`${base}/iframe.html?id=banner--overview&viewMode=story&globals=text:${text}`, { waitUntil: 'load' });
    await p.waitForTimeout(1500);
    const split = await p.evaluate(() => {
      const bad = [];
      for (const button of document.querySelectorAll('button, [role=button]')) {
        const walker = document.createTreeWalker(button, NodeFilter.SHOW_TEXT);
        for (let n = walker.nextNode(); n; n = walker.nextNode()) for (const m of n.textContent.matchAll(/\S+/g)) {
          const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
          if (new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size > 1) bad.push(m[0]);
        }
      }
      return { bad, wide: document.documentElement.scrollWidth - innerWidth };
    });
    console.log(name, width, text, JSON.stringify(split));
    await p.screenshot({ path: `${out}/${name}-${width}-${text}.png` });
    await p.close();
  }
await b.close();
