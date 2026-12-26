import {ac,sayfa,film,serit,OUT} from './film.mjs';
const b=await ac();
const metin=p=>p.evaluate(()=>document.body.innerText.replace(/\n+/g,' | '));
try{
  const p=await sayfa(b,'ekranlar-konusma--default',{wait:1000});
  for(let i=0;i<2;i++){ await p.getByRole('button',{name:/Tap and say/i}).click(); await p.waitForTimeout(900);
  await p.getByRole('button',{name:'Tap when you finish'}).click(); await p.waitForTimeout(3200); }
  await p.getByRole('button',{name:/Tap and say/i}).click(); await p.waitForTimeout(1200);
  const k=await film(p, async()=>{ await p.getByRole('button',{name:'Tap when you finish'}).click(); }, 4500);
  console.log('kare',k.fr.length);
  console.log(serit(k,[0,240,600,900,1000,1080,1160,1240,1320,1420,1550,1700,1900,2200,2600,3100,3800,4400],'an-konus-dogru',{cols:6,w:205}));
  console.log(await metin(p));
  await p.screenshot({path:OUT+'konus-4.png'});
  const nx=p.getByRole('button',{name:/Next|Go on/});
  if(await nx.count()){ const k2=await film(p, async()=>{ await nx.first().click(); }, 2000); console.log(serit(k2,[0,120,240,400,600,900,1300,1900],'an-konus-next',{cols:8,w:155})); console.log(await metin(p)); }
  console.log(p._errs.join('\n'));
} finally { await b.close(); }
