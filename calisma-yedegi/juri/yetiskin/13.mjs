import {ac,git,sayfa,D,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-sinif-formu--default',{theme:'light'})
  await p.getByRole('textbox',{name:'Class name'}).fill('Class 4B')
  await p.locator('#storybook-root button.ds-select__button').first().click(); await p.waitForTimeout(300)
  await tik(p,p.getByRole('option',{name:'Short stories'})); await p.waitForTimeout(400)
  await tik(p,p.getByRole('button',{name:/Open the calendar/})); await p.waitForTimeout(600)
  // tarih sec
  const gun=p.locator('[role=dialog] td, [role=gridcell]')
  log('gun hucre', await gun.count())
  const d28=p.locator('[role=dialog]').getByText('28',{exact:true}).first(); await tik(p,d28); await p.waitForTimeout(400)
  await p.screenshot({path:`${D}/i-takvim-1.png`})
  const d15=p.locator('[role=dialog]').getByText('15',{exact:true}).last(); const bx=await d15.boundingBox(); await p.mouse.move(bx.x+10,bx.y+10); await p.waitForTimeout(300); await p.screenshot({path:`${D}/i-takvim-2.png`}); await tik(p,d15); await p.waitForTimeout(600)
  await p.screenshot({path:`${D}/i-takvim-3.png`})
  log('sonra',(await metin(p,'body',3000)).slice(-500))
  await p.keyboard.press('Escape'); await p.waitForTimeout(400)
  await tik(p,p.getByRole('button',{name:'Save the class'}));
  for(let i=0;i<6;i++){ await p.screenshot({path:`${D}/k-kaydet-${i}.png`}); }
  await p.waitForTimeout(2500); await p.screenshot({path:`${D}/i-form-kayitli.png`})
  log('kayit',await metin(p,'body',2000))
}finally{await b.close()}
