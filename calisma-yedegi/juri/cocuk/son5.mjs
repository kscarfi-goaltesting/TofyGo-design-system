import {ac,sayfa,OUT} from './film.mjs';
import { readFileSync } from 'node:fs';
const b=await ac(); const sahne=readFileSync('_art/tokyo-113823.svg','utf8'); const kisi={a:readFileSync('_art/woman-at-market-11933.svg','utf8'),b:readFileSync('_art/grandfather-reading-10748.svg','utf8'),c:readFileSync('_art/grandmother-with-flowers-10538.svg','utf8')};
try{
  let p=await sayfa(b,'ekranlar-soru--default',{wait:1200}); await p.screenshot({path:OUT+'_s1.png'}); await p.context().close();
  for(const k of ['a','b','c']){
    p=await sayfa(b,'ekranlar-soru--default',{wait:1200});
    await p.addStyleTag({content:`.ds-surface__emblem{display:none!important}
      .ds-question-header{display:block!important;height:276px!important;position:relative}
      .ds-question-header__listen{position:absolute!important;left:16px;top:112px;z-index:3}
      .ds-question-header__text{position:absolute!important;left:0;top:228px;width:342px;z-index:2} .ds-question-header__sentence{font-size:28px!important;line-height:1.2!important;white-space:nowrap}
      #kart{position:absolute;left:0;top:0;width:342px;height:208px;border-radius:24px;overflow:hidden;background:#b596e9;z-index:1}
      #kart .s{position:absolute;left:0;top:0;width:100%;height:100%} #kart .k{position:absolute;right:20px;bottom:0;height:186px;width:auto}`});
    await p.evaluate(({sahne,kisi})=>{ const h=document.querySelector('.ds-question-header'); const d=document.createElement('div'); d.id='kart'; d.innerHTML=sahne+kisi; const [s,k]=d.children; s.setAttribute('class','s'); s.setAttribute('preserveAspectRatio','xMidYMid slice'); k.setAttribute('class','k'); h.appendChild(d); },{sahne,kisi:kisi[k]});
    await p.waitForTimeout(500); await p.screenshot({path:OUT+`sonra-soru-390-${k}.png`});
    if(k==='a'){ console.log(await p.evaluate(()=>[...document.querySelectorAll('.ds-answer-option,.ds-question-header__sentence,#kart,.ds-audio-button')].map(e=>{const r=e.getBoundingClientRect(); return (e.id||e.className)+' '+[r.x,r.y,r.width,r.height].map(Math.round).join(',')}).join('\n')));
      await p.getByRole('radio',{name:'A school trip'}).click(); await p.waitForTimeout(1300); await p.screenshot({path:OUT+'sonra-soru-390-cevap.png'}); }
    await p.context().close();
  }
} catch(e){console.log('HATA',String(e).slice(0,300));} finally { await b.close(); }
