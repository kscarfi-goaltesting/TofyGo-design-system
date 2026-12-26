// node real.mjs <port> <hikâye> <çıktı> <w> <h> <adlar ;> <ms,...> [reduce]
import { createRequire } from 'node:module'; import { execFileSync } from 'node:child_process';
const r=createRequire('/home/user/tofygo-design-system/package.json'); let pw; for (const m of ['playwright','playwright-core','@playwright/test']) try{pw=r(m);break}catch{}
const [port,story,out,w,h,names,list,reduce]=process.argv.slice(2);
const b=await pw.chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:+w,height:+h},reducedMotion:reduce?'reduce':'no-preference'});
await p.goto(`http://127.0.0.1:${port}/iframe.html?id=${story}&viewMode=story`,{timeout:90000}); await p.waitForTimeout(4000);
const ns=names.split(';').filter(Boolean); for(const [i,n] of ns.entries()){ await p.getByRole('button',{name:n}).click(); if(i<ns.length-1) await p.waitForTimeout(700);} 
const t=Date.now(); const fs=[]; for(const ms of list.split(',').map(Number)){ const d=t+ms-Date.now(); if(d>0) await p.waitForTimeout(d); const f=`${out}.${fs.length}.png`; await p.screenshot({path:f}); fs.push(f); process.stdout.write((Date.now()-t)+' '); }
await b.close();
execFileSync('python3',['-c',`import sys,os
from PIL import Image
fs=sys.argv[2:]; ims=[Image.open(f).convert('RGB') for f in fs]; k=300/ims[0].width if ims[0].width<700 else .45
W,H=int(ims[0].width*k),int(ims[0].height*k)
o=Image.new('RGB',((W+4)*len(ims),H),(255,0,120))
for i,m in enumerate(ims): o.paste(m.resize((W,H)),(i*(W+4),0))
o.save(sys.argv[1]); [os.remove(f) for f in fs]`,out,...fs]);
