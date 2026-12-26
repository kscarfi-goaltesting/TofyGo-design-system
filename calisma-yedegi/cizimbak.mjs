import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readdirSync, readFileSync } from 'node:fs';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1180, height: 900 } });
const row = (b, k, w) => readdirSync(`/home/user/tofygo-design-system/brands/${b}/pictures/${k}`).filter((f) => f.endsWith('.svg')).map((f) => `<img style="width:${w}px;margin:3px" src="data:image/svg+xml;base64,${readFileSync(`/home/user/tofygo-design-system/brands/${b}/pictures/${k}/${f}`).toString('base64')}">`).join('');
await page.setContent(['kerte', 'pirpir'].map((b) => `<div style="background:#fff;padding:8px">${row(b, 'word', 40)}<br>${row(b, 'stamp', 70)}<br>${row(b, 'city-view', 130)}<br>${row(b, 'scene', 130)}</div>`).join('<hr>'));
await page.screenshot({ path: '/tmp/claude-0/s/845220281294/scratchpad/cizimbak.png', fullPage: true });
await browser.close();
