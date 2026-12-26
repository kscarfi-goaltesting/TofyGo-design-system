import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
 for(const [w,h] of [[390,844],[820,1180],[1280,800]]){
  let p=await sayfa(b,w,h); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-ayarlar--default',{theme:'light'}); await p.screenshot({path:`${D}/o8-once-${w}.png`})
  const olc=()=>p.evaluate(()=>({sayfa:document.documentElement.scrollHeight, kart:[...document.querySelectorAll('.ds-card')].map(e=>{const r=e.getBoundingClientRect(); return [r.x,r.y,r.width,r.height].map(Math.round).join(',')}), satir:[...document.querySelectorAll('.ds-sound-settings__row')].map(e=>Math.round(e.getBoundingClientRect().height)), sag:[...document.querySelectorAll('.ds-sound-settings__rows, .ds-segmented-control__track, .ds-switch')].map(e=>Math.round(e.getBoundingClientRect().right))}))
  log(w,'once',JSON.stringify(await olc()))
  await p.evaluate(()=>{
    const rows=[...document.querySelectorAll('.ds-sound-settings__row')]
    for(const r of rows){
      const btn=r.querySelector('button.ds-button'); const cap=r.querySelector('.ds-sound-settings__switch')
      if(btn&&cap){
        r.style.cssText+='display:flex;flex-direction:row;align-items:center;gap:0;position:relative;padding:0;min-height:72px'
        const s=r.querySelector('.ds-sample-button'); s.style.cssText+='position:absolute;right:64px;top:12px;width:48px;margin:0;z-index:2'
        btn.style.cssText+='width:48px;min-width:48px;padding:0;border-radius:9999px'; btn.querySelector('.ds-button__label').remove(); btn.querySelector('.ds-button__content').style.gap='0'
        const halo=r.querySelector('.ds-sample-button__halo'); if(halo) halo.style.display='none'
        cap.style.cssText+='flex:1;margin:0;width:100%;max-width:none;grid-column:auto'; const t=cap.querySelector('.ds-choice__text'); t.style.paddingRight='64px'
      } else {
        r.style.cssText+='display:flex;flex-direction:row;align-items:center;gap:12px;min-height:40px;padding:0'
        const i=r.querySelector('.ds-sound-settings__icon'); if(i) i.style.cssText+='width:24px;flex:none;display:inline-flex'
        const n=r.querySelector('.ds-sound-settings__name'); const x=r.querySelector('.ds-sound-settings__text'); if(n){ x.textContent='This device has no vibration.'; n.remove() }
      }
    }
    // sira: titresim en alta
    const kap=rows[0].parentElement; const titr=rows.find(r=>/vibration/i.test(r.textContent)); if(titr) kap.append(titr)
  }); await p.waitForTimeout(300)
  await p.screenshot({path:`${D}/o8-sonra-${w}.png`}); log(w,'sonra',JSON.stringify(await olc()))
  await p.context().close()
 }
}finally{await b.close()}
