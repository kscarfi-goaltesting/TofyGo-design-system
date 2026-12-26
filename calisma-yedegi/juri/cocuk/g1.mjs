import {ac,sayfa,film,serit,OUT,T} from './film.mjs';
const b=await ac();
try{
  const p=await sayfa(b,'city-window--default',{w:900,h:700,wait:1500});
  const k=await film(p, async()=>{ await p.getByRole('button').first().click(); }, 3800);
  console.log(serit(k,[0,200,500,800,1100,1500,1900,2300,2700,3000,3300,3700],'an-sehir-penceresi',{cols:4,w:310}));
  const ids=['learning-image--scene','learning-image--in-question','passport-page--on-paper','passport-page--new-stamp','safe-area-screen--city-emblem','speech-bubble--with-character','word-card--large','skill-progress--with-labels'];
  for(const id of ids){ const q=await sayfa(b,id,{w:390,h:844,wait:900}); await q.screenshot({path:OUT+'bil-'+id+'.png'}); await q.context().close(); }
} catch(e){console.log('HATA',String(e).slice(0,300));} finally { await b.close(); }
