import {ac,git,sayfa,D,TABAN,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(8000)
  await p.goto(`${TABAN}/storybook/?path=/story/ekranlar-ebeveyn-raporu--default`,{waitUntil:'load'}); await p.waitForTimeout(3500)
  await p.screenshot({path:`${D}/sb-1280.png`})
  const g=await p.frameLocator('#storybook-preview-iframe').locator('body').evaluate(()=>{ try{ const c=window.__STORYBOOK_PREVIEW__; return JSON.stringify({g:c?.storyStoreValue?.userGlobals?.globals||c?.storyStore?.userGlobals?.globals, t:c?.storyStoreValue?.projectAnnotations?.globalTypes}) }catch(e){return String(e)} })
  log(g.slice(0,3000))
}finally{await b.close()}
