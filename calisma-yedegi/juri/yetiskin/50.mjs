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
  await p.screenshot({path:`${D}/o1-once.png`})
  log('once satir', await p.evaluate(()=>[...document.querySelectorAll('#storybook-root tbody tr')].filter(r=>{const b=r.getBoundingClientRect(); return b.top>=0&&b.bottom<=innerHeight}).length))
  // sonra: thead yapisir, buton basliga gelir
  await p.evaluate(()=>{
    const th=document.querySelector('#storybook-root thead'); const c=[...th.querySelectorAll('th,td')]
    for(const e of c){ e.style.position='sticky'; e.style.top='0'; e.style.background='#fff'; e.style.zIndex=2; e.style.height='64px'; e.style.borderBottom='2px solid #d7cbf7' }
    const t=document.querySelector('#storybook-root .ds-table__sheet'); let x=t.parentElement; while(x&&x.id!=='storybook-root'){ if(getComputedStyle(x).overflow!=='visible') { x.style.overflow='visible' } x=x.parentElement } t.style.overflow='visible'
    const btn=document.querySelector('.ds-page-header__action button').cloneNode(true); btn.textContent='Give a task to 3 children'; btn.style.position='absolute'; btn.style.right='8px'; btn.style.top='8px'; const son=c[c.length-1]; son.append(btn)
    const r=c.map(e=>e.innerText.trim()+' '+Math.round(e.getBoundingClientRect().x)+'-'+Math.round(e.getBoundingClientRect().right)); window.__r=r
  }); await p.waitForTimeout(300)
  log(await p.evaluate(()=>window.__r.join(' | ')+' btn '+Math.round(document.querySelector('thead button.ds-button:last-of-type, thead th:last-child button')?.getBoundingClientRect().x||0)))
  await p.screenshot({path:`${D}/o1-sonra.png`})
  log('sonra satir', await p.evaluate(()=>[...document.querySelectorAll('#storybook-root tbody tr')].filter(r=>{const b=r.getBoundingClientRect(); return b.top>=64&&b.bottom<=innerHeight}).length))
}finally{await b.close()}
