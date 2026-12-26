import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const ID='ekranlar-ebeveyn-raporu--default'
const agac=p=>p.evaluate(()=>{ const w=(e,d)=>{ if(d>8) return ''; const r=e.getBoundingClientRect(); return '  '.repeat(d)+e.tagName.toLowerCase()+'.'+[...e.classList].join('.')+' '+[r.x,r.y,r.width,r.height].map(Math.round).join(',')+(e.children.length?'':' "'+e.textContent.slice(0,40)+'"')+'\n'+[...e.children].filter(c=>c.tagName!=='svg'&&c.tagName!=='TBODY').map(c=>w(c,d+1)).join('') }; return w(document.querySelector('.ds-safe-area-screen__content'),0) })
try{
  let p=await sayfa(b,820,1180); p.setDefaultTimeout(5000)
  await git(p,ID,{theme:'light'}); await p.waitForTimeout(800)
  await p.screenshot({path:`${D}/o4-once-820.png`}); log(await agac(p))
}finally{await b.close()}
