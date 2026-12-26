import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const port of process.argv.slice(2)) { const p = await b.newPage(); const err = []; p.on('console', (m) => m.type() === 'error' && err.push(m.text().slice(0, 160)));
  await p.goto(`http://127.0.0.1:${port}/iframe.html?id=button--primary&viewMode=story`); await p.waitForTimeout(5000);
  console.log(port, await p.evaluate(() => document.querySelector('#storybook-root')?.textContent), err.slice(0, 2).join(' | ')); await p.close(); }
await b.close();
