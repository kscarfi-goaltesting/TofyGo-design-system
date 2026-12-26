import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1420, height: 900 }, deviceScaleFactor: 1 });
const A = '/home/user/tofygo-design-system/kitap/.gitbook/assets/';
const fs = ['bilesen/button/verb-first-yap.webp', 'kapak/tag-input--default-native.webp', 'kapak/day-done--default-dar-koyu.webp'];
const src = fs.map((f) => readFileSync(A + f).toString('base64'));
await p.setContent('<body style="margin:0;display:grid;grid-template-columns:repeat(2,700px);gap:8px"></body>');
await p.evaluate(async (src) => {
  for (const data of src) { const bm = await createImageBitmap(await (await fetch('data:image/webp;base64,' + data)).blob()); const c = new OffscreenCanvas(bm.width, bm.height); c.getContext('2d').drawImage(bm, 0, 0);
    for (const q of [0.45, 0.86]) { const u = URL.createObjectURL(await c.convertToBlob({ type: 'image/webp', quality: q })); const d = document.createElement('div'); d.style.cssText = `width:700px;height:290px;background:url(${u}) 0 0 no-repeat`; document.body.append(d); await new Promise(r=>{const i=new Image();i.onload=r;i.src=u}); } }
}, src);
await p.waitForTimeout(300);
await p.screenshot({ path: '/tmp/claude-0/s/845220281294/scratchpad/kitap/q.png' });
await b.close();
