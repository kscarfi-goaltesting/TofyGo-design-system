// node once-sonra.mjs çıktı.png <ek> <genişlik> <sütun> kimlik… : önce | sonra yan yana
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { existsSync, readFileSync } from 'node:fs';
const [, , out, suffix, width, cols, ...ids] = process.argv;
const S = '/tmp/claude-0/s/845220281294/scratchpad/';
const img = (dir, id) => { const f = `${S}${dir}/${id}-${suffix}.png`; return existsSync(f) ? `<img style="width:${width}px;max-height:640px;object-fit:cover;object-position:top" src="data:image/png;base64,${readFileSync(f).toString('base64')}">` : `<div style="width:${width}px">yok</div>`; };
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: cols * (2 * +width + 20) + 10, height: 800 } });
await p.setContent(`<body style="margin:6px;background:#777;color:#fff;font:13px sans-serif;display:grid;grid-template-columns:repeat(${cols},max-content);gap:12px;align-items:start">${ids.map((id) => `<div><b>${id.replace('--overview', '')}</b><div style="display:flex;gap:3px;align-items:start">${img('once-yeni', id)}${img('gorsel-son', id)}</div></div>`).join('')}`);
await p.screenshot({ path: out, fullPage: true });
await b.close();
