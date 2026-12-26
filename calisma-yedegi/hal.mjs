import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: 390, height: 300 } });
const base = process.argv[2];
let i = 0;
for (const status of ['default', 'correct', 'not-yet']) {
  await page.goto(`${base}/iframe.html?id=text-field--default&viewMode=story&args=status:${status};message:Read+it+once+more.&globals=theme:light;motion:reduce`, { waitUntil: 'load' });
  await page.waitForSelector('.tg-field__box');
  await page.waitForTimeout(700);
  console.log(status, await page.evaluate(() => { const b = document.querySelector('.tg-field__box'); return [b.dataset.status, document.querySelector('.tg-field')?.outerHTML.replace(/ d="[^"]{30,}"/g, ' d=…').slice(0, 900)]; }));
  await page.screenshot({ path: `${process.argv[3]}/hal-${i++}.png` });
}
await browser.close();
