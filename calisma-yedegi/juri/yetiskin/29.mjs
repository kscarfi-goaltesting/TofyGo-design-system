import {ac,sayfa,D,TABAN,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const acik=p=>p.evaluate(()=>[document.querySelector('dialog.ara').open, document.querySelector('dialog.ara input').value, document.activeElement.tagName+'.'+document.activeElement.className])
try{
  const p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await p.goto(`${TABAN}/ekranlar/ogretmen-paneli/`,{waitUntil:'load'}); await p.waitForTimeout(1200)
  await p.keyboard.press('/'); await p.waitForTimeout(500); log('/',await acik(p))
  await p.keyboard.press('Escape'); await p.waitForTimeout(400); log('bos esc',await acik(p))
  await p.keyboard.press('Control+K'); await p.waitForTimeout(400); log('ctrl k',await acik(p))
  if(!(await acik(p))[0]){ await p.keyboard.press('/'); await p.waitForTimeout(400)}
  await p.keyboard.type('tablo',{delay:20}); await p.waitForTimeout(400)
  await p.keyboard.press('Escape'); await p.waitForTimeout(400); log('dolu esc 1',await acik(p))
  await p.keyboard.press('Escape'); await p.waitForTimeout(400); log('dolu esc 2',await acik(p))
  // perdeye tiklama
  await p.keyboard.press('/'); await p.waitForTimeout(400); await p.mouse.click(100,700); await p.waitForTimeout(400); log('perde',await acik(p))
  if(!(await acik(p))[0]) await p.keyboard.press('/'); await p.waitForTimeout(400)
  await p.keyboard.type('sinif',{delay:20}); await p.waitForTimeout(500); log('sinif:',(await p.locator('dialog.ara').innerText()).split('\n').filter((x,i)=>i%2==0).join(' | '))
  await p.keyboard.press('Control+A'); await p.keyboard.type('ebeveyn',{delay:20}); await p.waitForTimeout(500); log('ebeveyn:',(await p.locator('dialog.ara').innerText()).split('\n').filter((x,i)=>i%2==0).join(' | '))
  await p.keyboard.press('Control+A'); await p.keyboard.type('hata özeti',{delay:20}); await p.waitForTimeout(500); log('hata özeti:',(await p.locator('dialog.ara').innerText()).split('\n').filter((x,i)=>i%2==0).join(' | '))
  await p.keyboard.press('Control+A'); await p.keyboard.type('grafik',{delay:20}); await p.waitForTimeout(500); log('grafik:',(await p.locator('dialog.ara').innerText()).split('\n').filter((x,i)=>i%2==0).join(' | '))
  await p.keyboard.press('Control+A'); await p.keyboard.type('süzgeç',{delay:20}); await p.waitForTimeout(500); log('süzgeç:',(await p.locator('dialog.ara').innerText()).split('\n').filter((x,i)=>i%2==0).join(' | '))
  await p.keyboard.press('Control+A'); await p.keyboard.type('suzgec',{delay:20}); await p.waitForTimeout(500); log('suzgec:',(await p.locator('dialog.ara').innerText()).split('\n').filter((x,i)=>i%2==0).join(' | '))
  await p.keyboard.press('Enter'); await p.waitForTimeout(1200); log('enter',p.url())
}finally{await b.close()}
