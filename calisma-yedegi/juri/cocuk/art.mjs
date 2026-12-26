import {ac,OUT,T} from './film.mjs';
import { writeFileSync } from 'node:fs';
const b=await ac();
try{
  const ctx=await b.newContext({viewport:{width:1280,height:1000}}); const p=await ctx.newPage(); p.setDefaultTimeout(4000);
  await p.goto(`${T}/storybook/iframe.html?id=temel-cizimler--belge&viewMode=docs&globals=theme:light`,{waitUntil:'load'}); await p.waitForTimeout(2500);
  const h=await p.evaluate(()=>document.documentElement.scrollHeight); for(let y=0;y<h;y+=700){ await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(200); }
  const L=await p.evaluate(async()=>{ const out=[]; const imgs=[...document.querySelectorAll('img')]; for(const i of imgs){ const r=i.getBoundingClientRect(); let t=''; try{ t=await (await fetch(i.src)).text(); }catch(e){ t='HATA'; }
      let lab=''; let e=i; for(let k=0;k<5&&!lab;k++){ e=e.parentElement; if(!e) break; lab=(e.innerText||'').trim().split('\n')[0]; }
      out.push({lab,alt:i.alt,src:i.src.slice(0,60),w:Math.round(r.width),h:Math.round(r.height),n:t.length,t}); } 
      const sv=[...document.querySelectorAll('svg')].filter(s=>s.outerHTML.length>4000).map(s=>{let e=s,lab='';for(let k=0;k<6&&!lab;k++){e=e.parentElement;if(!e)break;lab=(e.innerText||'').trim().split('\n')[0]} return {lab,alt:'svg',src:'inline',w:0,h:0,n:s.outerHTML.length,t:s.outerHTML}});
      return out.concat(sv); });
  for(const x of L){ console.log(x.lab,'|',x.alt,'|',x.src,'|',x.w+'x'+x.h,'|',x.n); if(x.t.startsWith('<svg')||x.t.includes('<svg')) writeFileSync(`${OUT}_art/${(x.lab||x.alt||'x').replace(/[^a-z0-9-]/gi,'_')}-${x.n}.svg`, x.t); }
} finally { await b.close(); }
