import {ac,sayfa,film,serit,OUT} from './film.mjs';
const b=await ac();
const metin=p=>p.evaluate(()=>document.body.innerText.replace(/\n+/g,' | '));
const liste=p=>p.evaluate(()=>[...document.querySelectorAll('button,a,[role]')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return `${e.tagName}[${e.getAttribute('role')||''}] "${(e.getAttribute('aria-label')||e.innerText||'').slice(0,60).replace(/\n/g,' / ')}" ${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}`}).join('\n'));
try{
  const p=await sayfa(b,'ekranlar-konusma--default',{wait:1200});
  await p.getByRole('button',{name:/Tap and say/i}).click(); await p.waitForTimeout(1800);
  const k=await film(p, async()=>{ await p.getByRole('button',{name:'Tap when you finish'}).click(); }, 5000);
  console.log('kare',k.fr.length);
  console.log(serit(k,[0,120,240,400,600,800,1000,1200,1500,1800,2100,2400,2700,3000,3400,3800,4400,4900],'an-konus-bitir',{cols:6,w:205}));
  console.log(await metin(p)); console.log(await liste(p));
  await p.screenshot({path:OUT+'konus-2.png'});
  const nx=p.getByRole('button',{name:/Next|Go on|Again|Listen/}); console.log('sonraki', await nx.count());
  console.log(p._errs.join('\n'));
} finally { await b.close(); }
