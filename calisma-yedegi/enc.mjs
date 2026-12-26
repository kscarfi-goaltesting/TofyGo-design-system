import { createRequire } from 'node:module'; import { writeFileSync } from 'node:fs';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 800, height: 900 }, deviceScaleFactor: 2 });
let tot = {};
for (const id of ['button','answer-option','table','video-player','dialog','report-card','hidden-object','chip']) {
 await p.goto(`http://127.0.0.1:6008/iframe.html?id=${id}--belge&viewMode=docs&globals=theme:light;motion:reduce`); await p.waitForSelector('.doc-rule__stage'); await p.waitForTimeout(1500);
 for (const [i, s] of (await p.locator('#kurallar .doc-rule__stage').all()).slice(0,4).entries()) {
  const png = (await s.screenshot({ animations: 'disabled' })).toString('base64');
  const r = await p.evaluate(async (d) => { const bm = await createImageBitmap(await (await fetch('data:image/png;base64,' + d)).blob()); const c = new OffscreenCanvas(bm.width, bm.height); const x = c.getContext('2d'); x.drawImage(bm, 0, 0); const o = {}; const B = {};
   const enc = async (k, q) => { const bl = await c.convertToBlob({ type: 'image/webp', quality: q }); o[k] = bl.size; let t=''; for (const y of new Uint8Array(await bl.arrayBuffer())) t += String.fromCharCode(y); B[k]=btoa(t); };
   for (const q of [.4,.3,.2,.1]) await enc('q'+q, q); await enc('ll', 1);
   const im = x.getImageData(0,0,bm.width,bm.height), D = im.data;
   // en sık 48 renge indir
   const h = new Map(); for (let i=0;i<D.length;i+=4){const k=D[i]<<16|D[i+1]<<8|D[i+2];h.set(k,(h.get(k)??0)+1)}
   for (const N of [48,24]) { const cand=[...h].sort((a,b)=>b[1]-a[1]).map(e=>e[0]); const pal=[]; for(const k of cand){ if(pal.length>=N)break; const r=k>>16,g=k>>8&255,b=k&255; if(pal.every(([a,c,e])=>(a-r)**2+(c-g)**2+(e-b)**2>(N===48?150:400)))pal.push([r,g,b]); }
    const m=new Map(); const E=new Uint8ClampedArray(D); for(let i=0;i<D.length;i+=4){const k=D[i]<<16|D[i+1]<<8|D[i+2]; let v=m.get(k); if(!v){let best=1e9; for(const q of pal){const s=(q[0]-D[i])**2+(q[1]-D[i+1])**2+(q[2]-D[i+2])**2; if(s<best){best=s;v=q}} m.set(k,v)} E[i]=v[0];E[i+1]=v[1];E[i+2]=v[2]} x.putImageData(new ImageData(E,bm.width,bm.height),0,0); await enc('p'+N,1); }
   return { o, B }; }, png);
  console.log(id, i, JSON.stringify(r.o)); for (const k in r.o) tot[k]=(tot[k]??0)+r.o[k]; tot.min=(tot.min??0)+Math.min(r.o['q0.4'],r.o.p48,r.o.ll);tot.min2=(tot.min2??0)+Math.min(r.o['q0.2'],r.o.p24);
  if (i===0) for (const k of ['q0.4','q0.2','p48','p24']) writeFileSync(`/tmp/claude-0/s/845220281294/scratchpad/e-${id}-${k}.webp`, Buffer.from(r.B[k],'base64'));
 }}
console.log(tot);
const q = await b.newPage({ viewport: { width: 1500, height: 900 } });
await q.goto('file:///tmp/claude-0/s/845220281294/scratchpad/sunucu.pid'); 
const { readFileSync } = await import('node:fs');
await q.setContent(['report-card','video-player','table','button'].map((id)=>'<div style="display:flex;gap:6px;margin:4px">'+['q0.4','q0.2','p48','p24'].map((k)=>`<img width=360 src="data:image/webp;base64,${readFileSync(`/tmp/claude-0/s/845220281294/scratchpad/e-${id}-${k}.webp`).toString('base64')}">`).join('')+'</div>').join(''));
await q.waitForTimeout(500); await q.screenshot({ path: '/tmp/claude-0/s/845220281294/scratchpad/enc.png', fullPage: true }); await b.close();
