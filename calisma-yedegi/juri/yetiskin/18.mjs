import {ac,sayfa,D,url,kayit,kareYaz} from './lib.mjs'
const b=await ac()
try{
  const p=await sayfa(b,1280,800)
  await p.goto('about:blank')
  const r=await kayit(p)
  await p.goto(url('ekranlar-ebeveyn-raporu--default',{theme:'light'}),{waitUntil:'load'}); await p.waitForTimeout(3000)
  const k=await r.dur(); console.log(k.length, JSON.stringify(kareYaz(k,'f-rapor')))
}finally{await b.close()}
