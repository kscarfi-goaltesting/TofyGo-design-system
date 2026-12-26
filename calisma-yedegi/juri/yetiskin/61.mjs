import {ac,git,sayfa,D,tik,metin,args} from './lib.mjs'
const b=await ac()
const log=(...a)=>console.log(...a)
const F="'Atkinson Hyperlegible Next'"
try{
  let p=await sayfa(b,1280,800); p.setDefaultTimeout(5000)
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'})
  for(const n of ['Select Bora','Select Deniz']) await tik(p,p.getByRole('checkbox',{name:n,exact:true}))
  await p.mouse.move(5,790)
  await p.getByRole('button',{name:/Give a task/}).first().click(); await p.waitForTimeout(700)
  await p.evaluate(F=>{
    const g=document.querySelector('[role=dialog] .ds-overlay__body, .ds-overlay__body'); g.innerHTML=''
    const cip=t=>`<span style="display:inline-flex;align-items:center;gap:8px;height:48px;padding:0 20px;border-radius:9999px;background:#e1dbfa;border:2px solid #8350da;box-sizing:border-box;font:700 18px/22px ${F};color:#3a2462">${t}</span>`
    const sec=(t,a,s)=>`<label style="display:flex;gap:16px;align-items:center;min-height:56px;padding:0 16px;border-radius:16px;${s?'background:#eee7f9;outline:2px solid #8350da;outline-offset:-2px':''}"><span style="width:24px;height:24px;border-radius:50%;box-sizing:border-box;border:${s?'8px solid #8350da':'2px solid #8066b4'};flex:none"></span><span style="font:${s?700:400} 18px/27px ${F};color:#3a2462">${t}${a?`<span style="font-weight:400;color:#5f5180"> · ${a}</span>`:''}</span></label>`
    g.innerHTML=`<p style="margin:0 0 8px;font:700 18px/23px ${F};color:#3a2462">Words they look at again</p><div style="display:flex;gap:8px;margin-bottom:24px">${cip('ticket')}${cip('museum')}${cip('map')}</div><p style="margin:0 0 8px;font:700 18px/23px ${F};color:#3a2462">Task</p>${sec('Cards with these 3 words','5 minutes',1)}${sec('Words in a story')}${sec('The school trip, part two')}${sec('Write a postcard')}`
    const d=document.querySelector('.ds-overlay__dialog'); d.style.maxHeight='none'
  },F); await p.waitForTimeout(400); await p.screenshot({path:`${D}/o5-sonra-1.png`}); log(await p.evaluate(()=>{const r=document.querySelector('.ds-overlay__dialog').getBoundingClientRect(); return [r.x,r.y,r.width,r.height].map(Math.round)}))
  await git(p,'ekranlar-ogretmen-paneli--default',{theme:'light'})
  await p.evaluate(F=>{ for(const n of ['Bora','Deniz']){ const tr=[...document.querySelectorAll('#storybook-root tbody tr')].find(r=>r.querySelector('th')?.textContent.trim()===n); const td=tr.querySelectorAll('td')[1]; td.innerHTML=`<span style="display:inline-flex;align-items:center;gap:8px"><span>Cards with 3 words</span><span style="display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-radius:16px;background:#c9efd2;color:#3a2462;font:700 14px/21px ${F}">On its way</span></span>` } },F); await p.waitForTimeout(300)
  await p.screenshot({path:`${D}/o5-sonra-2.png`})
}finally{await b.close()}
