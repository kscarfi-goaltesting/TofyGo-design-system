import {ac,git,sayfa,D,tik,metin,kayit,kareYaz} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const odak=p=>p.evaluate(()=>{const e=document.activeElement; return e.tagName+' "'+(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,60)+'"'})
try{
  const p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'alert-dialog--failed',{theme:'light',audience:'adult'})
  log(await metin(p,'body',400))
  await tik(p,p.getByRole('button',{name:'Delete class'})); 
  for(const t of [150,600,1200,1500]){ await p.waitForTimeout(t); log(t, await metin(p,'body',400), '| odak', await odak(p)) }
  await p.screenshot({path:`${D}/i-sil-basarisiz.png`})
  // klavye: ayarlar silme penceresi
  await git(p,'ekranlar-ayarlar--default',{theme:'light'})
  const d=p.getByRole('button',{name:'Delete the map'}); await d.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(600); log('acildi odak',await odak(p))
  await p.keyboard.press('Tab'); log('tab',await odak(p)); await p.keyboard.press('Tab'); log('tab2',await odak(p)); await p.keyboard.press('Escape'); await p.waitForTimeout(500); log('esc odak',await odak(p))
  await p.keyboard.press('Enter'); await p.waitForTimeout(600); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await p.waitForTimeout(1800); log('silindi odak',await odak(p),'|',await metin(p,'body',600))
  await p.screenshot({path:`${D}/i-ayar-silindi.png`})
}finally{await b.close()}
