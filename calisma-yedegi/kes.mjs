// node kes.mjs girdi.png çıktı.png x y w h [ölçek]
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const [,, inp, out, x, y, w, h, k = '1'] = process.argv;
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: Math.round(w * k), height: Math.round(h * k) } });
await p.setContent(`<body style="margin:0;overflow:hidden"><img src="data:image/png;base64,${readFileSync(inp).toString('base64')}" style="position:absolute;transform-origin:0 0;transform:scale(${k}) translate(${-x}px,${-y}px)">`);
await p.waitForTimeout(150);
await p.screenshot({ path: out });
await b.close();
