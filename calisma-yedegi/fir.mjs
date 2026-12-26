import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readFileSync, readdirSync } from 'node:fs';
const R='/home/user/tofygo-design-system/';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 900, height: 260 }, deviceScaleFactor: 2 });
const em = readFileSync(R+'brands/pirpir/emblem/emblem.svg','utf8');
const dir = R+'brands/pirpir/dist/icons/svg/'; let icons='';
try { icons = readdirSync(dir).filter((f)=>/^(emblem|emblem-trail|passport-stamp)\.svg$/.test(f)).map((f)=>[24,40,80].map((s)=>`<img width=${s} height=${s} src="data:image/svg+xml;utf8,${encodeURIComponent(readFileSync(dir+f,'utf8'))}">`).join(' ')).join(' &nbsp; '); } catch (e) { icons = String(e).slice(0,120); }
await p.setContent(`<body style="margin:16px;background:#fff;font:14px sans-serif"><div style="display:flex;gap:24px;align-items:end"><div style="width:200px">${em}</div><div style="width:64px">${em}</div><div style="width:32px">${em}</div><div>${icons}</div></div></body>`);
await p.screenshot({ path: '/tmp/claude-0/s/845220281294/scratchpad/fir.png' }); await b.close();
