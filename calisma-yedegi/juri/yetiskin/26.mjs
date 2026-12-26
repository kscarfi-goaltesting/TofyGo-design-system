import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const durum=p=>p.evaluate(()=>{const r=document.querySelector('#storybook-root'); return (r.innerText.match(/\d+ rows? selected/)||['yok'])[0]+' | dialog '+document.querySelectorAll('[role=dialog]').length})
try{
 for(const [w,h] of [[1280,800],[390,844]]){
  let p=await sayfa(b,w,h); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'})
  const hedef=w>800? p.locator('#storybook-root th[scope=row]').filter({hasText:'Bora'}) : p.locator('#storybook-root').getByText('Bora',{exact:true}).last()
  const r=await hedef.boundingBox(); log(w,'Bora',JSON.stringify(r))
  await p.mouse.move(r.x+20,r.y+r.height/2); await p.waitForTimeout(300)
  log('hover', await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y); const tr=e.closest('tr,li,article,div'); return [e.tagName,e.className,getComputedStyle(e).cursor,getComputedStyle(tr).backgroundColor]},[r.x+20,r.y+r.height/2]))
  await p.mouse.click(r.x+20,r.y+r.height/2); await p.waitForTimeout(500); log('ad hucresine tik:',await durum(p))
  if(w>800){ const r2=await p.locator('#storybook-root td').filter({hasText:'ticket'}).boundingBox(); await p.mouse.click(r2.x+30,r2.y+20); await p.waitForTimeout(400); log('kelime hucresine tik:',await durum(p)) }
  // onay kutusu isabet alani
  const c=p.locator('#storybook-root').getByRole('checkbox',{name:'Select Bora'}); const lb=await c.evaluate(e=>{const l=e.closest('label')||e.parentElement; const r=l.getBoundingClientRect(); return [l.tagName,l.className,r.x,r.y,r.width,r.height]}); log('kutu alani',JSON.stringify(lb))
  await p.mouse.click(lb[2]+lb[4]/2,lb[3]+lb[5]/2); await p.waitForTimeout(400); log('kutuya tik:',await durum(p))
  await p.context().close()
 }
}finally{await b.close()}
