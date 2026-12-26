import {ac,git,sayfa,D,tik,metin,args,TABAN} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
 for(const [w,h] of [[1280,800],[390,844]]){
  const p=await sayfa(b,w,h); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'}); await tik(p,p.getByRole('button',{name:'To print',exact:true}).first()); await p.waitForTimeout(600); await p.mouse.move(5,h-5)
  await p.screenshot({path:`${D}/o6p-once-${w}.png`})
  await p.evaluate(([T,w])=>{
    const F="'Atkinson Hyperlegible Next'"; const A=T+'/storybook/assets/'
    const kart=document.querySelector('.ds-safe-area-screen__content .ds-card')||document.querySelector('.ds-list').parentElement
    const g=document.createElement('div'); g.style.cssText=`display:grid;grid-template-columns:repeat(${w<600?1:3},1fr);gap:24px;color:#3a2462;font:400 18px/27px ${F}`
    const kucuk=w<600
    const kelime=[['map','word-map-CkLSnNaA.webp'],['ticket','word-key-BvLPPlu5.webp'],['clock','word-clock-DbEujtFu.webp'],['camera','word-camera-BnoAjntR.webp'],['tea','word-tea-CI51NlDU.webp'],['hat','word-hat-C95kzRO1.webp']]
    const sayfa1=`<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:12px">${kelime.map(([k,s])=>`<div style="border:1.5px solid #8066b4;border-radius:6px;display:flex;flex-direction:column;align-items:center;padding:4px 0"><img src="${A+s}" style="width:44px;height:44px;object-fit:contain"><b style="font-size:12px;line-height:16px">${k}</b></div>`).join('')}</div>`
    const sayfa2=`<div style="padding:16px 14px">${['Aa','Bb','Cc','Dd','Ee'].map(x=>`<div style="border-bottom:1.5px solid #8066b4;height:42px;font:700 26px/40px 'Baloo 2';color:#b596e9">${x} ${x} ${x}</div>`).join('')}</div>`
    const sayfa3=`<div style="padding:18px;height:100%;box-sizing:border-box;display:flex;flex-direction:column;gap:12px;align-items:center;justify-content:center"><b style="font:700 18px/22px 'Baloo 2'">Passport</b><span style="width:96px;height:96px;border:2px solid #8066b4;border-radius:50%"></span><span style="width:110px;height:2px;background:#8066b4"></span></div>`
    const k=(t,a,s,ana)=>`<article style="background:#fff;border-radius:24px;padding:${kucuk?'16px':'24px'};display:flex;${kucuk?'gap:16px;align-items:center':'flex-direction:column;gap:16px'}"><div style="background:#eee7f9;border-radius:16px;display:flex;justify-content:center;padding:${kucuk?'12px':'24px 0'};flex:none"><div style="width:${kucuk?84:170}px;height:${kucuk?119:240}px;background:#fff;overflow:hidden"><div style="width:170px;height:240px;transform-origin:0 0;transform:scale(${kucuk?84/170:1})">${s}</div></div></div><div style="flex:1"><b style="display:block">${t}</b><span style="color:#5f5180;font-size:14px;line-height:21px">${a}</span></div>${kucuk?'':`<button style="height:48px;border:0;border-radius:16px;background:${ana?'#8350da':'#e1dbfa'};color:${ana?'#fff':'#3a2462'};font:700 18px/22px ${F}">Print</button>`}</article>`
    g.innerHTML=k('Word cards: this week’s words','12 words · 2 pages',sayfa1,1)+k('Letter lines','1 page',sayfa2)+k('A passport to colour','4 pages',sayfa3)
    kart.replaceWith(g)
  },[TABAN,w]); await p.waitForTimeout(700); await p.screenshot({path:`${D}/o6p-sonra-${w}.png`})
  log(w, await p.evaluate(()=>[...document.querySelectorAll('article')].map(e=>{const r=e.getBoundingClientRect(); return [r.x,r.y,r.width,r.height].map(Math.round).join(',')})))
  await p.context().close() }
}finally{await b.close()}
