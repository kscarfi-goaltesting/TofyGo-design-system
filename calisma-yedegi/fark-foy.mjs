// Fark görüntülerini tek sayfada yan yana dizer: node fark-foy.mjs çıktı.png yükseklik ad…
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';
const [out, h, ...names] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1900, height: 600 } });
await p.setContent(`<body style="margin:0;background:#777;font:12px sans-serif;color:#fff;display:flex;flex-wrap:wrap;gap:8px;padding:8px;align-items:flex-start">${names.map((n) => `<div><div>${n.split('/').pop()}</div><img style="max-height:${h}px;max-width:940px;display:block" src="data:image/png;base64,${readFileSync(n).toString('base64')}"></div>`).join('')}</body>`);
await p.waitForTimeout(400);
await p.screenshot({ path: out, fullPage: true });
await b.close();
