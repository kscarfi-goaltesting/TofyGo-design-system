import {ac,git,sayfa,D,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
 for(const [w,h] of [[390,844],[1280,800]]){
  const p=await sayfa(b,w,h)
  for(const id of ['ekranlar-ebeveyn-raporu--default','ekranlar-ogretmen-paneli--default','ekranlar-sinif-formu--default','ekranlar-ayarlar--default']){
    await git(p,id,{theme:'light',text:'200'}); await p.waitForTimeout(500)
    const ad=id.replace('ekranlar-','').replace('--default','')
    await p.screenshot({path:`${D}/x2-${ad}-${w}.png`, fullPage:true})
    const m=await p.evaluate(()=>{ const iw=innerWidth; const kes=[]; for(const e of document.querySelectorAll('#storybook-root *')){ const s=getComputedStyle(e); if((s.overflowX==='hidden'||s.overflow==='hidden')&&e.scrollWidth>e.clientWidth+1&&e.clientWidth>1&&e.textContent.trim()) kes.push(e.className+' '+e.scrollWidth+'>'+e.clientWidth+' '+e.textContent.trim().slice(0,30)); const r=e.getBoundingClientRect(); if(r.right>iw+1&&r.width>1&&s.position!=='absolute') kes.push('TASMA '+e.className+' '+Math.round(r.right)) } return {sh:document.documentElement.scrollHeight,sw:document.documentElement.scrollWidth,iw,kes:kes.slice(0,8)} })
    log(w,ad,JSON.stringify(m))
  }
  await p.context().close()
 }
}finally{await b.close()}
