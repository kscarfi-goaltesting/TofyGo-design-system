import {ac,sayfa,film,serit,OUT} from './film.mjs';
const b=await ac();
const metin=p=>p.evaluate(()=>document.body.innerText.replace(/\n+/g,' | '));
try{
  const p=await sayfa(b,'ekranlar-konusma--default',{wait:1000});
  await p.getByRole('button',{name:/Tap and say/i}).click(); await p.waitForTimeout(1200);
  await p.getByRole('button',{name:'Tap when you finish'}).click(); await p.waitForTimeout(3200);
  await p.getByRole('button',{name:/Tap and say/i}).click(); await p.waitForTimeout(1500);
  const k=await film(p, async()=>{ await p.getByRole('button',{name:'Tap when you finish'}).click(); }, 5000);
  console.log('kare',k.fr.length);
  console.log(serit(k,[0,120,240,400,600,800,1000,1100,1200,1300,1450,1600,1800,2100,2500,3000,3800,4900],'an-konus-dogru',{cols:6,w:205}));
  console.log(await metin(p));
  await p.screenshot({path:OUT+'konus-3.png'});
  const nx=p.getByRole('button',{name:/Next|Go on/});
  if(await nx.count()){ const k2=await film(p, async()=>{ await nx.first().click(); }, 2000); console.log(serit(k2,[0,120,240,400,600,900,1300,1900],'an-konus-next',{cols:8,w:155})); console.log(await metin(p)); }
  console.log(p._errs.join('\n'));
} finally { await b.close(); }
