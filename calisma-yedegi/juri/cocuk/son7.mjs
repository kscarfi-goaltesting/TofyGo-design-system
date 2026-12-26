import {ac,sayfa,OUT} from './film.mjs';
const b=await ac();
const kagit=(p,o)=>p.evaluate(o=>{ const s=document.querySelector(o.sel); s.classList.add('ds-scope'); s.setAttribute('data-theme','light'); s.setAttribute('data-contrast','normal'); s.setAttribute('data-audience','child'); s.id='kagit'; const st=document.createElement('style'); st.textContent=o.css; document.head.appendChild(st); return getComputedStyle(s).getPropertyValue('--ds-color-text')||'' },o);
try{
  let p=await sayfa(b,'ekranlar-pasaport--default',{tema:'dark',wait:3500}); await p.screenshot({path:OUT+'_n1.png'});
  console.log(await kagit(p,{sel:'.ds-passport-page',css:`#kagit{background:#fff4e0!important;border-radius:24px;margin-inline:-12px;width:calc(100% + 24px)!important;max-width:none!important;padding:16px 16px 20px;box-sizing:border-box;color:#3a2462}`}));
  await p.waitForTimeout(700); await p.screenshot({path:OUT+'sonra-gece-pasaport-390.png'});
  console.log(await p.evaluate(()=>{const r=document.querySelector('#kagit').getBoundingClientRect(); return [r.x,r.y,r.width,r.height].map(Math.round).join(',')+' sw '+document.documentElement.scrollWidth})); await p.context().close();
  p=await sayfa(b,'ekranlar-gun-sonu--default',{tema:'dark',wait:2000}); await p.screenshot({path:OUT+'_n2.png'}); await p.context().close();
} catch(e){console.log('HATA',String(e).slice(0,300));} finally { await b.close(); }
