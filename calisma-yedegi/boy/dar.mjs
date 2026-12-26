// node dar.mjs çıktı.png klasör [--baslangic dp] hikâye… : sekizli kolaj, her görüntü 190 px, 1180 px'lik dilim
import { existsSync, readFileSync } from 'node:fs';
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const args = process.argv.slice(2);
const from = args.includes('--baslangic') ? Number(args.splice(args.indexOf('--baslangic'), 2)[1]) : 0;
const [out, dir, ...ids] = args;
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 8 * 196, height: 600 } });
const cell = (id) => { const f = `${dir}/${id.includes('--') ? id : `${id}--overview`}-light.png`; return `<figure><figcaption>${id}</figcaption><div>${existsSync(f) ? `<img src="data:image/png;base64,${readFileSync(f).toString('base64')}">` : 'yok'}</div></figure>`; };
await p.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(8,190px);gap:6px;background:#555}figure{margin:0}div{height:1180px;overflow:hidden;background:#777}img{width:190px;display:block;margin-top:${-from * 190 / 360}px}figcaption{font:11px sans-serif;background:#222;color:#fff;padding:2px 6px}</style>${ids.map(cell).join('')}`);
await p.waitForTimeout(300);
await p.screenshot({ path: out, fullPage: true });
await b.close();
