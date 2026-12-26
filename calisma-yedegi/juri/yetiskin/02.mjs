import {ac,git,sayfa,D} from './lib.mjs'
const b=await ac()
try{
 for(const [w,h] of [[390,844],[820,1180],[1280,800]]){
  const p=await sayfa(b,w,h)
  for(const id of ['ekranlar-ebeveyn-raporu--default','ekranlar-ogretmen-paneli--default','ekranlar-sinif-formu--default','ekranlar-ayarlar--default']){
    await git(p,id,{theme:'dark'})
    const ad=id.replace('ekranlar-','').replace('--default','')
    await p.screenshot({path:`${D}/${ad}-${w}-dark.png`, fullPage: w===390})
  }
  await p.context().close()
 }
 const p=await sayfa(b,390,844)
 for(const id of ['ekranlar-ebeveyn-raporu--default','ekranlar-ogretmen-paneli--default','ekranlar-sinif-formu--default','ekranlar-ayarlar--default']){
    await git(p,id,{theme:'light'})
    const ad=id.replace('ekranlar-','').replace('--default','')
    await p.evaluate(()=>scrollTo(0,99999)); await p.waitForTimeout(300)
    await p.screenshot({path:`${D}/${ad}-390-light-alt.png`})
 }
}finally{await b.close()}
