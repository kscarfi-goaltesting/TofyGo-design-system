import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const ID='ekranlar-ogretmen-paneli--default'
try{
 for(const [w,h] of [[1280,800],[390,844]]){
  let p=await sayfa(b,w,h); p.setDefaultTimeout(5000)
  await git(p,ID,{theme:'light'})
  await args(p,ID,{children:[],goodNews:'',questionTypes:[],worksheets:[]}); await p.waitForTimeout(400)
  await p.screenshot({path:`${D}/v-panel-bos-${w}.png`}); log(w,'bos sinif',await metin(p,'#storybook-root',400), '| buton', await p.evaluate(()=>[...document.querySelectorAll('#storybook-root button')].map(b=>b.textContent.trim()+(b.disabled||b.getAttribute('aria-disabled')==='true'?' (kapali)':'')).join(', ')))
  await tik(p,p.getByRole('button',{name:'Report',exact:true}).first()); await p.waitForTimeout(600); await p.screenshot({path:`${D}/v-panel-bos-report-${w}.png`}); log('report',await metin(p,'#storybook-root',400))
  await tik(p,p.getByRole('button',{name:'To print',exact:true}).first()); await p.waitForTimeout(600); await p.screenshot({path:`${D}/v-panel-bos-print-${w}.png`}); log('print',await metin(p,'#storybook-root',400))
  await p.context().close()
 }
}finally{await b.close()}
