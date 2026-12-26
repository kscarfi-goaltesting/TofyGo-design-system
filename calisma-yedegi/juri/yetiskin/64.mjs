import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const ID='ekranlar-ebeveyn-raporu--default'
try{
  const p=await sayfa(b,390,844); p.setDefaultTimeout(5000)
  await git(p,ID,{theme:'light'})
  const weeks=await p.evaluate(()=>{ const s=window.__STORYBOOK_PREVIEW__?.storyRenders?.[0]?.story || window.__STORYBOOK_PREVIEW__?.currentRender?.story; return s.initialArgs.weeks })
  const bos=JSON.parse(JSON.stringify(weeks)); bos[0].skills=bos[0].skills.map(s=>({...s,value:0})); bos[0].tasks=[]; bos[0].summary='Deniz did not open the app this week.'
  await args(p,ID,{weeks:bos}); await p.waitForTimeout(600); await p.screenshot({path:`${D}/o7-once.png`,fullPage:false})
  log('once', await p.evaluate(()=>[document.documentElement.scrollHeight, ...[...document.querySelectorAll('.ds-card,.ds-surface--accent,.ds-surface')].map(e=>{const r=e.getBoundingClientRect(); return [r.y,r.height].map(Math.round).join('+')})]))
  await p.evaluate(()=>{
    const c=document.querySelector('.ds-safe-area-screen__content'); const seg=c.querySelector('.ds-segmented-control'); const ana=seg.nextElementSibling
    const L=document.createElement('div'); L.innerHTML='<p style="margin:0;color:#3a2462;font:700 28px/32px \'Baloo 2\'">A quiet week.</p><p style="margin:8px 0 0;color:#5f5180;font:400 18px/27px \'Atkinson Hyperlegible Next\'">Nothing is lost. The map waits in the same place.</p>'
    c.insertBefore(L,ana); for(const k of ana.querySelectorAll('.ds-card')) k.remove()
  }); await p.waitForTimeout(300); await p.screenshot({path:`${D}/o7-sonra.png`})
  log('sonra', await p.evaluate(()=>[document.documentElement.scrollHeight, Math.round([...document.querySelectorAll('.ds-surface')].pop().getBoundingClientRect().y)]))
  // telefon satiri: ayni veriyle once sayfa boyu
  const ad=['Ada','Ali Kerem','Asya','Azra Nur','Bora','Can','Ceren','Defne','Deniz','Doruk','Ece','Efe','Ela','Elif Su','Emir','Eylül','Hira','İpek','Kaan','Kerem','Leyla','Mert Ali','Mira','Muhammed Eymen','Nehir','Poyraz','Rüzgar','Zeynep Nur']
  const kel=['island, seal','ticket','None','museum, map','please, bread','None','bridge']; const gor=['The blue boat','The school trip','The blue boat','The school trip','At the market','The blue boat','The school trip']
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'}); await args(p,'ekranlar-ogretmen-paneli--default',{children:ad.map((n,i)=>({id:'k'+i,name:n,lastTask:gor[i%7],words:kel[i%7]}))}); await p.waitForTimeout(400)
  log('panel 390 sayfa', await p.evaluate(()=>[document.documentElement.scrollHeight, [...document.querySelectorAll('#storybook-root .ds-table [class*=card], #storybook-root .ds-table li')].slice(0,3).map(e=>[e.className,Math.round(e.getBoundingClientRect().y),Math.round(e.getBoundingClientRect().height)].join(' '))]))
}finally{await b.close()}
