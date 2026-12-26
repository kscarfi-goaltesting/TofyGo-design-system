import { spawn } from 'node:child_process';
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const S = '/tmp/claude-0/s/845220281294/scratchpad/';
const server = spawn('node', ['/home/user/tofygo-design-system/scripts/lib/serve.ts', S + 'site-yeni', '6296', '/TofyGo-design-system'], { stdio: 'ignore' });
try {
  await new Promise((r) => setTimeout(r, 1500));
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  for (const size of [{ width: 390, height: 844 }, { width: 1280, height: 900 }]) {
    const p = await b.newPage({ viewport: size });
    p.on('requestfailed', (r) => console.log('düştü', r.url().slice(-60)));
    p.on('console', (m) => m.type() !== 'log' && console.log(m.type(), m.text().slice(0, 200)));
    await p.goto('http://127.0.0.1:6296/TofyGo-design-system/storybook/iframe.html?id=side-navigation--overview&viewMode=story', { waitUntil: 'load' });
    await p.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount);
    for (const ms of [300, 1000, 2500]) { await p.waitForTimeout(ms); console.log(size.width, ms, await p.evaluate(() => { const i = document.querySelector('.ds-logo__icon'); return [i?.dataset.ready, i?.innerHTML.length, i?.getBoundingClientRect().y].join(' '); })); }
    await p.screenshot({ path: `${S}dar3-${size.width}.png`, fullPage: true, animations: 'disabled' });
  }
  await b.close();
} finally { server.kill(); }
