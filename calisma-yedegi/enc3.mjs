import { createRequire } from 'node:module'; import { writeFileSync } from 'node:fs';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 800, height: 900 }, deviceScaleFactor: 2 });
const tot = {}; const pics = [];
for (const theme of ['dark','light']) for (const id of ['button','answer-option','dialog','report-card','hidden-object','chip','table','list-item']) {
 await p.goto(`http://127.0.0.1:6008/iframe.html?id=${id}--belge&viewMode=docs&globals=theme:${theme};motion:reduce`); await p.waitForSelector('.doc-rule__stage'); await p.addStyleTag({ content: '.doc-rule__side,.doc-rule__stage,.doc-anatomy__stage{border:0!important;border-radius:0!important}' }); await p.waitForTimeout(1500);
 for (const [i, s] of (await p.locator('#kurallar .doc-rule__stage').all()).slice(0,4).entries()) {
  const png = (await s.screenshot({ animations: 'disabled' })).toString('base64');
  const r = await p.evaluate(async (d) => { const bm = await createImageBitmap(await (await fetch('data:image/png;base64,' + d)).blob()); const c = new OffscreenCanvas(bm.width, bm.height); const x = c.getContext('2d'); x.drawImage(bm, 0, 0); const o = {}; const B = {};
   const enc = async (k, q) => { const bl = await c.convertToBlob({ type: 'image/webp', quality: q }); o[k] = bl.size; let t=''; for (const y of new Uint8Array(await bl.arrayBuffer())) t += String.fromCharCode(y); B[k]=btoa(t); };
   for (const q of [.4,.2,.1]) await enc('q'+q, q);
   const im = x.getImageData(0,0,bm.width,bm.height), D = im.data; const r0=D[0],g0=D[1],b0=D[2];
   for (let i=0;i<D.length;i+=4) if (D[i]===r0&&D[i+1]===g0&&D[i+2]===b0) D[i+3]=0;
   x.putImageData(im,0,0); for (const q of [.6,.4,.2,.1]) await enc('a'+q, q);
   return { o, B }; }, png);
  for (const k in r.o) tot[k]=(tot[k]??0)+r.o[k];
  if (i===0 && ['button','report-card','chip'].includes(id)) pics.push([theme, r.B]);
 }}
console.log(tot);
const q = await b.newPage({ viewport: { width: 1500, height: 900 }, deviceScaleFactor: 1.3 });
await q.setContent(pics.map(([t,B]) => `<div style="display:flex;gap:6px;background:${t==='dark'?'#241640':'#f7f5ff'}">`+['q0.4','q0.2','a0.4','a0.2'].map((k)=>`<img width=364 src="data:image/webp;base64,${B[k]}">`).join('')+'</div>').join(''));
await q.waitForTimeout(500); await q.screenshot({ path: '/tmp/claude-0/s/845220281294/scratchpad/enc.png', fullPage: true }); await b.close();
