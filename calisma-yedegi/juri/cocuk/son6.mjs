import {ac,sayfa,OUT} from './film.mjs';
import { readFileSync } from 'node:fs';
const b=await ac(); const S={Istanbul:'istanbul-109155',London:'london-96640','New York':'new-york-114903',Tokyo:'tokyo-113823'}; const sv=Object.fromEntries(Object.entries(S).map(([k,v])=>[k,readFileSync(`_art/${v}.svg`,'utf8')]));
try{
  for(const [w,h,ph,ara,fs] of [[390,844,160,12,22],[820,1180,246,16,28]]){
    const p=await sayfa(b,'ekranlar-karsilama--default',{w,h,wait:1000});
    await p.getByRole('button',{name:'Open it'}).click(); await p.waitForTimeout(1200);
    await p.addStyleTag({content:`.ds-surface__emblem{display:none!important} .ds-grid{display:flex!important;flex-direction:column;gap:${ara}px!important}
      .ds-card{height:${ph}px!important;width:100%!important;border-radius:24px!important;overflow:hidden;background:#b596e9!important;border:0!important} .ds-card::before,.ds-card::after{display:none!important}
      .ds-card .ds-card__content{padding:0!important;position:absolute!important;inset:0} .ds-card .ds-stack{position:static!important} .ds-card .ds-stamp{display:none!important}
      .ds-card .ds-heading{position:absolute!important;left:12px;bottom:12px;background:#fff;border-radius:16px;padding:6px 14px;font-size:${fs}px!important;line-height:1.25!important;z-index:3}
      .ds-card .sahne{position:absolute;inset:0;width:100%;height:100%;z-index:1} ${w>800?'.ds-heading.buyuk{font-size:56px!important}':''}`});
    await p.evaluate(sv=>{ for(const c of document.querySelectorAll('.ds-card')){ const n=c.querySelector('h2').innerText.trim(); const d=document.createElement('div'); d.innerHTML=sv[n]; const s=d.firstElementChild; s.setAttribute('class','sahne'); s.setAttribute('preserveAspectRatio','xMidYMid slice'); c.appendChild(s);} document.querySelector('h1').classList.add('buyuk'); },sv);
    await p.waitForTimeout(600); await p.screenshot({path:OUT+`sonra-sehir-${w}.png`});
    console.log(w,await p.evaluate(()=>[...document.querySelectorAll('.ds-card')].map(e=>{const r=e.getBoundingClientRect(); return [r.x,r.y,r.width,r.height].map(Math.round).join(',')}).join(' | ')+' sw '+document.documentElement.scrollWidth+' sh '+document.documentElement.scrollHeight));
    await p.context().close();
  }
} catch(e){console.log('HATA',String(e).slice(0,300));} finally { await b.close(); }
