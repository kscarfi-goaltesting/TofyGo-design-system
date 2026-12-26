import {ac,sayfa,D,TABAN,git,tik} from './lib.mjs'
const b=await ac()
try{
  const p=await sayfa(b,390,844,{hasTouch:true,isMobile:true}); p.setDefaultTimeout(5000)
  await p.goto(`${TABAN}/ekranlar/ogretmen-paneli/`,{waitUntil:'load'}); await p.waitForTimeout(1200)
  await p.screenshot({path:`${D}/s390-0.png`})
  const btn=p.locator('button[data-ara]:visible').first(); await btn.click(); await p.waitForTimeout(500); await p.keyboard.type('takvim',{delay:20}); await p.waitForTimeout(500); await p.screenshot({path:`${D}/s390-1.png`})
  await p.context().close()
  const q=await sayfa(b,1280,800); q.setDefaultTimeout(5000)
  await q.goto(`${TABAN}/ekranlar/ogretmen-paneli/`,{waitUntil:'load'}); await q.waitForTimeout(800); await q.keyboard.press('/'); await q.waitForTimeout(300); await q.keyboard.type('takvm',{delay:20}); await q.waitForTimeout(500); await q.screenshot({path:`${D}/s-ara-yazim.png`})
}finally{await b.close()}
