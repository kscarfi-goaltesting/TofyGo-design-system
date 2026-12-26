import {ac,sayfa,film,serit,OUT,T} from './film.mjs';
const b=await ac();
const metin=p=>p.evaluate(()=>document.body.innerText.replace(/\n+/g,' | '));
const liste=p=>p.evaluate(()=>[...document.querySelectorAll('button,a,[role],h1,h2,h3')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return `${e.tagName}[${e.getAttribute('role')||''}] "${(e.getAttribute('aria-label')||e.innerText||'').slice(0,90).replace(/\n/g,' / ')}" ${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)} ${s.fontSize}`}).join('\n'));
try{
  const p=await sayfa(b,'ekranlar-pasaport--default',{wait:2500});
  // Journey sekmesi dogrudan
  await p.getByRole('button',{name:'Journey'}).click(); await p.waitForTimeout(1500);
  console.log('JOURNEY', await metin(p)); 
  await p.screenshot({path:OUT+'journey-tam.png', fullPage:true});
  console.log(await p.evaluate(()=>[document.documentElement.scrollHeight,document.documentElement.clientHeight,document.body.scrollHeight].join(',')));
  const k=await film(p, async()=>{ await p.getByRole('button',{name:/^London/}).click(); }, 3500);
  console.log(serit(k,[0,200,400,600,800,1000,1300,1600,2000,2400,2900,3400],'an-journey-london',{cols:6,w:205}));
  console.log('LONDON', await metin(p));
  await p.screenshot({path:OUT+'journey-london.png'});
  // Passport'a don, Open Tokyo
  await p.getByRole('button',{name:'Passport',exact:true}).click().catch(e=>console.log('passport yok',String(e).slice(0,80))); await p.waitForTimeout(1500);
  console.log('PASSPORT', await metin(p));
  const o=p.getByRole('button',{name:/Open Tokyo/}); console.log('open', await o.count());
  const k2=await film(p, async()=>{ await o.click(); }, 3000);
  console.log(serit(k2,[0,200,400,600,900,1300,1900,2900],'an-open-tokyo',{cols:8,w:155}));
  console.log('OPEN TOKYO', await metin(p));
  await p.screenshot({path:OUT+'open-tokyo.png'});
} catch(e){ console.log('HATA', String(e).slice(0,400)); } finally { await b.close(); }
