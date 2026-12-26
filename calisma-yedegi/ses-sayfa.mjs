import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const base = 'http://127.0.0.1:6023/TofyGo-design-system/storybook';
const ids = Object.keys((await (await fetch(`${base}/index.json`)).json()).entries).filter((k) => /ses|sound/.test(k) && /belge|docs/.test(k));
console.log(ids.join(' '));
for (const [w, name] of [[1280, 'genis'], [390, 'dar']]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } });
  p.on('pageerror', (e) => console.log('HATA', e.message.slice(0, 200)));
  await p.goto(`${base}/iframe.html?id=${process.argv[2] ?? ids[0]}&viewMode=docs&globals=sound:on`);
  await p.waitForSelector('.doc-h2, .doc-title, #storybook-docs h1', { timeout: 30000 });
  await p.waitForTimeout(2500);
  const h = await p.evaluate(() => document.documentElement.scrollHeight);
  console.log(name, h, await p.evaluate(() => [...document.querySelectorAll('#storybook-docs h1,#storybook-docs h2,#storybook-docs h3')].map((e) => e.textContent).join(' | ')));
  await p.screenshot({ path: `${process.argv[3]}-${name}.png`, clip: { x: 0, y: 0, width: w, height: Math.min(h, w > 400 ? 2400 : 3000) }, fullPage: true });
  await p.close();
}
await b.close();
