import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  const olc=()=>p.evaluate(()=>{const r=document.querySelector('#storybook-root'); return JSON.stringify({ths:[...r.querySelectorAll('thead th, thead td')].map(e=>e.innerText.trim().slice(0,14)+'@'+Math.round(e.getBoundingClientRect().x)), satir:[...r.querySelectorAll('tbody tr')].map(e=>Math.round(e.getBoundingClientRect().height)), h:Math.round(r.getBoundingClientRect().height)})})
  await git(p,'table--loading',{theme:'light',audience:'adult'}); log('yukleniyor',await olc()); await p.screenshot({path:`${D}/tb-yuk.png`})
  await args(p,'table--loading',{loading:false}); log('yuklendi (loading:false)',await olc()); await p.screenshot({path:`${D}/tb-son.png`})
  await git(p,'table--default',{theme:'light',audience:'adult'}); log('default',await olc()); 
  await args(p,'table--default',{loading:true}); log('default loading:true',await olc()); await p.screenshot({path:`${D}/tb-def-yuk.png`})
  // rapor karti
  await git(p,'report-card--default',{theme:'light',audience:'adult'}); const h=()=>p.evaluate(()=>{const e=document.querySelector('#storybook-root > *'); return [Math.round(e.getBoundingClientRect().height), Math.round(document.querySelector('#storybook-root').getBoundingClientRect().height)]}); log('rapor karti',await h()); await args(p,'report-card--default',{loading:true}); log('rapor karti yukleniyor',await h()); await p.screenshot({path:`${D}/rc-yuk.png`})
  await git(p,'report-bars--default',{theme:'light',audience:'adult'}); log('cubuk',await h()); await args(p,'report-bars--default',{loading:true}); log('cubuk yukleniyor',await h()); 
  // hata ozeti
  await git(p,'error-summary--fixing',{theme:'light',audience:'adult'}); log(await metin(p,'#storybook-root',600)); await p.screenshot({path:`${D}/es-0.png`})
}finally{await b.close()}
