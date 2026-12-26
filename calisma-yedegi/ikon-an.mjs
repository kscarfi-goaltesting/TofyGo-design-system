// node ikon-an.mjs çıktı.png hikâye seçici… : düğmeye basar, 0/60/120/200/300/420 ms'de kare alır
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { execFileSync } from 'node:child_process';
const [out, base, id, ...sel] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 390, height: 700 }, deviceScaleFactor: 4 });
await p.goto(`${base}/iframe.html?id=${id}&viewMode=story&globals=audience:adult;theme:light`);
await p.waitForSelector(sel[0], { timeout: 30000 }); await p.waitForTimeout(800);
const files = [];
for (const [k, s] of sel.entries()) {
  const el = p.locator(s).first();
  await el.scrollIntoViewIfNeeded(); await el.click(); 
  const total = await p.evaluate(() => { const a = document.getAnimations().filter((x) => x.effect?.target?.closest?.('svg')); a.forEach((x) => x.pause()); globalThis.__a = a; return a.length; });
  console.log(s, 'svg canlandırması', total);
  for (const t of [0, 80, 140, 220, 320]) {
    await p.evaluate((ms) => globalThis.__a.forEach((x) => { x.currentTime = ms; }), t);
    const f = `/tmp/claude-0/s/845220281294/scratchpad/ikon-an-${k}-${t}.png`; await el.screenshot({ path: f }); files.push(f);
  }
  await p.evaluate(() => globalThis.__a.forEach((x) => x.finish()));
  await p.waitForTimeout(700);
}
await b.close();
execFileSync('node', ['/tmp/claude-0/s/845220281294/scratchpad/yanyana.mjs', out, '130', ...files]);
