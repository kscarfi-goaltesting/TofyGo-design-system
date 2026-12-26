// node m.mjs <çıktı> <sütun> <ad>... : resimleri yan yana koyar
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const [out, w, ...names] = process.argv.slice(2);
const D = '/tmp/claude-0/s/845220281294/scratchpad/kitap/';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1900, height: 100 } });
await p.setContent(`<body style="margin:0;background:#888;display:flex;flex-wrap:wrap;gap:12px;align-items:start">${names.map((n) => `<img width=${w} src="data:image/png;base64,${readFileSync(D + n + '.png').toString('base64')}">`).join('')}`);
await p.waitForTimeout(500);
await p.screenshot({ path: D + out + '.png', fullPage: true });
await b.close();
