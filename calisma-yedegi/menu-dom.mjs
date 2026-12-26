import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
for (const port of [6006, 6007]) {
  const p = await b.newPage({ viewport: { width: 320, height: 300 }, deviceScaleFactor: 1 });
  await p.goto(`http://localhost:${port}/iframe.html?id=navigation-bar--five-items&viewMode=story`, { waitUntil: 'load' });
  await p.waitForTimeout(3000);
  console.log(port, await p.evaluate(() => ({ web: !!document.querySelector('.tg-navigation-bar'), tops: [...new Set([...document.querySelectorAll('[role=tab],.tg-navigation-bar button')].map((e) => Math.round(e.getBoundingClientRect().top)))], widths: [...document.querySelectorAll('[role=tab],.tg-navigation-bar button')].map((e) => Math.round(e.getBoundingClientRect().width * 10) / 10) })));
  await p.screenshot({ path: `tasarim/menu-${port}.png` });
}
await b.close();
