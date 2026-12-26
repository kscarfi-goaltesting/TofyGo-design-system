import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const ID='ekranlar-ogretmen-paneli--default'
const UZUN='4B Atatürk İlkokulu öğleden sonra İngilizce konuşma kulübü'
try{
 for(const [w,h,t] of [[1280,800,'100'],[390,844,'100'],[820,1180,'200']]){
  let p=await sayfa(b,w,h); p.setDefaultTimeout(5000)
  await git(p,ID,{theme:'light',text:t})
  await args(p,ID,{className:UZUN,goodNews:'All twenty-eight children finished The boy who built a boat out of old newspapers, and nine of them read it aloud at home.',nextLesson:'Guess a word from the sentence around it, then read the same sentence with the new word.'}); await p.waitForTimeout(300)
  await p.screenshot({path:`${D}/u-panel-${w}-${t}.png`})
  await tik(p,p.getByRole('button',{name:'Report',exact:true}).first()); await p.waitForTimeout(500); await p.screenshot({path:`${D}/u-panel-report-${w}-${t}.png`,fullPage:true}); log(w,t,await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight]))
  // form
  await git(p,'ekranlar-sinif-formu--default',{theme:'light',text:t})
  await p.getByRole('textbox',{name:'Class name'}).fill(UZUN); await p.locator('#storybook-root button.ds-select__button').first().focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(300); await p.keyboard.press('Enter'); await p.waitForTimeout(300)
  await p.getByRole('button',{name:'Save the class'}).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(1200); await p.evaluate(()=>scrollTo(0,0)); await p.waitForTimeout(200); await p.screenshot({path:`${D}/u-form-${w}-${t}.png`})
  await p.getByRole('button',{name:'Delete the class'}).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(600); await p.screenshot({path:`${D}/u-form-sil-${w}-${t}.png`}); log('form',await p.evaluate(()=>[document.documentElement.scrollWidth, document.querySelector('[role=alertdialog],[role=dialog]')?.innerText.replace(/\n+/g,' | ')]))
  await p.context().close()
 }
}finally{await b.close()}
