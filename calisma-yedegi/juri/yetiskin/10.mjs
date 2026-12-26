import {ac,git,sayfa,D,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const odak=p=>p.evaluate(()=>{const e=document.activeElement; return e.tagName+'.'+(e.className||'').toString().slice(0,60)+' #'+e.id+' "'+(e.getAttribute('aria-label')||e.textContent||'').slice(0,60)+'"'})
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-sinif-formu--default',{theme:'light'})
  // klavye ile bastan sona
  for(let i=0;i<14;i++){ await p.keyboard.press('Tab'); log(i,await odak(p)) }
  await tik(p,p.getByRole('button',{name:'Save the class'})); await p.waitForTimeout(600)
  log('hata sonrasi',await odak(p))
  await p.keyboard.press('Tab'); log(await odak(p)); await p.keyboard.press('Enter'); await p.waitForTimeout(500); log('ozetten',await odak(p), await p.evaluate(()=>scrollY))
  await p.keyboard.type('Class 4B',{delay:20}); await p.waitForTimeout(300)
  await p.screenshot({path:`${D}/i-form-duzelt1.png`})
  log(await metin(p,'body',400))
  await p.keyboard.press('Tab'); await p.waitForTimeout(500)
  await p.screenshot({path:`${D}/i-form-duzelt2.png`})
  log('sonra',await odak(p),await metin(p,'body',400))
  await p.keyboard.press('Enter'); await p.waitForTimeout(500)
  await p.screenshot({path:`${D}/i-form-secim.png`})
  await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await p.waitForTimeout(500)
  await p.screenshot({path:`${D}/i-form-secim2.png`})
  log('secim sonra',await odak(p),await metin(p,'body',400))
}finally{await b.close()}
