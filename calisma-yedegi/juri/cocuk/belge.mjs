import {ac,OUT,T} from './film.mjs';
import { execFileSync } from 'node:child_process';
const ids=process.argv[2].split(','); const w=+(process.argv[3]||1280); const tema=process.argv[4]||'light';
const b=await ac();
try{
  for(const id of ids){
    const ctx=await b.newContext({viewport:{width:w,height:1000},deviceScaleFactor:1}); const p=await ctx.newPage(); p.setDefaultTimeout(9000);
    await p.goto(`${T}/storybook/iframe.html?id=${id}&viewMode=docs&globals=theme:${tema}`,{waitUntil:'load'}); await p.waitForTimeout(2500);
    const h=await p.evaluate(()=>document.documentElement.scrollHeight);
    // tembel icerik icin kaydir
    for(let y=0;y<h;y+=900){ await p.evaluate(y=>window.scrollTo(0,y),y); await p.waitForTimeout(120); }
    await p.evaluate(()=>window.scrollTo(0,0)); await p.waitForTimeout(300);
    const f=OUT+'belge-'+id.replace('--belge','')+'-'+tema+'.png';
    await p.screenshot({path:f,fullPage:true});
    const txt=await p.evaluate(()=>document.body.innerText);
    console.log('=====',id,h,f.split('/').pop()); console.log(txt.replace(/\n{2,}/g,'\n').slice(0,+(process.argv[5]||4000)));
    await ctx.close();
  }
} finally { await b.close(); }
