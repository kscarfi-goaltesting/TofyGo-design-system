import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 320, height: 800 } });
await p.goto('http://127.0.0.1:6051/TofyGo-design-system/baslangic/kurulum/');
await p.waitForTimeout(600);
console.log(await p.evaluate(() => {
  const w = document.documentElement.clientWidth;
  const out = [`belge ${document.documentElement.scrollWidth} / ${w}`];
  for (const el of document.querySelectorAll('main *')) {
    const r = el.getBoundingClientRect();
    if (r.width && r.right > w + 1) {
      let clip = el.parentElement, clipped = false;
      while (clip) { const o = getComputedStyle(clip).overflowX; if (o !== 'visible' && clip !== document.documentElement && clip !== document.body) { clipped = true; break; } clip = clip.parentElement; }
      if (!clipped) out.push(`${el.tagName}.${el.getAttribute('class') ?? ''} ${Math.round(r.left)}-${Math.round(r.right)} «${(el.textContent ?? '').trim().slice(0, 40)}» üst: ${el.parentElement.tagName}.${el.parentElement.className?.baseVal ?? el.parentElement.className}`);
    }
  }
  return out.slice(0, 14).join('\n');
}));
await b.close();
