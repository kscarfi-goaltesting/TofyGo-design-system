import {ac,sayfa,film,serit,OUT} from './film.mjs';
const b=await ac();
try{
  const p=await sayfa(b,'ekranlar-karsilama--default',{wait:1200});
  await p.getByRole('button',{name:'Open it'}).click(); await p.waitForTimeout(1200);
  const k=await film(p, async()=>{ await p.getByRole('button',{name:'Istanbul'}).click(); }, 5000);
  console.log('kare',k.fr.length,'donus',k.donus, p._errs.join('\n'));
  console.log(serit(k,[0,80,160,250,350,500,700,900,1200,1800,2600,4800],'an-sehir-sec',{cols:6,w:205}));
  await p.screenshot({path:OUT+'sehir-sonra.png'});
  console.log(await p.evaluate(()=>document.body.innerText.slice(0,600)));
  console.log(await p.evaluate(()=>[...document.querySelectorAll('button,a,[role]')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return `${e.tagName}[${e.getAttribute('role')||''}] "${(e.getAttribute('aria-label')||e.innerText||'').slice(0,60).replace(/\n/g,' / ')}" ${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}`}).join('\n')));
} finally { await b.close(); }
