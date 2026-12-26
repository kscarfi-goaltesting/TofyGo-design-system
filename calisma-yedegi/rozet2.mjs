import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const B = 'http://127.0.0.1:6056/TofyGo-design-system/native';
const read = (p) => p.evaluate(() => [...document.querySelectorAll('div')].filter((e) => { const s = getComputedStyle(e); return e.getAttribute('aria-hidden') === 'true' && s.position === 'absolute' && s.pointerEvents === 'none' && e.firstElementChild && getComputedStyle(e.firstElementChild).borderRadius.startsWith('9'); }).map((e) => `${e.getBoundingClientRect().width.toFixed(0)} ${e.innerText.trim() || 'ikon'}`).join(' | '));
for (const theme of ['light', 'dark']) for (const motion of ['reduce', 'no-preference']) for (const width of [390, 1280]) {
  const p = await b.newPage({ viewport: { width, height: 844 }, reducedMotion: motion });
  await p.goto(`${B}/iframe.html?viewMode=story&id=word-card--overview&globals=theme:${theme}`, { waitUntil: 'load' });
  await p.waitForTimeout(1800);
  const first = await read(p);
  await p.setViewportSize({ width: 390, height: 2000 }); await p.waitForTimeout(500);
  console.log(theme, motion, width, first, '->', await read(p));
  await p.close();
}
await b.close();
