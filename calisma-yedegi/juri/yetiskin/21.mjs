import {ac,git,sayfa,D,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
 for(const [w,h] of [[390,844],[360,740],[430,932],[820,1180]]){
  let p=await sayfa(b,w,h); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-sinif-formu--default',{theme:'light'})
  const kes=await p.evaluate(()=>[...document.querySelectorAll('.ds-field__control')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>(e.getAttribute('aria-label')||e.placeholder||e.textContent)+' '+e.scrollWidth+'>'+e.clientWidth))
  log(w,'kesik',JSON.stringify(kes))
  await p.screenshot({path:`${D}/i-form-${w}.png`})
  await tik(p,p.getByRole('button',{name:/Open the calendar/})); await p.waitForTimeout(700)
  await p.screenshot({path:`${D}/i-form-takvim-${w}.png`})
  log(w, await p.evaluate(()=>{ const g=[...document.querySelectorAll('[role=grid],table')].filter(x=>x.getBoundingClientRect().height>100); return g.map(x=>x.tagName+' '+JSON.stringify(x.getBoundingClientRect().toJSON())+' '+x.innerText.replace(/\s+/g,' ').slice(0,80)).join('\n') }))
  await p.context().close()
 }
}finally{await b.close()}
