// ButtonGroup'un takıldığı sırayı arar: adımlar arası bekleme rastgele, işlemci yavaş. Takılan hâl 1,2 sn sonra da taşıyorsa sayılır.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const base = process.argv[2]; const until = Date.now() + Number(process.argv[3] ?? 80) * 1000; const slow = Number(process.argv[4] ?? 12);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
let bad = 0, n = 0;
let seed = 7; const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
await Promise.all([1, 2, 3].map(async () => {
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const cdp = await p.context().newCDPSession(p);
  await p.goto(`${base}/iframe.html?id=button-group--narrow&viewMode=story`);
  await p.waitForSelector('[role=group]');
  await p.evaluate(() => document.fonts.ready);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: slow });
  while (Date.now() < until) {
    const steps = [];
    const go = async (width, size) => { const ms = Math.round(rnd() * 90); steps.push(`${width}/${size}+${ms}`); await p.setViewportSize({ width, height: 844 }); await p.evaluate((s) => { document.documentElement.style.fontSize = s; }, size); await p.waitForTimeout(ms); };
    await go(390, ''); await go(1920, ''); await go(360, '200%'); await go(390, '200%'); await go(1280, '200%');
    await p.waitForTimeout(500);
    n++;
    const over = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if ((await over()) > 0) {
      await p.waitForTimeout(1200);
      const still = await over();
      if (still > 0) { bad++; console.log(still, steps.join('  '), JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('[role=group] button,[role=group] [role=button]')].map((x) => { const r = x.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width)]; })))); }
      else console.log('geç oturdu', steps.join('  '));
    }
  }
}));
console.log('takıldı', bad, '/', n);
await b.close();
