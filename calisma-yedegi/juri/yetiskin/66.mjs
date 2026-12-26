import {ac,git,sayfa,D,tik,metin,args,url} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  // K10
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'}); await args(p,'ekranlar-ogretmen-paneli--default',{children:[]}); await p.waitForTimeout(300)
  await p.getByRole('button',{name:/Give a task to 0/}).first().click(); await p.waitForTimeout(600); log('0 cocuk pencere:', await p.evaluate(()=>document.querySelector('[role=dialog]')?.innerText.replace(/\n+/g,' | ')))
  await tik(p,p.getByRole('button',{name:'Give the task'})); await p.waitForTimeout(600); await p.screenshot({path:`${D}/k10.png`}); log('haber:', await p.evaluate(()=>[...document.querySelectorAll('[class*=toast]')].map(e=>e.innerText).filter(Boolean)[0]))
  // K15 ayni tabloda yukleniyor -> yuklendi
  await git(p,'table--default',{theme:'light',audience:'adult'})
  const th=()=>p.evaluate(()=>[...document.querySelectorAll('#storybook-root thead th, #storybook-root thead td')].map(e=>e.innerText.trim().slice(0,12)+'@'+Math.round(e.getBoundingClientRect().x)).join(' '))
  const rows=await p.evaluate(()=>{ const s=window.__STORYBOOK_PREVIEW__?.storyRenders?.[0]?.story || window.__STORYBOOK_PREVIEW__?.currentRender?.story; return s.initialArgs.rows })
  await args(p,'table--default',{rows:[],loading:true}); log('yukleniyor', await th()); await p.screenshot({path:`${D}/k15-a.png`,clip:{x:0,y:0,width:1280,height:380}})
  await args(p,'table--default',{rows,loading:false}); log('yuklendi  ', await th()); await p.screenshot({path:`${D}/k15-b.png`,clip:{x:0,y:0,width:1280,height:380}})
  await p.context().close()
  // K17 yavas gorsel
  p=await sayfa(b,1280,800); p.setDefaultTimeout(8000)
  await p.route('**/*.webp',async r=>{ await new Promise(s=>setTimeout(s,2500)); await r.continue() })
  await p.goto(url('ekranlar-ebeveyn-raporu--default',{theme:'light'}),{waitUntil:'domcontentloaded'}); await p.waitForFunction(()=>document.querySelector('#storybook-root .ds-surface img, #storybook-root .ds-image'),null,{timeout:15000}); await p.waitForTimeout(900)
  await p.screenshot({path:`${D}/k17.png`}); log('gorsel zemini', await p.evaluate(()=>[...document.querySelectorAll('.ds-surface .ds-image')].map(e=>getComputedStyle(e).backgroundColor+' '+e.className+' '+[...e.children].map(c=>c.className+':'+getComputedStyle(c).backgroundColor).join(','))))
}finally{await b.close()}
