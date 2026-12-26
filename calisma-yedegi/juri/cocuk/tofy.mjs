import {ac,OUT,T} from './film.mjs';
const b=await ac();
try{
  const ctx=await b.newContext({viewport:{width:1280,height:1000},deviceScaleFactor:1}); const p=await ctx.newPage(); p.setDefaultTimeout(4000);
  await p.goto(`${T}/storybook/iframe.html?id=temel-character--belge&viewMode=docs&globals=theme:light`,{waitUntil:'load'}); await p.waitForTimeout(2500);
  const adlar=['hello','peek-in','breathe','listen','speak','point','correct','not-yet','think','found','stamp','high-five','jump','walk','pass-by','rest'];
  for(const a of adlar){
    const el=p.getByRole('button',{name:a,exact:true}).first();
    if(!(await el.count())){ console.log(a,'buton yok'); continue; }
    await el.click().catch(e=>console.log(a,'tik yok')); await p.waitForTimeout(250);
    const t=await p.evaluate(()=>{const m=document.body.innerText; const i=m.indexOf('Yeri:'); return m.slice(Math.max(0,i-40),i+190).replace(/\n+/g,' | ')});
    console.log(a,'=>',t);
  }
} finally { await b.close(); }
