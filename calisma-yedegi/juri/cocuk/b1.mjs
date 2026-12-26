import {ac,sayfa,film,serit,OUT} from './film.mjs';
const b=await ac();
const liste=p=>p.evaluate(()=>[...document.querySelectorAll('button,a,[role],h1,h2,h3,p,label')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return `${e.tagName}[${e.getAttribute('role')||''}] "${(e.getAttribute('aria-label')||e.innerText||'').slice(0,60).replace(/\n/g,' / ')}" ${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)} ${s.fontSize} ${s.fontWeight}`}).join('\n'));
try{
  const p=await sayfa(b,'ekranlar-soru--default',{wait:1500});
  console.log(await liste(p));
  const k=await film(p, async()=>{ await p.getByRole('button').nth(1).click(); }, 3500);
  console.log('kare',k.fr.length, p._errs.join('\n'));
  console.log(serit(k,[0,80,160,300,500,800,1200,1600,2000,2500,3000,3400],'an-soru-dinle',{cols:6,w:205}));
  console.log('--- dinledikten sonra'); console.log(await liste(p));
  const k2=await film(p, async()=>{ await p.getByRole('button',{name:'A school trip'}).click().catch(async e=>{console.log('btn yok',String(e).slice(0,100)); await p.getByText('A school trip').click({force:true});}); }, 3500);
  console.log(serit(k2,[0,80,160,240,320,400,500,650,800,1100,1600,3400],'an-soru-sec1',{cols:6,w:205}));
  console.log('--- sectikten sonra'); console.log(await liste(p));
  await p.screenshot({path:OUT+'soru-sec1.png'});
} finally { await b.close(); }
