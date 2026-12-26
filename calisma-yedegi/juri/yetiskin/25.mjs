import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const ad=['Ada','Ali Kerem','Asya','Azra Nur','Bora','Can','Ceren','Defne','Deniz','Doruk','Ece','Efe','Ela','Elif Su','Emir','Eylül','Hira','İpek','Kaan','Kerem','Leyla','Mert Ali','Mira','Muhammed Eymen','Nehir','Poyraz','Rüzgar','Zeynep Nur']
const cocuk=ad.map((n,i)=>({id:'k'+i,name:n,lastTask:'The blue boat',words:'None'}))
const secili=p=>p.evaluate(()=>({m:(document.body.innerText.match(/\d+ rows? selected/)||[''])[0], s:[...document.querySelectorAll('tbody tr')].filter(r=>r.matches('[data-selected=true],[aria-selected=true]')||r.querySelector('input')?.checked).map(r=>r.innerText.trim().split(/\n/).slice(0,3).join('/').replace(/\t/g,'')) , h:document.querySelector('tbody tr').outerHTML.slice(0,500)}))
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'})
  await args(p,'ekranlar-ogretmen-paneli--default',{children:cocuk})
  for(const bek of [0,100,600]){
    await p.evaluate(()=>scrollTo(0,9999)); await p.waitForTimeout(300)
    for(const n of ['Nehir','Poyraz','Rüzgar','Zeynep Nur']){ const r=await p.getByText(n,{exact:true}).last().boundingBox(); await p.mouse.click(r.x+r.width/2,r.y+r.height/2); await p.waitForTimeout(bek) }
    await p.waitForTimeout(400)
    log(bek, JSON.stringify(await secili(p)))
    // hepsini birak
    await p.evaluate(()=>{const i=document.querySelector('thead input'); if(i.checked) i.click(); else {i.click(); }}); await p.waitForTimeout(300)
  }
  // eleman ustundeki hucre
  await p.evaluate(()=>scrollTo(0,9999)); await p.waitForTimeout(300)
  const r=await p.getByText('Zeynep Nur',{exact:true}).last().boundingBox(); log(JSON.stringify(r), await p.evaluate(([x,y])=>document.elementFromPoint(x,y).outerHTML.slice(0,200),[r.x+r.width/2,r.y+r.height/2]))
}finally{await b.close()}
