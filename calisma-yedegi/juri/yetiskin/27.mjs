import {ac,sayfa,D,TABAN,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
 for(const [w,h] of [[390,844],[820,1180]]){
  const p=await sayfa(b,w,h); p.setDefaultTimeout(5000)
  for(const id of ['ekranlar-ebeveyn-raporu--default','ekranlar-ogretmen-paneli--default','ekranlar-sinif-formu--default','ekranlar-ayarlar--default']){
    await p.goto(`${TABAN}/native/iframe.html?id=${id}&viewMode=story&globals=theme:light`,{waitUntil:'load'}); await p.waitForFunction(()=>document.querySelector('#storybook-root')?.children.length>0,null,{timeout:20000}).catch(()=>{}); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(1500)
    const ad=id.replace('ekranlar-','').replace('--default','')
    await p.screenshot({path:`${D}/n-${ad}-${w}.png`})
    log(w,ad,(await metin(p,'#storybook-root',300)))
  }
  await p.context().close()
 }
}finally{await b.close()}
