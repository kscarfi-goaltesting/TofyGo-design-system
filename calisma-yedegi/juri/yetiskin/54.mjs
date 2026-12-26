import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const ID='ekranlar-ogretmen-paneli--default'
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,ID,{theme:'light'}); await tik(p,p.getByRole('button',{name:'Report',exact:true})); await p.waitForTimeout(600)
  await p.mouse.move(5,790); await p.screenshot({path:`${D}/o2-once.png`})
  log(await p.evaluate(()=>{ const w=(e,d)=>{ if(d>9) return ''; const r=e.getBoundingClientRect(); return '  '.repeat(d)+e.tagName.toLowerCase()+'.'+[...e.classList].join('.')+' '+[r.x,r.y,r.width,r.height].map(Math.round).join(',')+(e.children.length?'':' "'+e.textContent.slice(0,40)+'"')+'\n'+[...e.children].filter(c=>c.tagName!=='svg').map(c=>w(c,d+1)).join('') }; return w(document.querySelector('.ds-safe-area-screen__content'),0) }))
}finally{await b.close()}
