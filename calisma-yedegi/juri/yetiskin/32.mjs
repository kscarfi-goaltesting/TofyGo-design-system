import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const odak=p=>p.evaluate(()=>{const e=document.activeElement; return e.tagName+' "'+(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,50)+'"'})
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-ebeveyn-raporu--default',{theme:'light'})
  for(let i=0;i<7;i++){ await p.keyboard.press('Tab'); log(i,await odak(p)) }
  await p.getByRole('button',{name:/The blue boat/}).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(700); log('acik',await odak(p)); await p.keyboard.press('Tab'); log('tab',await odak(p)); await p.keyboard.press('Escape'); await p.waitForTimeout(600); log('kapandi',await odak(p))
  await p.screenshot({path:`${D}/i-rapor-odak.png`})
  // gri ton + yuksek kontrast
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light',sight:'gray'}); await tik(p,p.getByRole('button',{name:'Report'})); await p.waitForTimeout(500); await p.screenshot({path:`${D}/i-report-gri.png`})
  await git(p,'ekranlar-ebeveyn-raporu--default',{theme:'light',contrast:'high'}); await p.screenshot({path:`${D}/i-rapor-kontrast.png`})
  await p.context().close()
  p=await sayfa(b,320,640); p.setDefaultTimeout(5000)
  for(const id of ['ekranlar-ebeveyn-raporu--default','ekranlar-ogretmen-paneli--default','ekranlar-sinif-formu--default','ekranlar-ayarlar--default']){ await git(p,id,{theme:'light'}); await p.screenshot({path:`${D}/w320-${id.split('--')[0].replace('ekranlar-','')}.png`,fullPage:true}); log(id,await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight])) }
}finally{await b.close()}
