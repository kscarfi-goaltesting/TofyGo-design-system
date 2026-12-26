import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const odak=p=>p.evaluate(()=>{const e=document.activeElement; const r=e.getBoundingClientRect(); return e.tagName+' "'+(e.getAttribute('aria-label')||e.closest('label')?.innerText||e.textContent||e.id||'').trim().replace(/\s+/g,' ').slice(0,46)+'" '+Math.round(r.x)+','+Math.round(r.y)})
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'})
  const sira=[]; for(let i=0;i<14;i++){ await p.keyboard.press('Tab'); sira.push(await odak(p)) } log('panel Tab sirasi:\n '+sira.join('\n '))
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'})
  await p.getByRole('checkbox',{name:'Select Bora'}).focus(); await p.keyboard.press('Space'); await p.waitForTimeout(200); await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); await p.keyboard.press('Space'); await p.waitForTimeout(300); log('secim',(await metin(p,'#storybook-root',200)), await odak(p))
  await p.screenshot({path:`${D}/k-secim.png`})
  await p.getByRole('button',{name:/Give a task/}).first().focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(600); log('gorev penceresi odak',await odak(p)); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(200); log('ok',await odak(p)); await p.screenshot({path:`${D}/k-gorev.png`}); await p.keyboard.press('Tab'); log('tab',await odak(p)); await p.keyboard.press('Tab'); log('tab',await odak(p)); await p.keyboard.press('Tab'); log('tab',await odak(p)); await p.keyboard.press('Escape'); await p.waitForTimeout(400); log('esc',await odak(p))
  // yan gezinme
  await p.getByRole('button',{name:'Report',exact:true}).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(500); log('Report',await odak(p), '| baslik', await p.evaluate(()=>document.querySelector('#storybook-root h1')?.textContent))
  // takvim klavyeyle
  await git(p,'ekranlar-sinif-formu--default',{theme:'light'})
  await p.getByRole('button',{name:/Open the calendar/}).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(600); log('takvim acildi',await odak(p))
  for(const t of ['ArrowLeft','ArrowUp','Home','End','PageDown','PageUp']){ await p.keyboard.press(t); await p.waitForTimeout(250); log(t,await odak(p)) }
  await p.keyboard.press('Enter'); await p.waitForTimeout(200); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(200); await p.screenshot({path:`${D}/k-takvim.png`}); log(await p.evaluate(()=>document.querySelector('[role=dialog]')?.innerText.split('\n').slice(-3).join(' | '))); await p.keyboard.press('Enter'); await p.waitForTimeout(300); log('ikinci gun',await odak(p)); await p.keyboard.press('Escape'); await p.waitForTimeout(400); log('esc',await odak(p))
}finally{await b.close()}
