import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const odak=p=>p.evaluate(()=>{const e=document.activeElement; return e.tagName+' "'+(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,50)+'"'})
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await p.addInitScript(()=>{ window.__canli=[]; new MutationObserver(ms=>{ for(const m of ms){ const e=(m.target.nodeType===3?m.target.parentElement:m.target)?.closest?.('[aria-live],[role=status],[role=alert]'); if(e&&e.textContent.trim()) window.__canli.push(e.textContent.trim().slice(0,80)) } }).observe(document,{subtree:true,childList:true,characterData:true}) })
  await git(p,'filter-bar--on-reports',{theme:'light',audience:'adult'})
  await p.keyboard.press('Tab'); log('1',await odak(p)); await p.keyboard.press('Enter'); await p.waitForTimeout(500); log('acildi',await odak(p)); await p.screenshot({path:`${D}/fb-1.png`})
  log(await p.evaluate(()=>[...document.querySelectorAll('[role=dialog],[role=listbox]')].map(e=>e.innerText.replace(/\n+/g,' | ').slice(0,300)).join(' ### ')))
  await p.keyboard.press('ArrowDown'); await p.waitForTimeout(150); log('ok',await odak(p)); await p.keyboard.press('Space'); await p.waitForTimeout(500); log('secildi',await odak(p), await metin(p,'#storybook-root',500)); await p.screenshot({path:`${D}/fb-2.png`})
  await p.keyboard.press('Escape'); await p.waitForTimeout(400); log('esc',await odak(p),await metin(p,'#storybook-root',500))
  // ikinci ve ucuncu suzgec, sifir sonuc
  await p.keyboard.press('Tab'); log('2',await odak(p)); await p.keyboard.press('Enter'); await p.waitForTimeout(500); log('acildi',await odak(p), await p.evaluate(()=>[...document.querySelectorAll('[role=dialog]')].map(e=>e.innerText.replace(/\n+/g,' | ').slice(0,300)).join(' ### '))); 
  for(let i=0;i<3;i++){ await p.keyboard.press('ArrowDown'); await p.waitForTimeout(100) } log(await odak(p)); await p.keyboard.press('Space'); await p.waitForTimeout(400); await p.keyboard.press('Escape'); await p.waitForTimeout(400); log('sonuc',await metin(p,'#storybook-root',600)); await p.screenshot({path:`${D}/fb-3.png`})
  log('canli',JSON.stringify(await p.evaluate(()=>[...new Set(window.__canli)])))
}finally{await b.close()}
