import {ac,git,sayfa,D,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const odak=p=>p.evaluate(()=>{const e=document.activeElement; return e.tagName+'.'+(e.className||'').toString().slice(0,60)+' "'+(e.getAttribute('aria-label')||e.textContent||'').slice(0,60)+'"'})
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-ayarlar--default',{theme:'light'})
  log(await p.locator('#storybook-root').ariaSnapshot())
  const sw=p.getByRole('switch'); log('anahtar',await sw.count())
  const r=await sw.nth(0).evaluate(e=>{const x=e.closest('label')||e; const b=x.getBoundingClientRect(); return [b.x,b.y,b.width,b.height]}); log(JSON.stringify(r))
  // ilk anahtari ac: kareler
  await p.mouse.move(r[0]+r[2]-20,r[1]+14); await p.mouse.down(); await p.mouse.up()
  for(let i=0;i<5;i++) await p.screenshot({path:`${D}/k-anahtar-${i}.png`,clip:{x:24,y:96,width:604,height:600}})
  await tik(p,'Remind me once a day'); await p.waitForTimeout(700)
  await p.screenshot({path:`${D}/i-ayar-acik.png`})
  log('acik',await metin(p,'body',900))
  // Try dugmesi
  await tik(p,p.getByRole('button',{name:/Try/}).nth(1)); await p.waitForTimeout(500)
  await p.screenshot({path:`${D}/i-ayar-try.png`}); log('try',await metin(p,'body',900))
  // tema degistir
  await tik(p,'Dark',{exact:true}); await p.waitForTimeout(600); await p.screenshot({path:`${D}/i-ayar-dark.png`})
  log('tema', await p.evaluate(()=>document.documentElement.dataset.theme+' '+getComputedStyle(document.body).backgroundColor))
}finally{await b.close()}
