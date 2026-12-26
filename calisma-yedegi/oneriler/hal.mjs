import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 390, height: 300 } });
p.on('pageerror', (e) => console.log('HATA', e.message.slice(0, 200)));
p.on('response', (r) => r.status() >= 400 && console.log(r.status(), r.url()));
for (const q of ['o=deneme&hal=once', 'o=deneme&hal=sonra&kitle=adult', 'o=damga']) {
  await p.goto(`http://127.0.0.1:6040/ekran.html?${q}`, { waitUntil: 'load' });
  await p.waitForTimeout(1500);
  console.log(q, await p.evaluate(() => [document.querySelector('[data-audience]')?.getAttribute('data-audience'), document.body.innerText.replace(/\s+/g, ' ').slice(0, 60)]));
}
await b.close();
