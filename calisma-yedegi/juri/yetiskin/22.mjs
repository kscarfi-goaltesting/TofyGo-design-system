import {ac,git,sayfa,D,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  for(const id of ['ekranlar-ogretmen-paneli--default','ekranlar-ebeveyn-raporu--default','ekranlar-sinif-formu--default','ekranlar-ayarlar--default','table--default','table--selecting']){
    await git(p,id,{theme:'light'})
    log(id, await p.evaluate(()=>{ const c=window.__STORYBOOK_PREVIEW__; const r=c.currentRender||c.storyRenders?.[0]; const s=r?.story; const a=c.storyStoreValue?.args?.argsByStoryId?.[r.id]; return JSON.stringify(a,(k,v)=>typeof v==='function'?'fn':v).slice(0,1800) }))
  }
}catch(e){log(String(e))}finally{await b.close()}
