import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const [ad, taban] of [['web', 'http://127.0.0.1:6050/TofyGo-design-system/storybook'], ['native', 'http://127.0.0.1:6051/x/native']]) {
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto(`${taban}/iframe.html?id=audio-player--overview&viewMode=story`); await p.waitForSelector('[aria-label="Back 10 seconds"]', { timeout: 20000 });
  console.log(ad, await p.evaluate(() => [...document.querySelectorAll('[aria-label="Back 10 seconds"]')].slice(0, 2).map((x) => { const r = (e) => { const b = e.getBoundingClientRect(); return [Math.round(b.width), Math.round(b.height * 10) / 10]; }; return [r(x), ...[...x.children].map((c) => [c.tagName, ...r(c), getComputedStyle(c).lineHeight])]; })));
}
await b.close();
