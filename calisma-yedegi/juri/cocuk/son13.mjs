import {ac,sayfa,OUT} from './film.mjs';
const b=await ac();
try{
  for(const [w,h] of [[390,844],[1280,800]]){
    const p=await sayfa(b,'ekranlar-pasaport--default',{w,h,tema:'dark',wait:3500}); if(w===1280) await p.screenshot({path:OUT+'_n1280.png'});
    const n=await p.evaluate(()=>{ let k=0; for(const s of document.querySelectorAll('.ds-passport-page .ds-stamp[data-state=stamped]')){ const body=s.querySelector('.ds-stamp__body'); const pr=s.querySelector('.ds-stamp__print')||body; const r=pr.getBoundingClientRect(); const d=document.createElement('span'); d.innerHTML='<svg viewBox="0 0 400 400" width="100%" height="100%"><path fill="#fff4e0" d="M200 6C332 6 394 68 394 200C394 332 332 394 200 394C68 394 6 332 6 200C6 68 68 6 200 6Z"/></svg>'; d.style.cssText='position:absolute;inset:-7%;z-index:-1;display:block'; body.style.isolation='isolate'; if(getComputedStyle(body).position==='static') body.style.position='relative'; body.prepend(d); k++; } return k+' '+[...document.querySelectorAll('.ds-passport-page .ds-stamp')].map(s=>s.dataset.state+' '+Math.round(s.getBoundingClientRect().width)).join(','); }); console.log(w,n);
    await p.waitForTimeout(400); await p.screenshot({path:OUT+`sonra-gece-kesik-${w}.png`}); await p.context().close(); }
} catch(e){console.log('HATA',String(e).slice(0,300));} finally { await b.close(); }
