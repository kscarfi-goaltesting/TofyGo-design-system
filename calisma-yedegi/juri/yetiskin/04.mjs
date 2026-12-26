import {ac,git,sayfa,D,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  const p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-ebeveyn-raporu--default',{theme:'light'})
  // hafta degisimi: kare kare
  const r=await p.getByText('Last week').boundingBox()
  await p.mouse.move(r.x+r.width/2,r.y+r.height/2); await p.mouse.down(); await p.mouse.up()
  const t0=Date.now(); const ts=[]
  for(let i=0;i<8;i++){ ts.push(Date.now()-t0); await p.screenshot({path:`${D}/k-hafta-${i}.png`,clip:{x:0,y:90,width:1280,height:500}}) }
  log('hafta kare ms',ts.join(','))
  await tik(p,'This week'); await p.waitForTimeout(800)
  // animasyon var mi: getAnimations
  const anim=await p.evaluate(async()=>{ const l=[...document.querySelectorAll('label')].find(x=>/Last week/.test(x.textContent)); l.click(); const o=[]; for(let i=0;i<20;i++){ await new Promise(r=>requestAnimationFrame(r)); for(const a of document.getAnimations()){ const k=(a.effect?.target?.className||a.effect?.target?.tagName)+'|'+(a.animationName||a.transitionProperty)+'|'+a.effect?.getTiming().duration; if(!o.includes(k)) o.push(k)} } return o })
  log('animasyonlar',JSON.stringify(anim,null,0))
  await tik(p,'This week'); await p.waitForTimeout(800)
  // satir ac: cekmece animasyonu
  const an2=await p.evaluate(async()=>{ const l=[...document.querySelectorAll('button')].find(x=>/school trip/.test(x.textContent)); l.click(); const o=[]; for(let i=0;i<20;i++){ await new Promise(r=>requestAnimationFrame(r)); for(const a of document.getAnimations()){ const k=(a.effect?.target?.className||a.effect?.target?.tagName)+'|'+(a.animationName||a.transitionProperty)+'|'+a.effect?.getTiming().duration+'|'+a.effect?.getTiming().easing.slice(0,60); if(!o.includes(k)) o.push(k)} } return o })
  log('cekmece',JSON.stringify(an2))
  await p.waitForTimeout(500)
  log(await p.locator('[role=dialog]').ariaSnapshot())
  log('odak', await p.evaluate(()=>document.activeElement.outerHTML.slice(0,200)))
  const cips=await p.evaluate(()=>[...document.querySelectorAll('[role=dialog] *')].filter(e=>/^(bus|ticket|museum|map)$/.test(e.textContent)).map(e=>e.tagName+'.'+e.className+' '+getComputedStyle(e).cursor+' '+JSON.stringify(e.getBoundingClientRect().toJSON())))
  log(cips.join('\n'))
  await p.keyboard.press('Escape'); await p.waitForTimeout(500)
  log('odak kapaninca', await p.evaluate(()=>document.activeElement.textContent.slice(0,80)))
}finally{await b.close()}
