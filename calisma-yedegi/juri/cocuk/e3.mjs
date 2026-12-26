import {ac,sayfa,film,serit,OUT,T} from './film.mjs';
const b=await ac();
const metin=p=>p.evaluate(()=>document.body.innerText.replace(/\n+/g,' | '));
try{
  // 1) Pasaportta bos olan Tokyo, Istanbul'a dokununca haritada ne oluyor
  const p=await sayfa(b,'ekranlar-pasaport--default',{wait:2500});
  console.log('PASAPORT Tokyo:', await p.evaluate(()=>[...document.querySelectorAll('[aria-label*="Tokyo"]')].map(e=>e.getAttribute('aria-label')).join(' ; ')));
  await p.getByRole('button',{name:'Istanbul'}).first().click(); await p.waitForTimeout(1500);
  console.log('HARITA', await metin(p));
  await p.evaluate(()=>window.scrollTo(0,560)); await p.waitForTimeout(700);
  await p.screenshot({path:OUT+'harita-tokyo-visited.png'});
  await p.getByRole('button',{name:'Passport',exact:true}).click(); await p.waitForTimeout(1200);
  console.log('PASAPORTA DONUS', await metin(p));
  // 2) Journey sekmesi ilk acilis: Tofy gorunuyor mu
  const q=await sayfa(b,'ekranlar-pasaport--default',{wait:2500});
  await q.getByRole('button',{name:'Journey'}).click(); await q.waitForTimeout(1500);
  await q.screenshot({path:OUT+'harita-ilk-acilis.png'});
  console.log('scrollY', await q.evaluate(()=>window.scrollY), 'tofy', await q.evaluate(()=>[...document.querySelectorAll('[aria-label*="you are here"],[role=img]')].map(e=>{const r=e.getBoundingClientRect();return (e.getAttribute('aria-label')||'').slice(0,40)+' y='+Math.round(r.y)}).join(' ; ')));
  // 3) Today sekmesi ve Open Tokyo
  await q.getByRole('button',{name:'Today'}).click(); await q.waitForTimeout(1500);
  const k=await film(q, async()=>{ await q.getByRole('button',{name:/Open Tokyo/}).click(); }, 3000);
  console.log(serit(k,[0,200,400,600,900,1300,1900,2900],'an-today-open',{cols:8,w:155}));
  console.log('TODAY>OPEN', await metin(q));
  await q.screenshot({path:OUT+'today-open.png'});
} catch(e){ console.log('HATA', String(e).slice(0,400)); } finally { await b.close(); }
