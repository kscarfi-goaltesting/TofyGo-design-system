import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'})
  log(await p.evaluate(()=>{ const s=getComputedStyle(document.querySelector('#storybook-root *')); const o={}; for(const sh of document.styleSheets){ try{ for(const r of sh.cssRules){ const t=r.cssText; const m=t.match(/--[a-z0-9-]+(?=\s*:)/g); if(m) for(const k of m) o[k]=1 } }catch{} } return Object.keys(o).filter(k=>/text|surface|border|action|font|radius|space/.test(k)).map(k=>k+':'+s.getPropertyValue(k).trim()).filter(x=>x.split(':')[1]).slice(0,220).join('\n') }))
  log('---- DOM'); log(await p.evaluate(()=>{ const w=(e,d)=>{ if(d>7) return ''; const r=e.getBoundingClientRect(); return '  '.repeat(d)+e.tagName.toLowerCase()+'.'+[...e.classList].join('.')+' '+[r.x,r.y,r.width,r.height].map(Math.round).join(',')+'\n'+[...e.children].filter(c=>!['TR','TD','svg'].includes(c.tagName)).map(c=>w(c,d+1)).join('') }; return w(document.querySelector('#storybook-root'),0).slice(0,5000) }))
}finally{await b.close()}
