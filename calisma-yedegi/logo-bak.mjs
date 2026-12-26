import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';
const R = '/home/user/tofygo-design-system/brands/pirpir/';
const font = readFileSync(R + 'fonts/Gabarito-Bold.woff2').toString('base64'), text = readFileSync(R + 'fonts/Nunito-Regular.woff2').toString('base64'), bold = readFileSync(R + 'fonts/Nunito-Bold.woff2').toString('base64');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1200, height: 420 } });
await p.setContent(`<style>@font-face{font-family:G;src:url(data:font/woff2;base64,${font})}@font-face{font-family:N;src:url(data:font/woff2;base64,${text})}@font-face{font-family:N;font-weight:700;src:url(data:font/woff2;base64,${bold})}body{margin:0;background:#f4f8ff;display:flex;gap:40px;padding:24px;color:#18244d}h1{font:40px/1.1 G;margin:0 0 12px}p{font:18px/1.5 N;max-width:360px}</style><div>${readFileSync(R + 'logo/lockup/horizontal.svg', 'utf8').replace('<svg ', '<svg width="420" ')}<br>${readFileSync(R + 'logo/lockup/stacked.svg', 'utf8').replace('<svg ', '<svg width="180" ')}</div><div><h1>Bugünlük bu kadar!</h1><h1>Şehirler: İzmir, Ağrı</h1><h1>You read it all!</h1><p>Çocuğun bugün okuduğu kelimeler burada durur. <b>Hesabını dilediğin zaman silebilirsin.</b> 0123456789</p></div>`);
await p.waitForTimeout(400); await p.screenshot({ path: '/tmp/claude-0/s/845220281294/scratchpad/durum/pirpir-logo.png' }); await b.close();
