import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'qrcode--for-print',{theme:'light',audience:'adult'}); await p.screenshot({path:`${D}/q-print.png`}); log(await metin(p,'#storybook-root',400))
  const svg=await p.evaluate(()=>document.querySelector('#storybook-root svg').outerHTML)
  await git(p,'qrcode--default',{theme:'light',audience:'adult'}); await p.screenshot({path:`${D}/q-def.png`}); log(await metin(p,'#storybook-root',400), await p.evaluate(()=>{const r=document.querySelector('#storybook-root svg').getBoundingClientRect(); return [r.width,r.height]}))
  const svg2=await p.evaluate(()=>document.querySelector('#storybook-root svg').outerHTML)
  // sinif formu: kayittan sonra
  await git(p,'ekranlar-sinif-formu--default',{theme:'light'})
  await p.getByRole('textbox',{name:'Class name'}).fill('Class 4B'); await p.locator('#storybook-root button.ds-select__button').first().focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(300); await p.keyboard.press('Enter'); await p.waitForTimeout(300)
  await p.getByRole('button',{name:'Save the class'}).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(1500); 
  await p.screenshot({path:`${D}/o3-once.png`}); await p.evaluate(()=>scrollTo(0,0)); await p.waitForTimeout(200); await p.screenshot({path:`${D}/o3-once-ust.png`})
  log(await p.evaluate(()=>{ const w=(e,d)=>{ if(d>5) return ''; const r=e.getBoundingClientRect(); return '  '.repeat(d)+e.tagName.toLowerCase()+'.'+[...e.classList].join('.')+' '+[r.x,r.y,r.width,r.height].map(Math.round).join(',')+(e.children.length?'':' "'+e.textContent.slice(0,40)+'"')+'\n'+[...e.children].filter(c=>c.tagName!=='svg').map(c=>w(c,d+1)).join('') }; return w(document.querySelector('.ds-safe-area-screen__content'),0) }))
  await p.evaluate(svg=>{
    const c=document.querySelector('.ds-safe-area-screen__content'); const kart=c.querySelector('.ds-card'); const w=kart.getBoundingClientRect()
    const j=document.createElement('section'); j.style.cssText='background:#fff;border-radius:24px;padding:24px;display:flex;gap:32px;align-items:center;color:#3a2462;font:400 18px/27px "Atkinson Hyperlegible Next"'
    j.innerHTML=`<div class="q" style="width:176px;height:176px;flex:none"></div><div style="flex:1"><h2 style="font:700 26px/31px 'Baloo 2';margin:0">Children join with this card</h2><p style="margin:8px 0 0">They open TofyGo and point the camera at the code. No account is needed.</p><p style="margin:8px 0 16px">Or they type <b style="letter-spacing:.06em">4B 72 19</b></p><div style="display:flex;gap:16px"><button style="height:48px;border:0;border-radius:16px;background:#8350da;color:#fff;font:700 18px/22px 'Atkinson Hyperlegible Next';padding:0 20px">Print the cards</button><button style="height:48px;border:0;border-radius:16px;background:#e1dbfa;color:#3a2462;font:700 18px/22px 'Atkinson Hyperlegible Next';padding:0 20px">Copy the code</button></div></div>`
    j.querySelector('.q').innerHTML=svg; const s=j.querySelector('svg'); s.style.width='176px'; s.style.height='176px'
    kart.parentElement.insertBefore(j,kart)
  },svg2); await p.waitForTimeout(400); await p.screenshot({path:`${D}/o3-sonra.png`}); log('kart', await p.evaluate(()=>{const r=document.querySelector('section').getBoundingClientRect(); return [r.x,r.y,r.width,r.height]}))
}finally{await b.close()}
