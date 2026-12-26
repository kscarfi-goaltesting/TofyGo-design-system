import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const [out, ids, base = 'http://127.0.0.1:6022/storybook', width = '1280'] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: Number(width), height: 1000 } });
for (const id of ids.split(',')) { await p.goto(`${base}/iframe.html?viewMode=docs&id=${id}--belge`); await p.locator('#parcalar').scrollIntoViewIfNeeded(); await p.waitForTimeout(2000); await p.locator('.doc-anatomy__stage').screenshot({ path: `${out}/parca-${id}.png` }); }
await b.close();
