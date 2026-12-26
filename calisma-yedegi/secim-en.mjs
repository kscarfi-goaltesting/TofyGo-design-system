// Görünüm seçimi hangi sözle, hangi ende tek satırda kalır?
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
await p.goto('http://127.0.0.1:6006/iframe.html?id=ekranlar-ayarlar--default&viewMode=story'); await p.waitForSelector('.ds-segmented-control'); await p.evaluate(() => document.fonts.ready);
for (const word of ['Same as device', 'Automatic', 'Device']) for (const w of [320, 344, 360, 375, 390]) {
  await p.setViewportSize({ width: w, height: 844 }); await p.waitForTimeout(150);
  await p.evaluate((word) => { const walk = document.createTreeWalker(document.querySelector('.ds-segmented-control'), 4); let n; while ((n = walk.nextNode())) if (n.data.trim() === (window.kelime ?? 'Same as device')) n.data = word; window.kelime = word; }, word); await p.waitForTimeout(250);
  console.log(word, w, await p.evaluate(() => { const c = document.querySelector('.ds-segmented-control'); const tops = [...c.querySelectorAll('label, [role=radio]')].map((e) => Math.round(e.getBoundingClientRect().top)); return `${Math.round(c.getBoundingClientRect().width)} px, satır ${new Set(tops).size}`; }));
}
await b.close();
