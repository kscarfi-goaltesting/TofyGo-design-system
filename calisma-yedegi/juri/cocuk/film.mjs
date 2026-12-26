import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
export const T='http://127.0.0.1:6052/TofyGo-design-system';
export const OUT='/tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/';
export async function ac(){ return chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox','--autoplay-policy=no-user-gesture-required','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream'] }); }
export async function sayfa(b, id, {w=390,h=844,tema='light',extra='',reduce=false,dokun=false,wait=2000, ses=false, onInit}={}){
  const ctx = await b.newContext({ viewport:{width:w,height:h}, deviceScaleFactor:1, reducedMotion: reduce?'reduce':'no-preference', hasTouch:dokun, permissions:['microphone'] });
  const p = await ctx.newPage(); p.setDefaultTimeout(5000);
  p._errs=[]; p.on('pageerror', e=>p._errs.push('PAGEERR '+String(e).slice(0,300)));
  p.on('console', m=>{ if(m.type()==='error') p._errs.push('CONSOLE '+m.text().slice(0,300)); });
  if(onInit) await p.addInitScript(onInit);
  await p.goto(`${T}/storybook/iframe.html?id=${id}&viewMode=story&globals=theme:${tema}${extra}`, { waitUntil:'load' });
  if(wait) await p.waitForTimeout(wait);
  return p;
}
export async function film(p, eylem, ms){
  const c = await p.context().newCDPSession(p);
  const fr=[];
  let t0=null;
  c.on('Page.screencastFrame', async f=>{ fr.push({ts:f.metadata.timestamp*1000, d:f.data}); try{ await c.send('Page.screencastFrameAck',{sessionId:f.sessionId}); }catch{} });
  await c.send('Page.startScreencast',{format:'png', everyNthFrame:1});
  await p.waitForTimeout(150);
  const wall=Date.now();
  await eylem();
  const donus=Date.now()-wall;
  await p.waitForTimeout(ms);
  await c.send('Page.stopScreencast');
  await c.detach();
  return {fr: fr.map(f=>({t:f.ts-wall, d:f.d})), donus};
}
// verilen anlarda en yakin (oncesi) kareyi alip yan yana dizer
export function serit(kayit, anlar, ad, {cols=6, w=210, crop=null}={}){
  const dir=OUT+'_tmp_'+ad+'/'; mkdirSync(dir,{recursive:true});
  const liste=[];
  anlar.forEach((a,i)=>{
    let s=null; for(const f of kayit.fr){ if(f.t<=a) s=f; else break; }
    if(!s) s=kayit.fr[0];
    if(!s) return;
    const fn=`${dir}${String(i).padStart(3,'0')}.png`; writeFileSync(fn, Buffer.from(s.d,'base64')); liste.push([fn, `${a}ms (${Math.round(s.t)})`]);
  });
  const py=`
import json,sys
from PIL import Image, ImageDraw
L=json.loads(sys.argv[1]); cols=int(sys.argv[2]); w=int(sys.argv[3]); crop=json.loads(sys.argv[4]); out=sys.argv[5]
ims=[]
for fn,lab in L:
    im=Image.open(fn).convert('RGB')
    if crop: im=im.crop(tuple(crop))
    h=round(im.height*w/im.width); im=im.resize((w,h),Image.LANCZOS); ims.append((im,lab))
h=max(i.height for i,_ in ims); rows=(len(ims)+cols-1)//cols
S=Image.new('RGB',(cols*(w+6),rows*(h+18)),(255,255,255)); d=ImageDraw.Draw(S)
for k,(im,lab) in enumerate(ims):
    x=(k%cols)*(w+6); y=(k//cols)*(h+18); d.text((x+2,y+3),lab,fill=(60,20,90)); S.paste(im,(x,y+16))
S.save(out); print(out.split('/')[-1], S.size)
`;
  const r=execFileSync('python3',['-c',py,JSON.stringify(liste),String(cols),String(w),JSON.stringify(crop),OUT+ad+'.png']).toString().trim();
  rmSync(dir,{recursive:true,force:true});
  return r;
}
