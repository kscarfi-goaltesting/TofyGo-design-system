import {ac,sayfa,film,serit,OUT,T} from './film.mjs';
const b=await ac();
const metin=p=>p.evaluate(()=>document.body.innerText.replace(/\n+/g,' | ').slice(0,300));
try{
  const p=await sayfa(b,'ekranlar-pasaport--default',{w:1280,h:800,wait:2600});
  const k=await film(p, async()=>{ await p.getByRole('button',{name:/Open Tokyo/}).click(); }, 4200);
  console.log(serit(k,[0,200,400,700,1000,1400,1800,2200,2600,3000,3500,4100],'an-open-tokyo-1280',{cols:4,w:310}));
  console.log(await metin(p)); await p.screenshot({path:OUT+'bugun-1280.png'});
  await p.getByRole('button',{name:/Journey/}).click(); await p.waitForTimeout(1500); await p.screenshot({path:OUT+'harita-1280.png'});
  await p.context().close();
  const q=await sayfa(b,'ekranlar-karsilama--default',{w:1280,h:800,wait:1500});
  await q.getByRole('button',{name:'Open it'}).click(); await q.waitForTimeout(1400); await q.screenshot({path:OUT+'sehir-sec-1280.png'});
  const k2=await film(q, async()=>{ await q.getByRole('button',{name:'Istanbul'}).click(); }, 3000);
  console.log(serit(k2,[0,200,400,700,1000,1400,2000,2900],'an-sehir-sec-1280',{cols:4,w:310}));
  await q.getByRole('button',{name:'Press'}).click(); await q.waitForTimeout(3600); await q.screenshot({path:OUT+'damga-1280.png'});
} catch(e){console.log('HATA',String(e).slice(0,300));} finally { await b.close(); }
