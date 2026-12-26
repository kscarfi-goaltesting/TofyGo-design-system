import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  // 360x740: 31 gorunuyor mu, haber basligi ne kadar ortuyor
  let p=await sayfa(b,360,740); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-sinif-formu--default',{theme:'light'}); await tik(p,p.getByRole('button',{name:/Open the calendar/})); await p.waitForTimeout(700)
  await p.screenshot({path:`${D}/son-takvim-360.png`})
  log(await p.evaluate(()=>{ const c=[...document.querySelectorAll('.ds-calendar [role=button],.ds-calendar button,.ds-calendar td *')].filter(e=>/^31/.test(e.textContent.trim())); const son=c.map(e=>{const r=e.getBoundingClientRect(); const x=r.x+r.width/2,y=r.y+r.height/2; const u=document.elementFromPoint(x,y); return [Math.round(r.y),Math.round(r.bottom),u&&(u===e||e.contains(u)||u.contains(e))?'gorunur':'ortulu',u?.className]}); return JSON.stringify(son.slice(0,3)) }))
  await p.context().close()
  for(const [w,h] of [[390,844],[820,1180],[1280,800]]){
    p=await sayfa(b,w,h); p.setDefaultTimeout(5000)
    await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'}); await p.getByRole('button',{name:/Give a task/}).first().click(); await p.waitForTimeout(600); await tik(p,p.getByRole('button',{name:'Give the task'})); await p.waitForTimeout(700)
    log(w, await p.evaluate(()=>{ const t=[...document.querySelectorAll('[class*=toast]')].map(e=>e.getBoundingClientRect()).filter(r=>r.width>100&&r.height>30).sort((a,b)=>a.width*a.height-b.width*b.height)[0]; const h=document.querySelector('#storybook-root h1').getBoundingClientRect(); const d=document.querySelector('#storybook-root .ds-page-header__description')?.getBoundingClientRect(); return JSON.stringify({haber:[t.x,t.y,t.width,t.height].map(Math.round),baslik:[h.x,h.y,h.width,h.height].map(Math.round),alt:d&&[d.x,d.y,d.width,d.height].map(Math.round)}) }))
    if(w===390) await p.screenshot({path:`${D}/son-bildirim-390.png`})
    await p.context().close()
  }
}finally{await b.close()}
