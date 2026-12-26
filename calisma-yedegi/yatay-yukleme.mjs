import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const B = 'http://127.0.0.1:6050/TofyGo-design-system';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const [name, path] of [['TofyGo', ''], ['Kerte', 'marka/kerte/'], ['Pirpir', 'marka/pirpir/']]) {
  const page = await browser.newPage({ viewport: { width: 667, height: 375 }, reducedMotion: 'reduce' });
  await page.goto(`${B}/${path}storybook/iframe.html?id=loading-state--long&viewMode=story&globals=motion:reduce`);
  await page.waitForSelector('.ds-state-screen .ds-button'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(400);
  console.log(name, JSON.stringify(await page.evaluate(() => ({ sayfa: document.scrollingElement.scrollHeight, parca: [...document.querySelectorAll('.ds-state-screen, .ds-state-screen *')].filter((e) => !(e instanceof SVGElement) || e.tagName === 'svg').slice(0, 22).map((e) => { const r = e.getBoundingClientRect(); return `${e.className?.baseVal ?? e.className ?? e.tagName}:${Math.round(r.top)}-${Math.round(r.bottom)}`; }) }))));
  if (name === 'Pirpir') await page.screenshot({ path: `${process.env.S}/goz6/pirpir-yatay.png` });
  await page.close();
}
await browser.close();
