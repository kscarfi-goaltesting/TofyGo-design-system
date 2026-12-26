import {ac,git,sayfa,D,tik,metin,args,kayit,kareYaz} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
 for(const [w,h] of [[390,844],[820,1180],[1280,800]]){
  const p=await sayfa(b,w,h); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-sinif-formu--default',{theme:'light'})
  await p.getByRole('button',{name:'Save the class'}).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(900)
  await p.getByRole('textbox',{name:'Class name'}).focus(); await p.waitForTimeout(300)
  const y=()=>p.evaluate(()=>[Math.round(document.querySelector('#storybook-root input').getBoundingClientRect().y), Math.round(scrollY)])
  const once=await y(); await p.screenshot({path:`${D}/z-${w}-0.png`})
  await p.keyboard.press('C'); await p.waitForTimeout(16); const hemen=await y(); await p.waitForTimeout(600); const son=await y(); await p.screenshot({path:`${D}/z-${w}-1.png`})
  log(w,'alan y: once',once,'hemen',hemen,'son',son)
  // son hata: duzey sec
  await p.locator('#storybook-root button.ds-select__button').first().focus(); const s0=await p.evaluate(()=>Math.round(document.activeElement.getBoundingClientRect().y)); await p.keyboard.press('Enter'); await p.waitForTimeout(300); await p.keyboard.press('Enter'); await p.waitForTimeout(500); log(w,'duzey y', s0, await p.evaluate(()=>[Math.round(document.activeElement.getBoundingClientRect().y),scrollY]))
  await p.context().close() }
}finally{await b.close()}
