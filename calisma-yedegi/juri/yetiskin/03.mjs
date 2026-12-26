import {ac,git,sayfa,D,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  const p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-ebeveyn-raporu--default',{theme:'light'})
  await tik(p,'Last week'); await p.waitForTimeout(900)
  await p.screenshot({path:`${D}/i-rapor-last.png`})
  log('last:', await metin(p))
  await tik(p,'This week'); await p.waitForTimeout(600)
  await tik(p,'The school trip'); await p.waitForTimeout(900)
  await p.screenshot({path:`${D}/i-rapor-satir.png`})
  log('satir:', await metin(p,'body'))
  await git(p,'ekranlar-ebeveyn-raporu--default',{theme:'light'})
  log(await p.locator('#storybook-root').ariaSnapshot())
}finally{await b.close()}
