import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  for(const id of ['ekranlar-ebeveyn-raporu--default','ekranlar-ayarlar--default','ekranlar-sinif-formu--default','ekranlar-ogretmen-paneli--default','table--default','report-bars--default','filter-bar--on-reports','alert-dialog--with-list','report-card--default']){
    await git(p,id,{theme:'light'})
    log(id, await p.evaluate(()=>{ const r=window.__STORYBOOK_PREVIEW__?.storyRenders?.[0]?.story || window.__STORYBOOK_PREVIEW__?.currentRender?.story; try{ return JSON.stringify(r?.initialArgs,(k,v)=>typeof v==='function'?'fn':(v&&v.$$typeof?'<el>':v)).slice(0,1500) }catch(e){ return 'hata '+e.message } }))
  }
}finally{await b.close()}
