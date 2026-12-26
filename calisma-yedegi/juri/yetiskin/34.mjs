import {ac,git,sayfa,D,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  for(const [w,t] of [[360,'100'],[375,'100'],[390,'200'],[390,'150'],[1280,'200']]){
    let p=await sayfa(b,w,800); p.setDefaultTimeout(5000)
    await git(p,'ekranlar-sinif-formu--default',{theme:'light',text:t}); await p.waitForTimeout(300)
    const f=p.locator('#storybook-root input[aria-label="First day"]')
    await f.scrollIntoViewIfNeeded(); await p.waitForTimeout(200)
    const kutu=await f.evaluate(e=>{let x=e; while(x&&!(x.className||'').toString().includes('ds-field__box')&&x.getBoundingClientRect().width<200) x=x.parentElement; const r=x.getBoundingClientRect(); return {x:Math.max(0,r.x-20),y:Math.max(0,r.y-50),width:Math.min(innerWidth,r.width+60),height:r.height+80}})
    await p.screenshot({path:`${D}/t-bos-${w}-${t}.png`,clip:kutu})
    await tik(p,p.getByRole('button',{name:/Open the calendar/})); await p.waitForTimeout(600)
    await p.screenshot({path:`${D}/t-takvim-${w}-${t}.png`})
    await tik(p,p.getByRole('button',{name:'Autumn term'})); await p.waitForTimeout(500)
    await p.screenshot({path:`${D}/t-secili-takvim-${w}-${t}.png`})
    const done=p.getByRole('button',{name:'Done'}); if(await done.count()) await tik(p,done); else await p.keyboard.press('Escape'); await p.waitForTimeout(500)
    await p.screenshot({path:`${D}/t-dolu-${w}-${t}.png`,clip:kutu})
    log(w,t,JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('input[aria-label="First day"],input[aria-label="Last day"]')].map(e=>[e.value,e.scrollWidth,e.clientWidth]))))
    await p.context().close()
  }
}finally{await b.close()}
