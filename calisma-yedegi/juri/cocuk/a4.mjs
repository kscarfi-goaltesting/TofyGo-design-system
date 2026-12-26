import {ac,sayfa,film,serit,OUT} from './film.mjs';
const b=await ac();
try{
  const p=await sayfa(b,'ekranlar-karsilama--default',{wait:1000});
  await p.getByRole('button',{name:'Open it'}).click(); await p.waitForTimeout(900);
  await p.getByRole('button',{name:'Istanbul'}).click(); await p.waitForTimeout(1200);
  const k=await film(p, async()=>{ await p.getByRole('button',{name:'Press'}).click(); }, 2600);
  // Tofy boyu olcumu icin yakin kesit
  console.log(serit(k,[0,150,200,230,260,300,350,400,450,500,560,620,660,700,740,800,900,1000,1100,1200,1300,1400,1600,2000],'an-damga-tofy',{cols:12,w:104,crop:[80,480,300,740]}));
  const k2=await film(p, async()=>{ await p.getByRole('button',{name:'Open passport'}).click(); }, 4500);
  console.log(serit(k2,[0,120,250,350,450,600,800,1000,1400,2000,3000,4400],'an-pasaport-ac',{cols:6,w:205}));
  await p.screenshot({path:OUT+'pasaport-ac-sonra.png'});
  console.log(await p.evaluate(()=>document.body.innerText.slice(0,600)));
} finally { await b.close(); }
