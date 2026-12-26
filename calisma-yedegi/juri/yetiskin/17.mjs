import {ac,git,sayfa,D,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
 for(const [w,h] of [[390,844],[1280,800]]){
  const p=await sayfa(b,w,h)
  for(const id of ['ekranlar-ebeveyn-raporu--default','ekranlar-ogretmen-paneli--default','ekranlar-sinif-formu--default','ekranlar-ayarlar--default']){
    await git(p,id,{theme:'light',locale:'tr'})
    const ad=id.replace('ekranlar-','').replace('--default','')
    await p.screenshot({path:`${D}/tr-${ad}-${w}.png`, fullPage:w===390})
    log(w,ad,await metin(p,'body',1000))
  }
  await p.context().close()
 }
}finally{await b.close()}
