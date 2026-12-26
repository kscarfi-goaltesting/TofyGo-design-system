import {ac,sayfa,OUT} from './film.mjs';
import { readFileSync } from 'node:fs';
const b=await ac(); const svg=readFileSync('_art/tofy-listen-canli.svg','utf8');
try{
  for(const [w,h,ad] of [[390,844,'390'],[820,1180,'820']]){
    const p=await sayfa(b,'ekranlar-konusma--default',{w,h,wait:1000});
    await p.getByRole('button',{name:/Tap and say/i}).click(); await p.waitForTimeout(700);
    await p.screenshot({path:OUT+`once-dinle-${ad}.png`});
    const r=await p.evaluate(({svg,w})=>{ const k=document.querySelector('.ds-speak-button__press').getBoundingClientRect(); const d=document.createElement('div'); d.innerHTML=svg; const s=d.firstElementChild; 
      // resmin gercek kutusu
      document.body.appendChild(d); const g=s.getBBox(); d.remove(); 
      return {k:[k.x,k.y,k.width,k.height], bb:[g.x,g.y,g.width,g.height].map(Math.round)}; },{svg,w});
    console.log(ad,JSON.stringify(r));
    await p.context().close();
  }
} catch(e){console.log('HATA',String(e).slice(0,300));} finally { await b.close(); }
