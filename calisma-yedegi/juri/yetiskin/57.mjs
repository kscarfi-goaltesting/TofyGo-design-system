import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const ID='ekranlar-ebeveyn-raporu--default'
try{
  for(const [w,h] of [[820,1180],[390,844],[1280,800]]){
  const p=await sayfa(b,w,h); p.setDefaultTimeout(5000)
  await git(p,ID,{theme:'light'}); await p.waitForTimeout(800); if(w!==820) await p.screenshot({path:`${D}/o4-once-${w}.png`})
  await p.evaluate(w=>{
    const c=document.querySelector('.ds-safe-area-screen__content'); const seg=c.querySelector('.ds-segmented-control'); const ana=seg.nextElementSibling
    const L=document.createElement('p'); const f=w<600?[28,32]:w<1000?[36,40]:[40,44]
    L.style.cssText=`margin:0;color:#3a2462;font:700 ${f[0]}px/${f[1]}px "Baloo 2";max-width:${w<600?342:w<1000?640:720}px;text-wrap:balance`; L.textContent='Deniz can follow a short talk about a trip.'
    c.insertBefore(L,ana)
    const [k1,k2]=[...ana.querySelectorAll('.ds-card')]; k1.querySelector('p.ds-text').remove(); k1.querySelector('h2 .ds-whole').textContent='14 tasks this week'
    const sari=ana.querySelector('.ds-surface')
    if(w>=600){
      seg.style.width='244px'
      const sol=k1.parentElement; sol.style.cssText+='display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:stretch'
      ana.style.flexDirection='column'; for(const e of ana.children) e.style.width='100%'
      for(const t of k1.querySelectorAll('th.ds-report-bars__label')){ t.style.width='112px'; t.style.minWidth='0' }
      const st=sari.querySelector('.ds-surface__content > .ds-stack'); st.style.cssText+='display:flex;flex-direction:row;align-items:center;gap:24px'; const [yazi,res]=st.children; yazi.style.flex='1'; res.style.cssText+='display:grid;grid-template-columns:168px 168px;gap:16px;width:352px;flex:none'
    }
  },w); await p.waitForTimeout(500)
  await p.screenshot({path:`${D}/o4-sonra-${w}.png`}); log(w,await p.evaluate(()=>[document.querySelector('.ds-safe-area-screen__content').scrollHeight, Math.round([...document.querySelectorAll('.ds-surface')].pop().getBoundingClientRect().bottom)]))
  await p.context().close() }
}finally{await b.close()}
