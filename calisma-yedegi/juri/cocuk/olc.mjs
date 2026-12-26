import {ac,OUT,T} from './film.mjs';
const b=await ac();
const ids=['karsilama','soru','cevap','konusma','gun-sonu','pasaport','ayarlar'];
try{
  for(const [w,h] of [[390,844],[820,1180],[1280,800]]){
    const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1});
    for(const id of ids){
      const p=await ctx.newPage(); await p.goto(`${T}/storybook/iframe.html?id=ekranlar-${id}--default&viewMode=story&globals=theme:light`,{waitUntil:'load'}); await p.waitForTimeout(1100);
      const r=await p.evaluate(()=>{
        const out=[]; const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
        while(w.nextNode()){ const n=w.currentNode; const t=n.textContent.trim(); if(!t) continue; const e=n.parentElement; if(!e||!e.offsetParent) continue; const cs=getComputedStyle(e); if(cs.visibility==='hidden') continue; const rg=document.createRange(); rg.selectNodeContents(n); const q=rg.getBoundingClientRect(); if(q.width<3||q.height<3) continue; out.push(`${t.slice(0,34)} [${Math.round(q.x)},${Math.round(q.y)} ${Math.round(q.width)}x${Math.round(q.height)}] ${cs.fontSize}/${cs.fontWeight} ${cs.fontFamily.includes('Baloo')&&cs.fontFamily.indexOf('Baloo')<3?'B':'A'}`); }
        return out;
      });
      console.log(`--- ${id} ${w}`); console.log(r.join(' ¦ '));
      await p.close();
    }
    await ctx.close();
  }
} finally { await b.close(); }
