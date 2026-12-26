import {ac,git,sayfa,D} from './lib.mjs'
const b=await ac()
const ids=['ekranlar-ebeveyn-raporu--default','ekranlar-öğretmen-paneli--default']
try{
 for(const [w,h] of [[390,844],[820,1180],[1280,800]]){
  const p=await sayfa(b,w,h)
  for(const id of process.argv.slice(2)){
    await git(p,id,{theme:'light'})
    const ad=id.replace('ekranlar-','').replace('--default','')
    await p.screenshot({path:`${D}/${ad}-${w}-light.png`})
    const m=await p.evaluate(()=>({sh:document.documentElement.scrollHeight,sw:document.documentElement.scrollWidth,ih:innerHeight,iw:innerWidth}))
    console.log(ad,w,JSON.stringify(m))
  }
  await p.context().close()
 }
}finally{await b.close()}
