import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const agac=(p,s,n=8)=>p.evaluate(([s,n])=>{ const w=(e,d)=>{ if(d>n) return ''; const r=e.getBoundingClientRect(); return '  '.repeat(d)+e.tagName.toLowerCase()+'.'+[...e.classList].join('.')+' '+[r.x,r.y,r.width,r.height].map(Math.round).join(',')+(e.children.length?'':' "'+e.textContent.slice(0,40)+'"')+'\n'+[...e.children].filter(c=>c.tagName!=='svg').map(c=>w(c,d+1)).join('') }; return w(document.querySelector(s),0) },[s,n])
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'})
  for(const n of ['Select Bora','Select Deniz']) await tik(p,p.getByRole('checkbox',{name:n,exact:true}))
  await p.mouse.move(5,790)
  await p.getByRole('button',{name:/Give a task/}).first().click(); await p.waitForTimeout(700)
  await p.screenshot({path:`${D}/o5-once.png`}); log(await agac(p,'[role=dialog]',7))
  // ver
  await tik(p,p.getByRole('button',{name:'Give the task'})); await p.waitForTimeout(700); await p.screenshot({path:`${D}/o5-once-sonrasi.png`}); log(await metin(p,'body',900))
  await git(p,'ekranlar-ayarlar--default',{theme:'light'}); log(await agac(p,'.ds-safe-area-screen__content',12))
}finally{await b.close()}
