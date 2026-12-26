import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const odak=p=>p.evaluate(()=>{const e=document.activeElement; return e.tagName+' "'+(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,40)+'"'})
const canli=p=>p.evaluate(()=>[...document.querySelectorAll('[aria-live],[role=status],[role=alert]')].map(e=>(e.getAttribute('role')||e.getAttribute('aria-live'))+':'+e.textContent.trim().slice(0,60)).filter(x=>x.split(':')[1]))
try{
  const p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await p.addInitScript(()=>{ window.__canli=[]; new MutationObserver(ms=>{ for(const m of ms){ const e=(m.target.nodeType===3?m.target.parentElement:m.target)?.closest?.('[aria-live],[role=status],[role=alert]'); if(e&&e.textContent.trim()) window.__canli.push(e.textContent.trim().slice(0,80)) } }).observe(document,{subtree:true,childList:true,characterData:true}) })
  await git(p,'ekranlar-ayarlar--default',{theme:'light'})
  const d=p.getByRole('button',{name:'Delete the map'}); await d.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(600)
  await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await p.waitForTimeout(2500); log('ayarlar silindi: odak',await odak(p),'canli',JSON.stringify(await canli(p)),'gecmis',JSON.stringify(await p.evaluate(()=>[...new Set(window.__canli)])))
  await p.keyboard.press('Tab'); log('sonraki Tab', await odak(p))
  await git(p,'ekranlar-sinif-formu--default',{theme:'light'})
  await p.getByRole('textbox',{name:'Class name'}).fill('Class 4B'); await p.locator('#storybook-root button.ds-select__button').first().focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(300); await p.keyboard.press('Enter'); await p.waitForTimeout(300)
  await p.getByRole('button',{name:'Save the class'}).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(1500); log('kaydedildi odak',await odak(p),'canli',JSON.stringify(await p.evaluate(()=>[...new Set(window.__canli)])))
  await p.getByRole('button',{name:'Delete the class'}).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(600); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await p.waitForTimeout(2500)
  log('sinif silindi: odak',await odak(p),'gecmis',JSON.stringify(await p.evaluate(()=>[...new Set(window.__canli)])))
}finally{await b.close()}
