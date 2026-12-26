import {ac,git,sayfa,D,tik,metin} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-sinif-formu--default',{theme:'light'})
  await tik(p,p.getByRole('button',{name:'Save the class'})); await p.waitForTimeout(600)
  await p.getByRole('textbox',{name:'Class name'}).fill('Class 4B'); await p.waitForTimeout(400)
  const lev=p.locator('#storybook-root button.ds-select__button').first()
  const y0=await lev.evaluate(e=>[e.getBoundingClientRect().y,scrollY])
  await lev.click(); await p.waitForTimeout(400)
  await tik(p,p.getByRole('option',{name:'Short stories'})); await p.waitForTimeout(600)
  const y1=await lev.evaluate(e=>[e.getBoundingClientRect().y,scrollY]); log('duzey dugmesi once/sonra',JSON.stringify(y0),JSON.stringify(y1))
  await p.screenshot({path:`${D}/i-form-secim2.png`})
  // konular
  const top=p.locator('#storybook-root button.ds-select__button').nth(1)
  await top.click(); await p.waitForTimeout(500)
  await p.screenshot({path:`${D}/i-form-konular.png`})
  log('konular',await metin(p,'body',1500))
  const op=p.getByRole('option'); log('secenek',await op.count()); await tik(p,op.nth(0)); await tik(p,op.nth(2)); await p.waitForTimeout(400)
  await p.screenshot({path:`${D}/i-form-konular2.png`})
  await p.keyboard.press('Escape'); await p.waitForTimeout(400)
  // takvim
  await tik(p,p.getByRole('button',{name:/Open the calendar/})); await p.waitForTimeout(700)
  await p.screenshot({path:`${D}/i-form-takvim.png`})
  log('takvim',(await metin(p,'body',3000)).slice(-1300))
}finally{await b.close()}
