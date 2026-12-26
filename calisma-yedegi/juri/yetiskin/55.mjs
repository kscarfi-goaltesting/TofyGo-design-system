import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const ID='ekranlar-ogretmen-paneli--default'
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,ID,{theme:'light'}); await tik(p,p.getByRole('button',{name:'Report',exact:true})); await p.waitForTimeout(600); await p.mouse.move(5,790)
  await p.evaluate(()=>{
    const g=document.querySelector('.ds-grid'); const [kart,yesil]=g.children
    const bant=document.createElement('div'); bant.style.cssText='height:88px;border-radius:24px;background:#c9efd2;display:flex;align-items:center;gap:24px;padding:0 32px;color:#3a2462;margin-bottom:24px;overflow:hidden;position:relative'
    bant.innerHTML='<span style="font:700 18px/27px \'Atkinson Hyperlegible Next\'">Good news</span><span style="font:700 26px/31px \'Baloo 2\'">All six children finished The blue boat.</span>'
    g.parentElement.insertBefore(bant,g)
    yesil.remove()
    kart.querySelector('.ds-report-card__next').remove()
    const satir=[...kart.querySelectorAll('.ds-report-bars__row')]
    satir[0].style.cssText+='background:#eee7f9;border-radius:16px;outline:2px solid #8350da;outline-offset:8px'
    const sag=document.createElement('article'); sag.style.cssText='background:#fff;border-radius:24px;padding:24px;color:#3a2462;font:400 18px/27px "Atkinson Hyperlegible Next";display:flex;flex-direction:column'
    const ad=[['Ada','island, seal'],['Bora','ticket'],['Deniz','museum, map'],['Efe','please, bread'],['Leyla','boat']]
    sag.innerHTML='<h2 style="font:700 22px/26px \'Baloo 2\';margin:0">Words in context</h2><p style="margin:8px 0 8px">5 children asked to read it once more.</p>'+ad.map(([a,k],i)=>`<div style="height:48px;display:flex;align-items:center;${i?'border-top:1px solid #d7cbf7':''}"><b style="flex:1">${a}</b><span style="color:#5f5180">${k}</span></div>`).join('')+'<div style="flex:1"></div><div class="son" style="background:#eee7f9;border-radius:16px;padding:16px;margin-top:16px"><span style="font-size:14px;line-height:21px;display:block">Next step</span><b>Guess a word from the sentence around it.</b></div>'
    g.append(sag)
    const btn=document.querySelector('.ds-button')||null
    const d=document.createElement('button'); d.style.cssText='margin-top:12px;height:48px;border:0;border-radius:16px;background:#8350da;color:#fff;font:700 18px/22px "Atkinson Hyperlegible Next";padding:0 20px;display:block'; d.textContent='Give a task to these 5 children'; sag.querySelector('.son').append(d)
  }); await p.waitForTimeout(400)
  await p.screenshot({path:`${D}/o2-sonra.png`}); log(await p.evaluate(()=>document.documentElement.scrollHeight), await p.evaluate(()=>[...document.querySelectorAll('.ds-grid > *')].map(e=>[e.getBoundingClientRect().y,e.getBoundingClientRect().height].map(Math.round))))
}finally{await b.close()}
