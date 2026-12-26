import {ac,sayfa,OUT} from './film.mjs';
const b=await ac();
try{
  const p=await sayfa(b,'ekranlar-konusma--default',{wait:1000});
  for(let i=0;i<2;i++){ await p.getByRole('button',{name:/Tap and say/i}).click(); await p.waitForTimeout(900); const f=p.getByRole('button',{name:/Tap when you finish/i}); if(await f.count()) await f.click(); await p.waitForTimeout(3000); }
  await p.screenshot({path:OUT+'_h1.png'});
  console.log(await p.evaluate(()=>{ const o=[]; const w=(e,d)=>{ if(d>9) return; const r=e.getBoundingClientRect(), cs=getComputedStyle(e); if(cs.display==='none') return; const cl=(e.className?.baseVal??e.className??'')+''; o.push(' '.repeat(d)+e.tagName.toLowerCase()+'.'+cl.split(' ').join('.')+` [${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}] ${cs.backgroundColor!=='rgba(0, 0, 0, 0)'?cs.backgroundColor:''} ${cs.borderTopLeftRadius} ${cs.fontSize}/${cs.fontWeight} ${e.children.length?'':(e.textContent||'').slice(0,30)}`); if(e.tagName.toLowerCase()==='svg') return; for(const c of e.children) w(c,d+1)}; w(document.querySelector('.ds-speak-button__text'),0); w(document.querySelector('.ds-word-card'),0); return o.join('\n')}));
  await p.evaluate(()=>{ const line=document.querySelector('.ds-speak-button__line'); const hec=['um','brel','la']; line.style.visibility='hidden';
    const yaz=[...document.querySelectorAll('.ds-word-card *')].find(e=>e.children.length===0&&e.textContent.trim()==='umbrella'); yaz.innerHTML=hec.map((h,i)=>`<span style="display:inline-block;background:${i===1?'#ffd966':'#efe8fb'};color:#3a2462;border-radius:14px;padding:2px 10px;margin:0 3px">${h}</span>`).join(''); yaz.style.whiteSpace='nowrap'; });
  await p.waitForTimeout(300); await p.screenshot({path:OUT+'sonra-hece-390.png'});
} catch(e){console.log('HATA',String(e).slice(0,400));} finally { await b.close(); }
