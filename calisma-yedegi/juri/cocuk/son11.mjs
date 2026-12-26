import {ac,sayfa,OUT} from './film.mjs';
import { readFileSync } from 'node:fs';
const b=await ac(); const sahne=readFileSync('_art/tokyo-113823.svg','utf8'), kisi=readFileSync('_art/woman-at-market-11933.svg','utf8');
const uy=async(p,{en,boy,kh,qs,zemin})=>{ await p.addStyleTag({content:`.ds-surface__emblem{display:none!important}
      .ds-question-header{display:block!important;height:${boy+20+Math.round(qs*1.2)}px!important;position:relative}
      .ds-question-header__listen{position:absolute!important;left:0;top:${boy-80}px;z-index:3}
      .ds-question-header__text{position:absolute!important;left:0;top:${boy+16}px;width:${en}px;z-index:2} .ds-question-header__sentence{font-size:${qs}px!important;line-height:1.2!important;white-space:nowrap}
      #kart{position:absolute;left:0;top:0;width:${en}px;height:${boy}px;border-radius:24px;overflow:hidden;background:#b596e9;z-index:1}
      #kart::after{content:"";position:absolute;left:0;bottom:0;width:88px;height:88px;background:${zemin};border-top-right-radius:32px}
      #kart .s{position:absolute;left:0;top:0;width:100%;height:100%} #kart .k{position:absolute;right:${Math.round(en*0.06)}px;bottom:0;height:${kh}px;width:auto}`});
    await p.evaluate(({sahne,kisi})=>{ const h=document.querySelector('.ds-question-header'); const d=document.createElement('div'); d.id='kart'; d.innerHTML=sahne+kisi; const [s,k]=d.children; s.setAttribute('class','s'); s.setAttribute('preserveAspectRatio','xMidYMid slice'); k.setAttribute('class','k'); h.appendChild(d); },{sahne,kisi}); await p.waitForTimeout(500); };
try{
  let p=await sayfa(b,'ekranlar-soru--default',{wait:1200}); await uy(p,{en:342,boy:208,kh:186,qs:28,zemin:'#f7f5ff'}); await p.screenshot({path:OUT+'sonra-soru-390-a.png'});
  console.log(await p.evaluate(()=>[...document.querySelectorAll('.ds-answer-option,.ds-question-header__sentence,#kart,.ds-audio-button')].map(e=>{const r=e.getBoundingClientRect(); return (e.id||(e.className+'').split(' ')[0])+' '+[r.x,r.y,r.width,r.height].map(Math.round).join(',')}).join(' ; ')));
  await p.getByRole('radio',{name:'A school trip'}).click(); await p.waitForTimeout(1300); await p.screenshot({path:OUT+'sonra-soru-390-cevap.png'}); await p.context().close();
  p=await sayfa(b,'ekranlar-soru--default',{tema:'dark',wait:1200}); await p.screenshot({path:OUT+'_s1d.png'}); await uy(p,{en:342,boy:208,kh:186,qs:28,zemin:'#241640'}); await p.screenshot({path:OUT+'sonra-soru-390-koyu.png'}); await p.context().close();
  p=await sayfa(b,'ekranlar-soru--default',{w:820,h:1180,wait:1200}); await p.screenshot({path:OUT+'_s2.png'}); await uy(p,{en:680,boy:382,kh:340,qs:36,zemin:'#f7f5ff'}); await p.screenshot({path:OUT+'sonra-soru-820.png'});
  console.log('820',await p.evaluate(()=>[...document.querySelectorAll('.ds-answer-option,.ds-question-header__sentence,#kart,.ds-audio-button')].map(e=>{const r=e.getBoundingClientRect(); return (e.id||(e.className+'').split(' ')[0])+' '+[r.x,r.y,r.width,r.height].map(Math.round).join(',')}).join(' ; ')+' sh '+document.documentElement.scrollHeight)); await p.context().close();
} catch(e){console.log('HATA',String(e).slice(0,300));} finally { await b.close(); }
