import {ac,git,sayfa,D,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
 for(const [w,h] of [[1280,800],[390,844]]){
  let p=await sayfa(b,w,h); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-sinif-formu--default',{theme:'light'})
  await tik(p,p.getByRole('button',{name:'Save the class'})); await p.waitForTimeout(800)
  await p.screenshot({path:`${D}/i-form-hata-${w}.png`})
  const inp=p.getByRole('textbox',{name:'Class name'})
  await inp.click(); await p.waitForTimeout(300)
  const y0=await inp.evaluate(e=>[e.getBoundingClientRect().y,scrollY])
  // her karede konum
  const izle=p.evaluate(()=>new Promise(r=>{ const e=[...document.querySelectorAll('input')][0]; const o=[]; const t0=performance.now(); const f=()=>{o.push([Math.round(performance.now()-t0),Math.round(e.getBoundingClientRect().y),Math.round(scrollY)]); if(performance.now()-t0<900) requestAnimationFrame(f); else r(o)}; f() }))
  await p.waitForTimeout(60); await p.keyboard.type('C'); 
  const o=await izle; const d=[]; let son=null; for(const x of o){ const k=x[1]+'/'+x[2]; if(k!==son){d.push(x.join(':')); son=k} }
  log(w,'once',JSON.stringify(y0),'degisim',d.join('  '))
  await p.screenshot({path:`${D}/i-form-yaz-${w}.png`})
  const y1=await inp.evaluate(e=>[e.getBoundingClientRect().y,scrollY]); log('sonra',JSON.stringify(y1))
  // silince hata geri geliyor mu
  await p.keyboard.press('Backspace'); await p.waitForTimeout(700); log('silince',(await metin(p,'body',200)))
  await p.context().close()
 }
}finally{await b.close()}
