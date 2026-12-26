// Resimleri alt alta dizer: node yigin.mjs çıktı.png genişlik dosya…
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const { chromium } = createRequire('/home/user/tofygo-design-system/package.json')('playwright');
const [out, w, ...files] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: +w, height: 400 } });
await p.setContent(`<body style="margin:6px;background:#555;font:12px sans-serif;color:#fff">${files.map((f) => `<div>${f.split('/').pop()}</div><img style="max-width:100%;display:block;margin-bottom:6px" src="data:image/png;base64,${readFileSync(f).toString('base64')}">`).join('')}`);
await p.waitForTimeout(200); await p.screenshot({ path: out, fullPage: true }); await b.close();
