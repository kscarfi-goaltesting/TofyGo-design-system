// node sheet.mjs <çıktı> <genişlik> <desen...> : webp'lerden temas baskısı
import { createRequire } from 'node:module';
import { readFileSync, globSync } from 'node:fs';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const [out, w, ...pat] = process.argv.slice(2);
const A = '/home/user/tofygo-design-system/kitap/.gitbook/assets/';
const files = pat.flatMap((x) => globSync(A + x)).sort();
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1900, height: 100 } });
await p.setContent(`<body style="margin:0;background:#f7f5ff;font:11px sans-serif;display:flex;flex-wrap:wrap;gap:6px;align-items:start">${files.map((n) => `<div style="width:${w}px;overflow:hidden">${n.slice(A.length).replace('.webp', '')}<br><img width=${w} src="data:image/webp;base64,${readFileSync(n).toString('base64')}"></div>`).join('')}`);
await p.waitForTimeout(800);
await p.screenshot({ path: '/tmp/claude-0/s/845220281294/scratchpad/kitap/' + out + '.png', fullPage: true });
await b.close(); console.log(files.length);
