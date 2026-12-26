import {ac,git,sayfa,D,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  const p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'})
  // gorev: gonder
  await tik(p,p.getByRole('button',{name:/Give a task/})); await p.waitForTimeout(700)
  await tik(p,p.getByRole('button',{name:'Give the task'})); await p.waitForTimeout(700)
  await p.screenshot({path:`${D}/i-panel-gorev-sonra.png`})
  log('gorev sonra',await metin(p,'body'))
  await p.waitForTimeout(1500)
  // report ve to print sekmeleri
  await tik(p,p.getByRole('button',{name:'Report'})); await p.waitForTimeout(700)
  await p.screenshot({path:`${D}/i-panel-report.png`})
  log('report',await metin(p,'body'))
  await tik(p,p.getByRole('button',{name:'To print'})); await p.waitForTimeout(700)
  await p.screenshot({path:`${D}/i-panel-print.png`})
  log('print',await metin(p,'body'))
  // satira tikla
  await tik(p,p.getByRole('button',{name:'Class'})); await p.waitForTimeout(500)
  await tik(p,'Deniz'); await p.waitForTimeout(700)
  log('satir tik',await metin(p,'body'))
}finally{await b.close()}
