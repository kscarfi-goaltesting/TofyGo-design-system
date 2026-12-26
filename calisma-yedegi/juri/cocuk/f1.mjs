import {ac,sayfa,film,serit,OUT} from './film.mjs';
const b=await ac();
const metin=p=>p.evaluate(()=>document.body.innerText.replace(/\n+/g,' | '));
try{
  const p=await sayfa(b,'ekranlar-cevap--default',{wait:1200});
  console.log(await metin(p));
  const k=await film(p, async()=>{ await p.getByRole('radio',{name:/umbrella/}).click(); }, 2600);
  console.log(serit(k,[0,80,140,200,260,320,400,480,560,650,750,900,1050,1200,1400,1700,2100,2550],'an-cevap-dogru',{cols:6,w:205}));
  console.log('DOGRU', await metin(p));
  await p.context().close();
  const q=await sayfa(b,'ekranlar-cevap--default',{wait:1000});
  const adlar=[/hat/,/key/,/suitcase/];
  for(let i=0;i<3;i++){
    const r=q.getByRole('radio',{name:adlar[i]});
    if(i===0){ const k2=await film(q, async()=>{ await r.click(); }, 2400); console.log(serit(k2,[0,80,140,200,260,320,400,480,560,650,750,900,1050,1200,1400,1700,2000,2350],'an-cevap-henuz',{cols:6,w:205})); }
    else { await r.click().catch(e=>console.log('tik yok',String(e).slice(0,60))); await q.waitForTimeout(1500); }
    console.log('YANLIS',i+1, await metin(q));
    await q.screenshot({path:OUT+`cevap-yanlis-${i+1}.png`});
    const l=q.getByRole('button',{name:/^(Listen|Go on|Next|Try|Hint|Show).*/}).last(); console.log('btn', await l.innerText().catch(()=>'-'));
    await l.click().catch(()=>{}); await q.waitForTimeout(900);
  }
} finally { await b.close(); }
