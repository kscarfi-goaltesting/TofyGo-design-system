import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1280, height: 1000 } });
await p.goto('http://127.0.0.1:6022/storybook/iframe.html?viewMode=docs&id=button--belge&globals=platform:native'); await p.waitForSelector('.doc-play__props'); await p.waitForTimeout(3000);
await p.locator('.doc-play__props').scrollIntoViewIfNeeded(); await p.waitForTimeout(800);
await p.screenshot({ path: process.argv[2] });
await b.close();
