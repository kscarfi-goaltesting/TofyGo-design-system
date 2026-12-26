import {ac,sayfa,OUT} from './film.mjs';
import { readFileSync } from 'node:fs';
const b=await ac(); const ikon=JSON.parse(readFileSync('_art/beceri.json','utf8')).slice(1).map(x=>x.html);
const kel=['umbrella-2820','hat-2656','key-2781'].map(n=>readFileSync(`_art/${n}.svg`,'utf8'));
const uygula=(p,o)=>p.evaluate(({ikon,kel,o})=>{
  const sp=document.querySelector('.ds-skill-progress'); if(o.css){ const st=document.createElement('style'); st.textContent=o.css; document.head.appendChild(st);} 
  return new Promise(ok=>setTimeout(()=>{
    document.body.style.position='relative';
    const seg=[...sp.querySelectorAll('.ds-emblem__segment')].map(s=>s.getBoundingClientRect()); const pad=sp.querySelector('.ds-emblem__base').getBoundingClientRect();
    const koy=(html,cx,cy,boy,renk)=>{ const d=document.createElement('div'); d.innerHTML=html; const s=d.firstElementChild; s.removeAttribute('class'); s.setAttribute('width',boy); s.setAttribute('height',boy); s.style.cssText=`position:absolute;left:${cx-boy/2+scrollX}px;top:${cy-boy/2+scrollY}px;width:${boy}px;height:${boy}px;color:${renk||''};${renk?'fill:currentColor;':''}z-index:6`; document.body.appendChild(s); };
    seg.forEach((r,i)=>koy(ikon[i],r.x+r.width/2,r.y+r.height/2,o.ikon,(i<3)?'#ffffff':'#5b4386'));
    if(o.kel){ const n=kel.length, ara=o.ara, top=n*o.kel+(n-1)*ara; kel.forEach((h,i)=>koy(h,pad.x+pad.width/2-top/2+o.kel/2+i*(o.kel+ara),pad.y+pad.height*(o.py||0.56),o.kel)); }
    ok({seg:seg.map(r=>[r.x,r.y,r.width,r.height].map(Math.round)),pad:[pad.x,pad.y,pad.width,pad.height].map(Math.round),doc:[document.documentElement.scrollWidth,innerWidth]});
  },500)) },{ikon,kel,o});
try{
  let p=await sayfa(b,'ekranlar-gun-sonu--default',{wait:1800}); await p.screenshot({path:OUT+'_o1.png'});
  console.log(JSON.stringify(await uygula(p,{ikon:28,kel:52,ara:2,py:0.55}))); await p.screenshot({path:OUT+'sonra-gunsonu-390.png'}); await p.context().close();
  p=await sayfa(b,'ekranlar-gun-sonu--default',{w:820,h:1180,wait:1800}); await p.screenshot({path:OUT+'_o2.png'});
  console.log(JSON.stringify(await uygula(p,{ikon:56,kel:104,ara:4,py:0.55,css:`.ds-heading{font-size:56px!important;line-height:1.1!important} .ds-skill-progress{transform:translateY(10px) scale(2);transform-origin:center center} `}))); await p.screenshot({path:OUT+'sonra-gunsonu-820.png'}); await p.context().close();
  p=await sayfa(b,'ekranlar-gun-sonu--default',{w:1280,h:800,wait:1800}); await p.screenshot({path:OUT+'_o3.png'});
  console.log(JSON.stringify(await uygula(p,{ikon:56,kel:104,ara:4,py:0.55,css:`.ds-skill-progress{position:absolute!important;left:876px;top:330px;transform:scale(3.4);transform-origin:center center} .ds-safe-area-screen__content>.ds-stack{padding-left:48px;gap:48px!important} .ds-surface__emblem{display:none!important}`}))); await p.screenshot({path:OUT+'sonra-gunsonu-1280.png'}); await p.context().close();
} catch(e){console.log('HATA',String(e).slice(0,300));} finally { await b.close(); }
