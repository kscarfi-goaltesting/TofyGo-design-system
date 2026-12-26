import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const ID='ekranlar-ebeveyn-raporu--default'
try{
 for(const [w,h] of [[1280,800],[390,844]]){
  let p=await sayfa(b,w,h); p.setDefaultTimeout(5000)
  const al=()=>p.evaluate(()=>{ const s=window.__STORYBOOK_PREVIEW__?.storyRenders?.[0]?.story || window.__STORYBOOK_PREVIEW__?.currentRender?.story; return s.initialArgs.weeks })
  await git(p,ID,{theme:'light'})
  const weeks=await al()
  const gun=['Monday','Tuesday','Wednesday','Thursday','Friday']
  // dolu hafta: 14 gorev, uzun ad, uzun cumle, yuksek sayi
  const dolu=JSON.parse(JSON.stringify(weeks)); 
  dolu[0].summary='Muhammed Eymen can follow a short talk about a trip, find the main idea in a page of text and answer in two or three sentences without help.'
  dolu[0].skills=[{id:'reading',label:'Reading and understanding',value:24},{id:'listening',label:'Listening',value:11},{id:'speaking',label:'Speaking',value:3},{id:'writing',label:'Writing',value:0}]
  dolu[0].tasks=Array.from({length:14},(_,i)=>({...weeks[0].tasks[i%3],id:'t'+i,title:i%4==1?'The boy who built a boat out of old newspapers':weeks[0].tasks[i%3].title,time:gun[i%5]}))
  await args(p,ID,{name:'Muhammed Eymen Karahasanoğlu',weeks:dolu}); await p.waitForTimeout(500)
  await p.screenshot({path:`${D}/v-rapor-dolu-${w}.png`,fullPage:true}); log(w,'dolu',await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight]))
  const bos=JSON.parse(JSON.stringify(weeks)); bos[0].skills=bos[0].skills.map(s=>({...s,value:0})); bos[0].tasks=[]; bos[0].summary='Deniz did not open the app this week.'
  await args(p,ID,{name:'Deniz',weeks:bos}); await p.waitForTimeout(500)
  await p.screenshot({path:`${D}/v-rapor-bos-${w}.png`,fullPage:true}); log(w,'bos',await metin(p,'#storybook-root',600))
  await p.context().close()
 }
}finally{await b.close()}
