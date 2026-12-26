import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const sut=p=>p.evaluate(()=>{ const c=document.querySelector('.ds-calendar'); if(!c) return 'yok'; const g=[...c.querySelectorAll('[role=gridcell],td')].map(e=>e.getBoundingClientRect()).filter(r=>r.width); const xs=new Set(g.map(r=>Math.round(r.x))); return 'sutun '+xs.size+' takvim kutusu '+Math.round(c.getBoundingClientRect().width)+' ust '+Math.round(c.parentElement.getBoundingClientRect().width)+' tasma sag '+Math.round(Math.max(...g.map(r=>r.right))) })
try{
  let p=await sayfa(b,360,740); p.setDefaultTimeout(5000)
  for(const w of [320,340,352,360,368,376,384,390]){ await p.setViewportSize({width:w,height:740}); await git(p,'calendar--default',{theme:'light',audience:'adult'}); log('calendar',w,await sut(p)) }
  for(const w of [360,368,376,384,390]){ await p.setViewportSize({width:w,height:740}); await git(p,'ekranlar-sinif-formu--default',{theme:'light'}); await tik(p,p.getByRole('button',{name:/Open the calendar/})); await p.waitForTimeout(600); log('sinif formu',w,await sut(p)); if(w===376) await p.screenshot({path:`${D}/t-takvim-376.png`}) }
  for(const w of [360,376,390]){ await p.setViewportSize({width:w,height:740}); await git(p,'date-picker--default',{theme:'light',audience:'adult'}); const btn=p.locator('#storybook-root button').first(); await tik(p,btn); await p.waitForTimeout(600); log('date-picker',w,await sut(p)) }
}finally{await b.close()}
