import {ac,git,sayfa,D,tik,metin,kayit,kareYaz} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  let p=await sayfa(b,390,844); p.setDefaultTimeout(5000)
  // aralik alani hangi genislikte kesiliyor
  await git(p,'ekranlar-sinif-formu--default',{theme:'light'})
  const o=[]
  for(let w=320;w<=430;w+=6){ await p.setViewportSize({width:w,height:844}); await p.waitForTimeout(120); o.push(await p.evaluate(w=>{ const i=[...document.querySelectorAll('input[aria-label="First day"],input[aria-label="Last day"]')]; const f=i[0].closest('.ds-field__control,[class*=field]'); const k=i.map(e=>{ const c=document.createElement('canvas').getContext('2d'); const s=getComputedStyle(e); c.font=`${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; const need=Math.ceil(c.measureText(e.placeholder).width); return need+'/'+Math.round(e.getBoundingClientRect().width-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight))+'@'+Math.round(e.getBoundingClientRect().top) }); return w+': '+k.join(' ') },w)) }
  log(o.join('\n'))
  // hafta degistirme hareketi telefon
  await p.setViewportSize({width:390,height:844}); await git(p,'ekranlar-ebeveyn-raporu--default',{theme:'light'}); await p.waitForTimeout(1200)
  const r=await kayit(p); await tik(p,'Last week'); await p.waitForTimeout(1200); const k=await r.dur(); log('kare',k.length,JSON.stringify(kareYaz(k,'f-hafta')))
}finally{await b.close()}
