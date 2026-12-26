import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' }); const p = await b.newPage({ viewport: { width: 390, height: 900 } });
await p.goto(`http://localhost:6007/iframe.html?id=${process.argv[2]}&viewMode=story`); await p.waitForSelector('#storybook-root *'); await p.waitForTimeout(800);
await p.setViewportSize({ width: 320, height: 900 });
const m = () => p.evaluate(() => Math.max(...[...document.querySelectorAll('#storybook-root *')].map((e) => e.getBoundingClientRect().right)));
const t0 = Date.now(); for (let i = 0; i < 12; i++) { console.log(Date.now() - t0, 'ms', await m()); await p.waitForTimeout(i < 6 ? 30 : 150); }
await b.close();
