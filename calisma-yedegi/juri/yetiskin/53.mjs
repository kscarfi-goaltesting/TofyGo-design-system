import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const ad=['Ada','Ali Kerem','Asya','Azra Nur','Bora','Can','Ceren','Defne','Deniz','Doruk','Ece','Efe','Ela','Elif Su','Emir','Eylül','Hira','İpek','Kaan','Kerem','Leyla','Mert Ali','Mira','Muhammed Eymen','Nehir','Poyraz','Rüzgar','Zeynep Nur']
const kel=['island, seal','ticket','None','museum, map','please, bread','None','bridge']
const gor=['The blue boat','The school trip','The blue boat','The school trip','At the market','The blue boat','The school trip']
const cocuk=ad.map((n,i)=>({id:'k'+i,name:n,lastTask:gor[i%7],words:kel[i%7]}))
const ID='ekranlar-ogretmen-paneli--default'
try{
  let p=await sayfa(b,390,844); p.setDefaultTimeout(5000)
  await git(p,ID,{theme:'light'}); await args(p,ID,{children:cocuk}); await p.waitForTimeout(300)
  await p.evaluate(cocuk=>{
    const kutu=document.querySelector('.ds-choice-box').cloneNode(true)
    const t=document.querySelector('#storybook-root .ds-table'); const tools=t.querySelector('.ds-table__tools')
    let n=tools.nextElementSibling; const sil=[]; while(n){ sil.push(n); n=n.nextElementSibling } sil.forEach(e=>e.style.display='none')
    const d=document.createElement('div'); d.style.cssText='background:#fff;border-radius:24px;margin-top:0;padding:0 16px;color:#3a2462;font:400 16px/22px "Atkinson Hyperlegible Next"'
    d.innerHTML=cocuk.map((c,i)=>`<div class="satir" style="display:flex;gap:16px;align-items:center;min-height:72px;${i?'border-top:1px solid #d7cbf7':''}"><span class="k"></span><span style="flex:1"><b style="font-size:18px;line-height:24px;display:block">${c.name}</b><span style="color:#5f5180">${c.words==='None'?c.lastTask:c.lastTask+' · <span style="color:#3a2462;font-weight:700">'+c.words+'</span>'}</span></span></div>`).join('')
    d.querySelectorAll('.k').forEach(k=>k.append(kutu.cloneNode(true)))
    t.append(d)
  },cocuk); await p.waitForTimeout(300)
  await p.screenshot({path:`${D}/o6-sonra.png`})
  log('tam gorunen', await p.evaluate(()=>[...document.querySelectorAll('.satir')].filter(r=>{const b=r.getBoundingClientRect(); return b.bottom<=664}).length, ), await p.evaluate(()=>[...document.querySelectorAll('.satir')].slice(0,3).map(r=>r.getBoundingClientRect().height)), 'sayfa', await p.evaluate(()=>document.documentElement.scrollHeight))
}finally{await b.close()}
