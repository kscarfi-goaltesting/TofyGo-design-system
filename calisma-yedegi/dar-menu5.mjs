import { spawn } from 'node:child_process';
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const S = '/tmp/claude-0/s/845220281294/scratchpad/';
const server = spawn('node', ['/home/user/tofygo-design-system/scripts/lib/serve.ts', S + 'site-yeni', '6296', '/TofyGo-design-system'], { stdio: 'ignore' });
try {
  await new Promise((r) => setTimeout(r, 1500));
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  for (const [tag, h, opts] of [['e-kaydir', 844, { fullPage: true, animations: 'disabled' }]]) {
    const p = await b.newPage({ viewport: { width: 390, height: h } });
    await p.goto('http://127.0.0.1:6296/TofyGo-design-system/storybook/iframe.html?id=side-navigation--overview&viewMode=story', { waitUntil: 'load' });
    await p.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount);
    await p.waitForTimeout(1200);
    const box = await p.evaluate(() => { const r = document.querySelector('.ds-logo__icon').getBoundingClientRect(); return { x: r.x - 12, y: r.y - 12, width: 56, height: 56 }; });
    await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) { scrollTo(0, y); await new Promise(requestAnimationFrame); await new Promise(requestAnimationFrame); } scrollTo(0, 0); }); await p.waitForTimeout(300);
    console.log(tag, JSON.stringify(box), await p.evaluate(() => { const i = document.querySelector('.ds-logo__icon'); return JSON.stringify([getComputedStyle(i).animation, getComputedStyle(i.firstElementChild).cssText.slice(0, 10), getComputedStyle(i).contentVisibility, i.getAnimations().map((a) => [a.playState, a.currentTime, a.animationName])]); }));
    await p.screenshot({ path: `${S}dar4-${tag}.png`, clip: box, ...opts });
    await p.close();
  }
  await b.close();
} finally { server.kill(); }
