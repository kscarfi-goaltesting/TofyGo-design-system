import {ac,git,sayfa,D,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  const p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'})

  const cb=p.getByRole('checkbox')
  log('kutu sayisi',await cb.count())
  await tik(p,cb.nth(1)); await tik(p,cb.nth(3)); await p.mouse.move(700,700); await p.waitForTimeout(400)
  await p.screenshot({path:`${D}/i-panel-secili.png`})
  log('secili metin',await metin(p))
  // siralama
  await tik(p,p.getByRole('button',{name:'Sort by Child'})); await p.waitForTimeout(500)
  await p.screenshot({path:`${D}/i-panel-sirali.png`})
  // gorev ver
  await tik(p,p.getByRole('button',{name:/Give a task/})); await p.waitForTimeout(900)
  await p.screenshot({path:`${D}/i-panel-gorev.png`})
  log('gorev',await metin(p,'body'))
}finally{await b.close()}
