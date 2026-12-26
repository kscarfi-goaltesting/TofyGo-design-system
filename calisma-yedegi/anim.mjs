// node anim.mjs <hikâye> <çıktı> <w> <h> <port> <seçici|-> <ms,ms,...> [reduce] : kareleri yan yana dizer
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
const r=createRequire('/home/user/tofygo-design-system/package.json'); let pw; for (const m of ['playwright','playwright-core','@playwright/test']) try{pw=r(m);break}catch{}
const [story,out,w,h,port,sel,list,reduce]=process.argv.slice(2);
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM??'/opt/pw-browsers/chromium',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:+w,height:+h},reducedMotion:reduce?'reduce':'no-preference'}); p.on('pageerror',e=>console.log(e.message));
await p.goto(`http://127.0.0.1:${port}/iframe.html?id=${story}&viewMode=story`,{timeout:90000});
await p.waitForTimeout(5000);
const pre=sel.split('>>>'); const last=pre.pop(); for(const q of pre){ await p.locator(q).first().evaluate(e=>e.click()); await p.waitForTimeout(600); }
await p.clock.install(); await p.clock.pauseAt(new Date(Date.now()+1000));
const c=await p.context().newCDPSession(p);
if(sel!=='-') { await p.locator(last).first().evaluate(e=>e.click()); }
let t=0,i=0; const files=[];
const step=async ms=>{ await p.clock.runFor(ms); await p.evaluate(d=>{ for(const a of document.getAnimations()){ if(a.__t===undefined){a.pause();a.__t=0;} a.__t+=d; const end=a.effect.getComputedTiming().endTime; if(a.__t>=end&&Number.isFinite(end)) a.finish(); else a.currentTime=a.__t; } },ms); await p.waitForTimeout(30); };
for(const ms of list.split(',').map(Number)){ while(t<ms){ const d=Math.min(20,ms-t); await step(d); t+=d; } const f=`${out}.${i++}.png`; await p.screenshot({path:f}); files.push(f); }
await b.close();
execFileSync('python3',['-c',`import sys
from PIL import Image
fs=sys.argv[2:]; ims=[Image.open(f).convert('RGB') for f in fs]; k=min(1,300/ims[0].width) if ims[0].width<700 else .4
W,H=int(ims[0].width*k),int(ims[0].height*k); n=min(6,len(ims)); R=(len(ims)+n-1)//n
o=Image.new('RGB',((W+4)*n,(H+4)*R),(255,0,120))
for i,m in enumerate(ims): o.paste(m.resize((W,H)),((i%n)*(W+4),(i//n)*(H+4)))
o.save(sys.argv[1])
import os
[os.remove(f) for f in fs]`,out,...files]);
