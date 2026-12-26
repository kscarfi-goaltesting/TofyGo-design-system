import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const ad=['Ada','Ali Kerem','Asya','Azra Nur','Bora','Can','Ceren','Defne','Deniz','Doruk','Ece','Efe','Ela','Elif Su','Emir','Eylül','Hira','İpek','Kaan','Kerem','Leyla','Mert Ali','Mira','Muhammed Eymen','Nehir','Poyraz','Rüzgar','Zeynep Nur']
const gor=['The blue boat','The school trip','At the market','A letter home','In the house']
const kel=['island, seal','ticket','None','museum, map','please, bread','None','kitchen, bedroom, bathroom','boat, island, seal, wave, storm']
const cocuk=ad.map((n,i)=>({id:'k'+i,name:n,lastTask:gor[i%5],words:kel[i%8]}))
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'})
  await args(p,'ekranlar-ogretmen-paneli--default',{children:cocuk})
  await tik(p,'Nehir'); await tik(p,'Zeynep Nur'); await p.mouse.move(100,700); await p.waitForTimeout(400)
  await p.screenshot({path:`${D}/v-panel28-secili-1280.png`})
  log('scroll',await p.evaluate(()=>scrollY), JSON.stringify(await p.getByRole('button',{name:/Give a task/}).boundingBox()))
  log('baslik satiri', await p.evaluate(()=>{const t=document.querySelector('thead'); const r=t.getBoundingClientRect(); return [r.top,r.bottom,getComputedStyle(t.querySelector('th')).position]}))
  await p.context().close()
  // telefon: 28 cocuk, sutun etiketi sayisi
  p=await sayfa(b,390,844); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'})
  await args(p,'ekranlar-ogretmen-paneli--default',{children:cocuk})
  log('kart yukseklikleri', JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('tbody tr')].map(r=>Math.round(r.getBoundingClientRect().height)))))
  log('alt cubuklar', JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('*')].filter(e=>['fixed','sticky'].includes(getComputedStyle(e).position)&&e.getBoundingClientRect().height>40).map(e=>[e.className.toString().slice(0,50),Math.round(e.getBoundingClientRect().top),Math.round(e.getBoundingClientRect().height)]))))
}finally{await b.close()}
