// Başarı anı, kaydırma geri alınınca nasıl görünür?
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
await p.goto('http://127.0.0.1:6006/iframe.html?id=ekranlar-konusma--default&viewMode=story');
await p.getByRole('button', { name: /umbrella/i }).last().waitFor({ timeout: 40000 }); await p.waitForTimeout(800);
for (let n = 0; n < 3; n++) {
  await p.getByRole('button', { name: /umbrella|finish/i }).last().click(); await p.waitForTimeout(700);
  const stop = p.getByRole('button', { name: /finish/i }).last(); if (await stop.count()) await stop.click({ force: true });
  await p.waitForTimeout(2600);
}
await p.screenshot({ path: 'juri/duzelen/dur-kaymis.png' });
await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(400);
await p.screenshot({ path: 'juri/duzelen/dur-yerinde.png' });
await p.evaluate(() => { document.querySelector('.ds-speak-button').style.visibility = 'hidden'; }); await p.waitForTimeout(200);
await p.screenshot({ path: 'juri/duzelen/dur-gizli.png' });
await b.close();
