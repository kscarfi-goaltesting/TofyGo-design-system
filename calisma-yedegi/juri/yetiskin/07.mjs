import {ac,git,sayfa,D,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'})
  await tik(p,p.getByRole('button',{name:/Give a task/})); await p.waitForTimeout(700)
  await tik(p,p.getByRole('button',{name:'Give the task'})); const t0=Date.now()
  let son=0; let gorundu=0
  while(Date.now()-t0<15000){ const v=await p.evaluate(()=>{const e=[...document.querySelectorAll('[class*=toast]')].filter(x=>x.getBoundingClientRect().height>40&&/on its way/.test(x.textContent)); return e.length? e.map(x=>x.className+' '+JSON.stringify(x.getBoundingClientRect().toJSON()))[0]:null}); if(v&&!gorundu){gorundu=Date.now()-t0; log(v)} if(v) son=Date.now()-t0; await p.waitForTimeout(150) }
  log('bildirim gorundu',gorundu,'son gorulen',son)
  await p.context().close()
  for(const [w,h] of [[390,844],[820,1180]]){
    p=await sayfa(b,w,h); p.setDefaultTimeout(5000)
    await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'})
    await tik(p,p.getByRole('button',{name:'Report'})); await p.waitForTimeout(700)
    await p.screenshot({path:`${D}/i-panel-report-${w}.png`, fullPage:true})
    log(w,JSON.stringify(await p.evaluate(()=>({sh:document.documentElement.scrollHeight}))))
    await tik(p,p.getByRole('button',{name:'To print'})); await p.waitForTimeout(700)
    await p.screenshot({path:`${D}/i-panel-print-${w}.png`})
    await tik(p,p.getByRole('button',{name:'Class',exact:true})); await p.waitForTimeout(500)
    await tik(p,p.getByRole('button',{name:/Give a task/})); await p.waitForTimeout(700)
    await p.screenshot({path:`${D}/i-panel-gorev-${w}.png`})
    await tik(p,p.getByRole('button',{name:'Give the task'})); await p.waitForTimeout(700)
    await p.screenshot({path:`${D}/i-panel-bildirim-${w}.png`})
    await p.context().close()
  }
}finally{await b.close()}
