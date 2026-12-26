import {ac,sayfa,film,serit,OUT} from './film.mjs';
const b=await ac();
try{
  const p=await sayfa(b,'ekranlar-soru--default',{wait:1500});
  const k2=await film(p, async()=>{ await p.getByRole('radio',{name:'A science fair'}).click(); }, 3000);
  console.log('kare',k2.fr.length);
  console.log(serit(k2,[0,60,120,180,240,300,360,420,500,600,700,850,1000,1300,1600,2000,2500,2950],'an-soru-henuz',{cols:6,w:205}));
  console.log(await p.evaluate(()=>document.body.innerText.replace(/\n+/g,' | ')));
  const k3=await film(p, async()=>{ await p.getByRole('button',{name:'Listen',exact:true}).click(); }, 2500);
  console.log(serit(k3,[0,120,240,400,700,1000,1600,2400],'an-soru-henuz-dinle',{cols:8,w:155}));
  console.log(await p.evaluate(()=>document.body.innerText.replace(/\n+/g,' | ')));
  const k4=await film(p, async()=>{ await p.getByRole('radio',{name:'A school trip'}).click(); }, 3000);
  console.log(serit(k4,[0,60,120,180,240,300,360,420,500,600,700,850,1000,1300,1600,2000,2500,2950],'an-soru-evet',{cols:6,w:205}));
  console.log(await p.evaluate(()=>document.body.innerText.replace(/\n+/g,' | ')));
  console.log(p._errs.join('\n'));
} finally { await b.close(); }
