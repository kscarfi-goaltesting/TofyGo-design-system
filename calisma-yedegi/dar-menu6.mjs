import { spawn } from 'node:child_process';
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const S = '/tmp/claude-0/s/845220281294/scratchpad/';
const server = spawn('node', ['/home/user/tofygo-design-system/scripts/lib/serve.ts', S + 'site-yeni', '6296', '/TofyGo-design-system'], { stdio: 'ignore' });
try {
  await new Promise((r) => setTimeout(r, 1200));
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  for (const [tag, css] of [['asil', ''], ['hareketsiz', '.ds-art{animation:none!important}'], ['tasma', '.ds-side-navigation__inside{overflow:visible!important}'], ['ikisi', '.ds-art{animation:none!important}.ds-side-navigation__inside{overflow:visible!important}'], ['kesme', '.ds-logo{clip-path:none!important;mask:none!important}']]) {
    const p = await b.newPage({ viewport: { width: 390, height: 844 } });
    await p.goto('http://127.0.0.1:6296/TofyGo-design-system/storybook/iframe.html?id=side-navigation--overview&viewMode=story', { waitUntil: 'load' });
    if (css) await p.addStyleTag({ content: css });
    await p.waitForFunction(() => document.querySelector('.ds-logo__icon[data-ready]'));
    await p.waitForTimeout(700);
    await p.screenshot({ path: `${S}dar6-${tag}.png`, clip: { x: 40, y: 936, width: 56, height: 56 }, fullPage: true });
    if (tag === 'asil') console.log(await p.evaluate(() => { const i = document.querySelector('.ds-logo__icon'); const s = getComputedStyle(i); return ['position', 'contain', 'contentVisibility', 'willChange', 'transform', 'clipPath', 'mask', 'overflow', 'opacity', 'filter', 'isolation'].map((k) => `${k}:${s[k]}`).join(' ') + ' | ' + JSON.stringify([...document.styleSheets].length); }));
    await p.close();
  }
  await b.close();
} finally { server.kill(); }
