import {ac,sayfa,film,serit,OUT} from './film.mjs';
const b=await ac();
const metin=p=>p.evaluate(()=>document.body.innerText.replace(/\n+/g,' | '));
try{
  const p=await sayfa(b,'ekranlar-soru--default',{wait:1200});
  await p.getByRole('radio',{name:'A school trip'}).click(); await p.waitForTimeout(900);
  const k=await film(p, async()=>{ await p.getByRole('button',{name:'Next'}).click(); }, 2500);
  console.log(serit(k,[0,60,120,180,240,300,400,500,650,800,1200,2400],'an-soru-next',{cols:6,w:205}));
  console.log('S2', await metin(p));
  await p.screenshot({path:OUT+'soru-2.png'});
  // ikinci soruda ilk radyo dene
  for (let i=0;i<4;i++){
    const rs=p.getByRole('radio'); const n=await rs.count(); if(!n){break;}
    for (let j=0;j<n;j++){ const r=rs.nth(j); if(await r.isDisabled().catch(()=>false)) continue; await r.click().catch(()=>{}); await p.waitForTimeout(700);
      if(await p.getByRole('button',{name:'Next'}).count()) break;
      const l=p.getByRole('button',{name:'Listen',exact:true}); if(await l.count()) { await l.click(); await p.waitForTimeout(500);} }
    console.log('S'+(i+2)+' cevap', await metin(p));
    const nx=p.getByRole('button',{name:/Next|Finish|Done/}); if(!(await nx.count())) break;
    if(i===1){ const k5=await film(p, async()=>{ await nx.first().click(); }, 2500); console.log(serit(k5,[0,120,240,400,600,900,1400,2400],'an-soru-bitis',{cols:8,w:155})); }
    else { await nx.first().click(); await p.waitForTimeout(1200); }
    await p.screenshot({path:OUT+`soru-${i+3}.png`});
    console.log('S'+(i+3), await metin(p));
  }
  console.log(p._errs.join('\n'));
} finally { await b.close(); }
