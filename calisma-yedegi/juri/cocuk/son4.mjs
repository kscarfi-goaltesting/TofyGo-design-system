import {ac,sayfa,OUT} from './film.mjs';
const b=await ac();
try{
  for(const tema of ['light']){
    let p=await sayfa(b,'ekranlar-karsilama--default',{w:820,h:1180,tema,wait:4200}); await p.screenshot({path:OUT+'_k1.png'});
    await p.addStyleTag({content:`.ds-heading{font-size:56px!important;line-height:1.1!important} .ds-character-stage{transform:scale(2)!important;transform-origin:center bottom} .ds-text{max-width:none!important}`}); await p.waitForTimeout(700); await p.screenshot({path:OUT+'sonra-karsilama-820.png'});
    console.log('820',await p.evaluate(()=>{const r=document.querySelector('.ds-character-stage').getBoundingClientRect(); const h=document.querySelector('h1').getBoundingClientRect(); return JSON.stringify([[r.x,r.y,r.width,r.height].map(Math.round),[h.x,h.y,h.width,h.height].map(Math.round),document.documentElement.scrollWidth])})); await p.context().close();
    p=await sayfa(b,'ekranlar-karsilama--default',{w:1280,h:800,tema,wait:4200}); await p.screenshot({path:OUT+'_k2.png'});
    await p.addStyleTag({content:`.ds-character-stage{transform:scale(1.9)!important;transform-origin:center center}`}); await p.waitForTimeout(700); await p.screenshot({path:OUT+'sonra-karsilama-1280.png'});
    console.log('1280',await p.evaluate(()=>{const r=document.querySelector('.ds-character-stage').getBoundingClientRect(); return JSON.stringify([[r.x,r.y,r.width,r.height].map(Math.round),document.documentElement.scrollWidth])})); await p.context().close();
  }
} catch(e){console.log('HATA',String(e).slice(0,300));} finally { await b.close(); }
