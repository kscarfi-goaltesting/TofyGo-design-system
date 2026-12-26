import { createRequire } from 'node:module';
import { readFileSync, readdirSync, writeFileSync, statSync } from 'node:fs';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage(); const A = '/home/user/tofygo-design-system/kitap/.gitbook/assets/';
const cut = Date.now() - 45 * 60e3; let n = 0;
for (const f of readdirSync(A, { recursive: true }).filter((f) => f.endsWith('.webp') && !f.includes('parcalar') && !f.startsWith('bilesen/table'))) {
  const old = readFileSync(A + f);
  const r = await p.evaluate(async (d) => { const bm = await createImageBitmap(await (await fetch('data:image/webp;base64,' + d)).blob()); const c = new OffscreenCanvas(bm.width, bm.height); c.getContext('2d').drawImage(bm, 0, 0); const bl = await c.convertToBlob({ type: 'image/webp', quality: 0.4 }); let t = ''; for (const x of new Uint8Array(await bl.arrayBuffer())) t += String.fromCharCode(x); return btoa(t); }, old.toString('base64'));
  const next = Buffer.from(r, 'base64'); if (next.length < old.length * 0.9) { writeFileSync(A + f, next); n++; }
}
console.log(n); await b.close();
