import {ac,git,sayfa,D,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await p.addInitScript(()=>{ window.__print=0; window.print=()=>{window.__print++}; const o=window.open; window.__open=[]; window.open=(...a)=>{window.__open.push(a); return null} })
  p.on('download',d=>log('indirme',d.suggestedFilename()))
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'})
  await tik(p,p.getByRole('button',{name:'To print'})); await p.waitForTimeout(500)
  log(await p.locator('#storybook-root').ariaSnapshot())
  for(const s of ['Word cards: the farm','Letter lines','A passport to colour']){
    const once=await p.evaluate(()=>document.body.innerHTML.length)
    await tik(p,s); await p.waitForTimeout(700)
    const sonra=await p.evaluate(()=>[document.body.innerHTML.length,window.__print,JSON.stringify(window.__open),location.href.slice(-60)])
    log(s,once,JSON.stringify(sonra))
  }
  await p.screenshot({path:`${D}/i-print-satir.png`})
}finally{await b.close()}
