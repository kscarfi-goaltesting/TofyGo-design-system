import {ac,sayfa,film,serit,OUT,T} from './film.mjs';
const b=await ac();
const metin=p=>p.evaluate(()=>document.body.innerText.replace(/\n+/g,' | ').slice(0,700));
const liste=p=>p.evaluate(()=>[...document.querySelectorAll('button,a,input,[role]')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return `${e.tagName}[${e.getAttribute('role')||e.type||''}] "${(e.getAttribute('aria-label')||e.innerText||'').slice(0,50).replace(/\n/g,' / ')}" ${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)} ${e.getAttribute('aria-checked')??''}`}).join('\n'));
try{
  const p=await sayfa(b,'ekranlar-ayarlar--default',{wait:1200});
  console.log(await liste(p));
  const sw=p.getByRole('switch'); console.log('switch', await sw.count());
  const k=await film(p, async()=>{ await sw.first().click(); }, 1200);
  console.log(serit(k,[0,60,120,180,240,320,450,1100],'an-ayar-switch',{cols:8,w:155,crop:[0,90,390,320]}));
  const k2=await film(p, async()=>{ await p.getByRole('button',{name:/Delete the map/}).click(); }, 1500);
  await p.screenshot({path:OUT+'ayar-sil.png'}); console.log('SIL', await metin(p)); console.log(await liste(p));
  console.log(p._errs.join('\n'));
} catch(e){console.log('HATA',String(e).slice(0,400));} finally { await b.close(); }
