import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const ad=['Ada','Ali Kerem','Asya','Azra Nur','Bora','Can','Ceren','Defne','Deniz','Doruk','Ece','Efe','Ela','Elif Su','Emir','Eylül','Hira','İpek','Kaan','Kerem','Leyla','Mert Ali','Mira','Muhammed Eymen','Nehir','Poyraz','Rüzgar','Zeynep Nur']
const gor=['The blue boat','The school trip','At the market','A letter home','In the house']
const kel=['island, seal','ticket','None','museum, map','please, bread','None','kitchen, bedroom, bathroom','boat, island, seal, wave, storm']
const cocuk=ad.map((n,i)=>({id:'k'+i,name:n,lastTask:gor[i%5],words:kel[i%8]}))
try{
 for(const [w,h] of [[1280,800],[820,1180],[390,844]]){
  let p=await sayfa(b,w,h); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'})
  await args(p,'ekranlar-ogretmen-paneli--default',{children:cocuk})
  await p.screenshot({path:`${D}/v-panel28-${w}.png`})
  log(w,JSON.stringify(await p.evaluate(()=>({sh:document.documentElement.scrollHeight,sw:document.documentElement.scrollWidth}))))
  await p.evaluate(()=>scrollTo(0,900)); await p.waitForTimeout(400)
  await p.screenshot({path:`${D}/v-panel28-${w}-asagi.png`})
  await p.context().close()
 }
}finally{await b.close()}
