import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  for(const [w,h] of [[1280,800],[390,844]]){
  let p=await sayfa(b,w,h); p.setDefaultTimeout(5000)
  await git(p,'qrcode--for-print',{theme:'light',audience:'adult'})
  const html=await p.evaluate(()=>{const x=[...document.querySelectorAll('#storybook-root *')].find(e=>/qr/i.test(e.getAttribute('class')||'')); return x.outerHTML}); log(html.slice(0,120))
  await git(p,'ekranlar-sinif-formu--default',{theme:'light'})
  await p.getByRole('textbox',{name:'Class name'}).fill('Class 4B'); await p.locator('#storybook-root button.ds-select__button').first().focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(300); await p.keyboard.press('Enter'); await p.waitForTimeout(300)
  await p.getByRole('button',{name:'Save the class'}).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(1500); 
  if(w===390) await p.screenshot({path:`${D}/o3-once-390.png`})
  await p.evaluate(([html,w])=>{
    document.activeElement.blur?.()
    const c=document.querySelector('.ds-safe-area-screen__content'); const kart=c.querySelector('.ds-card')
    const F="'Atkinson Hyperlegible Next'"
    const o=document.createElement('div'); o.style.cssText=`background:#fff;border-radius:24px;padding:12px 12px 12px 24px;display:flex;gap:16px;align-items:center;color:#3a2462;font:400 18px/27px ${F}`
    o.innerHTML=`<span style="flex:1"><b>First words</b><span style="color:#5f5180"> · Autumn term</span></span><button style="height:48px;border:0;border-radius:16px;background:#e1dbfa;color:#3a2462;font:700 18px/22px ${F};padding:0 20px">Change</button>`
    const j=document.createElement('section'); j.style.cssText=`background:#fff;border-radius:24px;padding:24px;display:flex;flex-direction:${w<600?'column':'row'};gap:${w<600?16:32}px;align-items:center;color:#3a2462;font:400 18px/27px ${F}`
    j.innerHTML=`<div class="q" style="flex:none">${html}</div><div style="flex:1;${w<600?'width:100%':''}"><h2 style="font:700 ${w<600?26:32}px/${w<600?31:38}px 'Baloo 2';margin:0">Children join with this card</h2><p style="margin:8px 0 24px">They open TofyGo and point the camera at the code, or type the two words.</p><button style="height:48px;border:0;border-radius:16px;background:#8350da;color:#fff;font:700 18px/22px ${F};padding:0 20px;${w<600?'width:100%':''}">Print a card for each child</button></div>`
    kart.parentElement.insertBefore(o,kart); kart.parentElement.insertBefore(j,kart); kart.remove(); scrollTo(0,0)
    const d=c.querySelector('.ds-page-header__description'); d.textContent='The class is ready.'
  },[html,w]); await p.waitForTimeout(400); await p.screenshot({path:`${D}/o3-sonra${w===390?'-390':''}.png`}); log('kart', await p.evaluate(()=>{const r=document.querySelector('section').getBoundingClientRect(); const q=document.querySelector('section .q').getBoundingClientRect(); return [r.x,r.y,r.width,r.height,'qr',q.width,q.height,'sayfa',document.documentElement.scrollHeight]}))
  await p.context().close() }
}finally{await b.close()}
