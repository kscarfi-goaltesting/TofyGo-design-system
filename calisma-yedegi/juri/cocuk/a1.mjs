import {ac,sayfa,film,serit,OUT} from './film.mjs';
const b=await ac();
try{
  // Karsilama: ne var, tiklayinca ne oluyor
  const p=await sayfa(b,'ekranlar-karsilama--default',{wait:1500});
  console.log(await p.evaluate(()=>[...document.querySelectorAll('button,a,[role],h1,h2,h3,p,label')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return `${e.tagName}[${e.getAttribute('role')||''}] "${(e.getAttribute('aria-label')||e.innerText||'').slice(0,60).replace(/\n/g,' / ')}" ${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)} ${s.fontSize}/${s.lineHeight} ${s.fontWeight} ${s.fontFamily.slice(0,20)}`}).join('\n')));
  const k=await film(p, async()=>{ await p.getByRole('button',{name:'Open it'}).click(); }, 3500);
  console.log('kare',k.fr.length,'donus',k.donus, p._errs.join('\n'));
  console.log(serit(k,[0,60,120,200,300,400,600,800,1100,1500,2000,3000],'an-karsilama-ac',{cols:6,w:205}));
  await p.screenshot({path:OUT+'karsilama-sonra.png'});
  console.log(await p.evaluate(()=>document.body.innerText.slice(0,500)));
} finally { await b.close(); }
