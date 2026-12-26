import {ac,sayfa,OUT} from './film.mjs';
import { readFileSync } from 'node:fs';
const b=await ac(); const svg=readFileSync('_art/tofy-listen-canli.svg','utf8');
try{
  for(const [w,h,boy,tema] of [[820,1180,240,'light'],[1280,800,240,'light'],[390,844,156,'dark']]){
    const p=await sayfa(b,'ekranlar-konusma--default',{w,h,tema,wait:1000});
    await p.getByRole('button',{name:/Tap and say/i}).click(); await p.waitForTimeout(600); 
    const r=await p.evaluate(({svg,boy})=>{ const k=document.querySelector('.ds-speak-button__press').getBoundingClientRect(); const en=Math.round(boy*262/389); const d=document.createElement('div'); d.innerHTML=svg; const s=d.firstElementChild; s.setAttribute('viewBox','140 80 262 389'); s.setAttribute('height',boy); s.setAttribute('width',en); const x=k.x-(boy>200?24:14)-en, y=k.y+k.height-boy+12; s.style.cssText=`position:absolute;left:${x}px;top:${y}px;z-index:5`; document.body.style.position='relative'; document.body.appendChild(s); return [x,y,en,boy,'mik',k.x,k.y].map(v=>typeof v==='number'?Math.round(v):v).join(',')},{svg,boy}); console.log(w,tema,r);
    await p.waitForTimeout(700); await p.screenshot({path:OUT+`sonra-dinle-${w}-${tema}.png`}); await p.context().close(); }
} catch(e){console.log('HATA',String(e).slice(0,400));} finally { await b.close(); }
