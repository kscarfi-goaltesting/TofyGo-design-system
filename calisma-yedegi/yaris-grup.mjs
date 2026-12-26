// ButtonGroup: denetçinin adımları (320…1920, sonra %200 yazıyla 360, 390, 1280), işlemci yavaşken. Her turda sonda yana taşma var mı?
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const base = process.argv[2]; const rounds = Number(process.argv[3] ?? 8); const slow = Number(process.argv[4] ?? 6);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
const cdp = await p.context().newCDPSession(p);
let bad = 0;
for (let i = 0; i < rounds; i++) {
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  await p.setViewportSize({ width: 390, height: 844 });
  await p.goto(`${base}/iframe.html?id=button-group--narrow&viewMode=story`);
  await p.waitForSelector('[role=group]');
  await p.evaluate(() => document.fonts.ready);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: slow });
  for (const width of [320, 1280, 1920]) { await p.setViewportSize({ width, height: 844 }); await p.waitForTimeout(30); }
  for (const width of [360, 390, 1280]) {
    await p.setViewportSize({ width, height: 844 });
    await p.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    await p.waitForTimeout(60);
    await p.waitForTimeout(700);
    const got = await p.evaluate(() => {
      const g = document.querySelector('[role=group]');
      const parts = [...g.querySelectorAll('button,[role=button]')].map((x) => { const r = x.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width)]; });
      return { over: document.documentElement.scrollWidth - innerWidth, parts };
    });
    if (got.over > 0) { bad++; console.log(i, width, JSON.stringify(got)); }
  }
}
console.log('bozuk', bad, '/', rounds * 3);
await b.close();
