import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const ad=['Ada','Ali Kerem','Asya','Azra Nur','Bora','Can','Ceren','Defne','Deniz','Doruk','Ece','Efe','Ela','Elif Su','Emir','Eylül','Hira','İpek','Kaan','Kerem','Leyla','Mert Ali','Mira','Muhammed Eymen','Nehir','Poyraz','Rüzgar','Zeynep Nur']
const kel=['island, seal','ticket','None','museum, map','please, bread','None','bridge']
const gor=['The blue boat','The school trip','The blue boat','The school trip','At the market','The blue boat','The school trip']
const cocuk=ad.map((n,i)=>({id:'k'+i,name:n,lastTask:gor[i%7],words:kel[i%7]}))
const ID='ekranlar-ogretmen-paneli--default'
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,ID,{theme:'light'}); await args(p,ID,{children:cocuk})
  for(const n of ['Select Ada','Select Bora','Select Defne']) await tik(p,p.getByRole('checkbox',{name:n,exact:true}))
  await p.evaluate(()=>scrollTo(0,520)); await p.waitForTimeout(400)
  await p.evaluate(()=>{
    const th=document.querySelector('#storybook-root thead'); const c=[...th.querySelectorAll('th,td')]
    const t=document.querySelector('#storybook-root .ds-table__sheet'); let x=t; while(x&&x.id!=='storybook-root'){ if(getComputedStyle(x).overflow!=='visible') x.style.overflow='visible'; x=x.parentElement }
    for(const e of c){ e.style.position='sticky'; e.style.top='64px'; e.style.background='#fff'; e.style.zIndex=2; e.style.height='48px'; e.style.borderBottom='2px solid #d7cbf7' }
    const s=document.createElement('div'); s.style.cssText='position:fixed;left:280px;right:0;top:0;height:64px;background:#f7f5ff;z-index:5;display:flex;align-items:center;gap:16px;padding:0 24px;box-sizing:border-box;color:#3a2462;font:700 18px/24px "Atkinson Hyperlegible Next"'
    s.innerHTML='<span style="font:700 24px/32px \'Baloo 2\'">Class 4B</span><span style="font-weight:400;color:#5f5180">3 children picked</span><span style="flex:1"></span>'
    const btn=document.querySelector('.ds-page-header__action button').cloneNode(true); s.append(btn); document.querySelector('.ds-root').append(s)
  }); await p.waitForTimeout(300)
  await p.screenshot({path:`${D}/o1-sonra.png`})
  log('sonra satir', await p.evaluate(()=>[...document.querySelectorAll('#storybook-root tbody tr')].filter(r=>{const b=r.getBoundingClientRect(); return b.top>=112&&b.bottom<=innerHeight}).length))
  await p.context().close()
  // telefon satiri
  p=await sayfa(b,390,844); p.setDefaultTimeout(5000)
  await git(p,ID,{theme:'light'}); await args(p,ID,{children:cocuk}); await p.waitForTimeout(300)
  await p.screenshot({path:`${D}/o6-once.png`})
  log(await p.evaluate(()=>{ const e=[...document.querySelectorAll('#storybook-root .ds-table *')].slice(0,40).map(e=>e.tagName.toLowerCase()+'.'+e.className+' '+[e.getBoundingClientRect().x,e.getBoundingClientRect().y,e.getBoundingClientRect().width,e.getBoundingClientRect().height].map(Math.round).join(',')); return e.join('\n') }))
}finally{await b.close()}
