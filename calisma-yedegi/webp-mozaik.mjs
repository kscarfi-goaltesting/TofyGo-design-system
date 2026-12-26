import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const [out, cols, width, ...files] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: Number(cols) * (Number(width) + 8) + 8, height: 800 } });
await p.setContent(`<body style="margin:8px;font:12px sans-serif;background:#999;columns:${cols};column-gap:8px">${files.map((f) => `<figure style="margin:0 0 8px;break-inside:avoid"><figcaption>${f.split('/').slice(-2).join('/')}</figcaption><img style="width:${width}px;display:block;background:${f.includes('koyu') ? '#241640' : '#f7f5ff'}" src="data:image/webp;base64,${readFileSync(f).toString('base64')}"></figure>`).join('')}</body>`);
await p.waitForTimeout(500); await p.screenshot({ path: out, fullPage: true }); await b.close();
