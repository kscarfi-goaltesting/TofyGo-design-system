import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
try{
  const p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'alert-dialog--with-list',{theme:'light',audience:'adult'})
  const liste=await p.evaluate(()=>{const e=[...document.querySelectorAll('ul,[class*=list]')].find(x=>/12 reports/.test(x.textContent)); return [e.outerHTML, e.className, Math.round(e.getBoundingClientRect().width), Math.round(e.getBoundingClientRect().height)]}); log(liste[1],liste[2],liste[3])
  const ikon=await p.evaluate(()=>[...document.querySelectorAll('li')].map(l=>Math.round(l.getBoundingClientRect().height)+' '+l.innerText)); log(ikon)
  await git(p,'ekranlar-ayarlar--default',{theme:'light'}); await p.waitForTimeout(300)
  const kur=async()=>p.evaluate(h=>{
    const yap=()=>{ const d=document.createElement('div'); d.innerHTML=h; const u=d.firstElementChild; const li=[...u.querySelectorAll('li')]; const uc=li[0].cloneNode(true); u.append(uc); const l=[...u.querySelectorAll('li')]; ['3 stamps','48 words','6 reports'].forEach((t,i)=>{ const w=document.createTreeWalker(l[i],NodeFilter.SHOW_TEXT); let n; while(n=w.nextNode()){ if(n.textContent.trim()){ n.textContent=t; break } } }); return u }
    window.__yap=yap
    const kart=[...document.querySelectorAll('.ds-card')].find(c=>/Deniz’s map/.test(c.textContent)); const pr=kart.querySelector('p.ds-text'); pr.textContent='The map keeps this.'; pr.after(yap())
  },liste[0])
  await kur(); await p.waitForTimeout(300); await p.screenshot({path:`${D}/o9-sonra-kart.png`})
  await tik(p,p.getByRole('button',{name:'Delete the map'})); await p.waitForTimeout(600)
  await p.evaluate(()=>{ const g=document.querySelector('[role=alertdialog]')||document.querySelector('[role=dialog]'); const pr=g.querySelector('p'); pr.textContent='All of this goes away. This cannot be undone.'; pr.after(window.__yap()) }); await p.waitForTimeout(300)
  await p.screenshot({path:`${D}/o9-sonra.png`}); log(await p.evaluate(()=>{const r=(document.querySelector('[role=alertdialog]')||document.querySelector('[role=dialog]')).getBoundingClientRect(); return [r.x,r.y,r.width,r.height].map(Math.round)}))
}finally{await b.close()}
