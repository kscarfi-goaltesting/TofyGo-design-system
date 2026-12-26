import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const id of ['character-stage--hello', 'sound-welcome--default']) for (const p of ['storybook', 'native']) {
  const page = await b.newPage();
  await page.goto(`http://127.0.0.1:6050/TofyGo-design-system/marka/kerte/${p}/iframe.html?id=${id}&viewMode=story`); await page.waitForTimeout(2500);
  console.log(id, p, JSON.stringify(await page.evaluate(() => ({ yazi: document.querySelector('#storybook-root').innerText.trim(), html: document.querySelector('#storybook-root').innerHTML.slice(0, 500) }))));
  await page.close();
}
await b.close();
