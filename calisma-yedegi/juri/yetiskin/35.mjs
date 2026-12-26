import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const odak=p=>p.evaluate(()=>{const e=document.activeElement; return e.tagName+' "'+(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,50)+'"'})
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'filter-bar--on-reports',{theme:'light',audience:'adult'})
  await p.screenshot({path:`${D}/fb-0.png`}); log('0',await metin(p,'#storybook-root',700))
  const btns=await p.evaluate(()=>[...document.querySelectorAll('#storybook-root button')].map(b=>(b.getAttribute('aria-label')||b.textContent||'').trim().slice(0,40)+' '+(b.getAttribute('aria-haspopup')||'')+' '+Math.round(b.getBoundingClientRect().width)+'x'+Math.round(b.getBoundingClientRect().height))); log(btns.join(' || '))
}finally{await b.close()}
