import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1620, height: 860 } });
await p.setContent(`<body style="margin:8px;display:flex;gap:8px;background:#999">${['acik-1','acik-2','koyu-1','koyu-2'].map((n) => `<img width=390 height=844 src="data:image/png;base64,${readFileSync(`/tmp/claude-0/s/845220281294/scratchpad/kur-${n}.png`).toString('base64')}">`).join('')}`);
await p.screenshot({ path: '/tmp/claude-0/s/845220281294/scratchpad/kur-yan.png' }); await b.close();
