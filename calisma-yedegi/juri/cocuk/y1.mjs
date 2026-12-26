import {ac,sayfa,film,serit,OUT} from './film.mjs';
const b=await ac();
try{
  const p=await sayfa(b,'ekranlar-soru--default',{wait:900});
  for(const c of ['A school trip','At nine','A hat']){ await p.getByRole('radio',{name:c}).click(); await p.waitForTimeout(800); if(c!=='A hat'){ await p.getByRole('button',{name:'Next'}).click(); await p.waitForTimeout(1000);} }
  const k=await film(p, async()=>{ await p.getByRole('button',{name:'Next'}).click(); }, 5200);
  console.log(serit(k,[0,200,350,500,650,800,950,1100,1250,1400,1550,1700,1900,2200,2600,3200,4000,5100],'an-gorev-bitti',{cols:6,w:205}));
  console.log(await p.evaluate(()=>[...document.querySelectorAll('[aria-label*="star"],[class*="star"]')].slice(0,3).map(e=>e.getAttribute('aria-label')||e.innerText).join('|')));
  await p.screenshot({path:OUT+'gorev-bitti.png'});
  const k2=await film(p, async()=>{ await p.getByRole('button',{name:'Go on'}).click(); }, 2500); console.log(serit(k2,[0,200,400,700,1000,1500,2000,2400],'an-gorev-sonra',{cols:8,w:155}));
  console.log(await p.evaluate(()=>document.body.innerText.replace(/\n+/g,' | ').slice(0,300)));
} catch(e){console.log('HATA',String(e).slice(0,300));} finally { await b.close(); }
