import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';
const [out, ...files] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: files.length * 380 + 20, height: 830 } });
await p.setContent(`<body style="margin:10px;display:flex;gap:16px;background:#ccc;font:14px sans-serif">${files.map((f) => `<div>${f.split('/').slice(-2).join('/')}<br><img style="width:357px" src="data:image/webp;base64,${readFileSync(f).toString('base64')}"></div>`).join('')}`);
await p.waitForTimeout(300);
await p.screenshot({ path: out });
await b.close();
