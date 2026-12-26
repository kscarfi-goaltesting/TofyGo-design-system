import {ac,sayfa,film,serit,OUT} from './film.mjs';
const b=await ac();
const metin=p=>p.evaluate(()=>document.body.innerText.replace(/\n+/g,' | '));
const liste=p=>p.evaluate(()=>[...document.querySelectorAll('button,a,[role]')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return `${e.tagName}[${e.getAttribute('role')||''}] "${(e.getAttribute('aria-label')||e.innerText||'').slice(0,60).replace(/\n/g,' / ')}" ${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}`}).join('\n'));
try{
  const p=await sayfa(b,'ekranlar-konusma--default',{wait:1500});
  console.log(await liste(p));
  const mic=p.getByRole('button',{name:/speak|record|Tap/i}).first();
  const k=await film(p, async()=>{ await mic.click(); }, 6000);
  console.log('kare',k.fr.length);
  console.log(serit(k,[0,120,240,400,600,900,1200,1600,2000,2400,2800,3200,3600,4000,4400,4800,5400,5900],'an-konus-bas',{cols:6,w:205}));
  console.log(await metin(p)); console.log(await liste(p));
  await p.screenshot({path:OUT+'konus-1.png'});
  console.log(p._errs.join('\n'));
} finally { await b.close(); }
