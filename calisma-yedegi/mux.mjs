import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 800, height: 900 }, deviceScaleFactor: 2 });
const tot = {}; const pics = [];
for (const theme of ['dark','light']) for (const id of ['button','answer-option','dialog','report-card','hidden-object','chip','table','list-item']) {
 await p.goto(`http://127.0.0.1:6008/iframe.html?id=${id}--belge&viewMode=docs&globals=theme:${theme};motion:reduce`); await p.waitForSelector('.doc-rule__stage'); await p.addStyleTag({ content: '.doc-rule__side,.doc-rule__stage,.doc-anatomy__stage{border:0!important;border-radius:0!important}' }); await p.waitForTimeout(1500);
 for (const [i, s] of (await p.locator('#kurallar .doc-rule__stage').all()).slice(0,4).entries()) {
  const png = (await s.screenshot({ animations: 'disabled' })).toString('base64');
  const r = await p.evaluate(async (d) => { const bm = await createImageBitmap(await (await fetch('data:image/png;base64,' + d)).blob()); const W=bm.width,H=bm.height; const c = new OffscreenCanvas(W,H); const x = c.getContext('2d'); x.drawImage(bm, 0, 0); const o = {}; const B = {};
   const by = async (q) => new Uint8Array(await (await c.convertToBlob({ type: 'image/webp', quality: q })).arrayBuffer());
   const chunks = (u) => { const m={}; let at=12; const dv=new DataView(u.buffer); while(at<u.length){ const id=String.fromCharCode(...u.slice(at,at+4)); const n=dv.getUint32(at+4,true); m[id]=u.slice(at,at+8+n+(n&1)); at+=8+n+(n&1);} return m; };
   const b64=(u)=>{let t='';for(const y of u)t+=String.fromCharCode(y);return btoa(t)};
   const q2 = await by(.2), q1 = await by(.1), q4=await by(.4); o.q4=q4.length;o.q2=q2.length;o.q1=q1.length; B.q2=b64(q2);
   const im = x.getImageData(0,0,W,H), D = new Uint32Array(im.data.buffer); const g=D[0];
   for (const S of [1,2,4,8]) { const M=new Uint32Array(D.length).fill(0xff000000); for(let y=0;y<H;y+=S)for(let xx=0;xx<W;xx+=S){let flat=true; for(let j=y;j<Math.min(H,y+S)&&flat;j++)for(let i=xx;i<Math.min(W,xx+S);i++)if(D[j*W+i]!==g){flat=false;break} if(flat)for(let j=y;j<Math.min(H,y+S);j++)for(let i=xx;i<Math.min(W,xx+S);i++)M[j*W+i]=0;}
     x.putImageData(new ImageData(new Uint8ClampedArray(M.buffer),W,H),0,0); const al=chunks(await by(0)).ALPH; o['al'+S]=al?.length??0;
     if(S===4&&al){ const v=chunks(q2)['VP8 ']; const X=new Uint8Array(18); X.set([86,80,56,88,10,0,0,0,16,0,0,0,(W-1)&255,(W-1)>>8,0,(H-1)&255,(H-1)>>8,0]); const len=4+18+al.length+v.length; const out=new Uint8Array(8+len); out.set([82,73,70,70]); new DataView(out.buffer).setUint32(4,len,true); out.set([87,69,66,80],8); out.set(X,12); out.set(al,30); out.set(v,30+al.length); B.m4=b64(out); await createImageBitmap(new Blob([out],{type:'image/webp'})); } }
   return { o, B }; }, png);
  for (const k in r.o) tot[k]=(tot[k]??0)+r.o[k];
  if (i===0 && ['button','report-card','chip','answer-option'].includes(id)) pics.push([theme, r.B]);
 }}
console.log(tot);
const q = await b.newPage({ viewport: { width: 1500, height: 900 }, deviceScaleFactor: 1.3 });
await q.setContent(pics.map(([t,B]) => `<div style="display:flex;gap:6px;background:${t==='dark'?'#241640':'#f7f5ff'}">`+['q2','m4'].map((k)=>`<img width=728 src="data:image/webp;base64,${B[k]}">`).join('')+'</div>').join(''));
await q.waitForTimeout(500); await q.screenshot({ path: '/tmp/claude-0/s/845220281294/scratchpad/enc.png', clip:{x:0,y:0,width:1500,height:1500} }); await b.close();
