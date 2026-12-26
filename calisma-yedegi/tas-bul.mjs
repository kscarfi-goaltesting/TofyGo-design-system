import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 320, height: 800 } });
await p.goto('http://127.0.0.1:6051/TofyGo-design-system/baslangic/kurulum/');
await p.waitForTimeout(600);
console.log(await p.evaluate(() => {
  const doc = document.documentElement, out = [];
  let at = document.body;
  // Gizlenince taşmayı bitiren çocuğa in, en içtekine kadar.
  for (let depth = 0; depth < 30; depth++) {
    const guilty = [...at.children].find((el) => { const old = el.style.display; el.style.setProperty('display', 'none', 'important'); const fixed = doc.scrollWidth <= doc.clientWidth; el.style.display = old; return fixed; });
    if (!guilty) break;
    const r = guilty.getBoundingClientRect();
    out.push(`${guilty.tagName}.${guilty.getAttribute('class') ?? ''} ${Math.round(r.left)}-${Math.round(r.right)} pos:${getComputedStyle(guilty).position} of:${getComputedStyle(guilty).overflowX} «${(guilty.textContent ?? '').trim().slice(0, 50)}»`);
    at = guilty;
  }
  return out.join('\n');
}));
await b.close();
