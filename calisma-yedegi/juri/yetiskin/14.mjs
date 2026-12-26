import {ac,git,sayfa,D,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const odak=p=>p.evaluate(()=>{const e=document.activeElement; return e.tagName+'.'+(e.className||'').toString().slice(0,60)+' "'+(e.getAttribute('aria-label')||e.textContent||'').slice(0,60)+'"'})
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-sinif-formu--default',{theme:'light'})
  await p.getByRole('textbox',{name:'Class name'}).fill('Class 4B')
  await p.locator('#storybook-root button.ds-select__button').first().click(); await p.waitForTimeout(300)
  await tik(p,p.getByRole('option',{name:'Short stories'})); await p.waitForTimeout(400)
  await tik(p,p.getByRole('button',{name:'Save the class'})); await p.waitForTimeout(2000)
  await p.evaluate(()=>scrollTo(0,9999)); await p.waitForTimeout(300)
  await p.screenshot({path:`${D}/i-form-kayitli-alt.png`})
  await tik(p,p.getByRole('button',{name:'Delete the class'})); await p.waitForTimeout(700)
  await p.screenshot({path:`${D}/i-form-sil.png`})
  log('odak',await odak(p)); log(await p.locator('[role=alertdialog],[role=dialog]').ariaSnapshot())
  await tik(p,p.getByRole('alertdialog').getByRole('button').last()); await p.waitForTimeout(200); await p.screenshot({path:`${D}/i-form-sil2.png`}); await p.waitForTimeout(1800)
  await p.screenshot({path:`${D}/i-form-sil3.png`}); log('silindi',await metin(p,'body',600), await odak(p))
  // ayarlar
  await git(p,'ekranlar-ayarlar--default',{theme:'light'})
  await tik(p,p.getByRole('button',{name:'Delete the map'})); await p.waitForTimeout(700)
  await p.screenshot({path:`${D}/i-ayar-sil.png`})
  log('odak',await odak(p)); log(await p.locator('[role=alertdialog],[role=dialog]').ariaSnapshot())
}finally{await b.close()}
