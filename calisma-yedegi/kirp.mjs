import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';
const [out, h, ...files] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 760 * files.length, height: Number(h) } });
await p.setContent(`<body style="margin:0;display:flex;gap:10px;background:#888">${files.map((f) => `<div style="width:750px;height:${h}px;overflow:hidden"><img style="width:750px" src="data:image/png;base64,${readFileSync(f).toString('base64')}"></div>`).join('')}</body>`);
await p.waitForTimeout(300);
await p.screenshot({ path: out });
await b.close();
