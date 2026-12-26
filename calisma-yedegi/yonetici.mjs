import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const n of ['storybook', 'native']) {
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  p.on('pageerror', (e) => console.log(n, 'hata', e.message.slice(0, 200)));
  await p.goto(`http://127.0.0.1:6056/TofyGo-design-system/${n}/`);
  await p.waitForTimeout(7000);
  console.log(n, p.url());
  console.log(n, await p.evaluate(() => ({ frames: [...document.querySelectorAll('iframe')].map((f) => f.id + ' ' + f.src.slice(0, 160)), tree: [...document.querySelectorAll('[id*=explorer],[id*=tree],[role=tree]')].map((e) => e.tagName + '#' + e.id).slice(0, 8), items: document.querySelectorAll('[data-item-id]').length, first: document.querySelector('[data-item-id]')?.outerHTML.slice(0, 160) })));
  for (const f of p.frames().slice(1)) console.log(n, 'çerçeve', await f.evaluate(() => ({ h1: [...document.querySelectorAll('h1')].map((h) => h.innerText).slice(0, 3), body: document.body.className.slice(0, 80), text: document.body.innerText.slice(0, 120) })).catch((e) => e.message));
  await p.screenshot({ path: `yonetici-${n}.png` });
  await p.close();
}
await b.close();
