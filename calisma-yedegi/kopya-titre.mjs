import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const base = 'http://127.0.0.1:6052/TofyGo-design-system';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const yol of ['storybook', 'native']) {
  const p = await b.newPage({ viewport: { width: 390, height: 500 } });
  await p.goto(`${base}/${yol}/iframe.html?id=copy-button--done&viewMode=story`);
  await p.waitForFunction(() => document.querySelector('#storybook-root')?.textContent?.includes('Copied'));
  await p.waitForTimeout(800);
  console.log(yol, JSON.stringify(await p.evaluate(() => new Promise((done) => {
    const out = []; const t0 = performance.now();
    const walk = document.createTreeWalker(document.querySelector('#storybook-root'), NodeFilter.SHOW_TEXT); const nodes = [];
    for (let n = walk.nextNode(); n; n = walk.nextNode()) if (/Copied|Copy class/.test(n.textContent)) nodes.push(n.parentElement);
    const see = (el) => { let o = 1; for (let x = el; x && x.id !== 'storybook-root'; x = x.parentElement) o *= Number(getComputedStyle(x).opacity); return o; };
    const step = () => { out.push(nodes.map((n) => `${n.textContent.slice(0, 6)}:${see(n).toFixed(2)}`).join(' ')); performance.now() - t0 < 2600 ? requestAnimationFrame(step) : done(Object.entries(out.reduce((all, x) => ({ ...all, [x]: (all[x] ?? 0) + 1 }), {}))); };
    requestAnimationFrame(step);
  }))));
  await p.close();
}
await b.close();
