import {ac,sayfa,OUT} from './film.mjs';
import { readFileSync } from 'node:fs';
const b=await ac(); const svg=readFileSync('_art/tofy-listen-canli.svg','utf8');
const koy=(p,{svg,x,alt,boy,z})=>p.evaluate(({svg,x,alt,boy})=>{ const d=document.createElement('div'); d.innerHTML=svg; const s=d.firstElementChild; s.setAttribute('viewBox','140 80 262 389'); s.setAttribute('height',boy); s.setAttribute('width',Math.round(boy*262/389)); s.style.cssText=`position:absolute;left:${x}px;top:${alt-boy}px;z-index:5`; document.body.style.position='relative'; document.body.appendChild(s); const r=s.getBoundingClientRect(); return [r.x,r.y,r.width,r.height].map(Math.round)},{svg,x,alt,boy});
try{
  let p=await sayfa(b,'ekranlar-konusma--default',{wait:1000});
  await p.getByRole('button',{name:/Tap and say/i}).click(); await p.waitForTimeout(500);
  console.log('390 A', await koy(p,{svg,x:16,alt:719,boy:156})); await p.waitForTimeout(900); await p.screenshot({path:OUT+'sonra-dinle-390-a.png'}); await p.context().close();
  // B: Tofy buyuk, mikrofonun arkasindan degil solunda; mikrofon saga kayar
  p=await sayfa(b,'ekranlar-konusma--default',{wait:1000});
  await p.addStyleTag({content:`.ds-speak-button__stage{transform:translateX(76px)} `});
  await p.getByRole('button',{name:/Tap and say/i}).click(); await p.waitForTimeout(500);
  console.log('390 B', await koy(p,{svg,x:36,alt:731,boy:196})); await p.waitForTimeout(900); await p.screenshot({path:OUT+'sonra-dinle-390-b.png'}); await p.context().close();
} catch(e){console.log('HATA',String(e).slice(0,300));} finally { await b.close(); }
