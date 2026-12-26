import {ac,sayfa,film,serit,OUT,T} from './film.mjs';
const b=await ac();
const metin=p=>p.evaluate(()=>document.body.innerText.replace(/\n+/g,' | '));
const liste=p=>p.evaluate(()=>[...document.querySelectorAll('button,a,[role],h1,h2,h3')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return `${e.tagName}[${e.getAttribute('role')||''}] "${(e.getAttribute('aria-label')||e.innerText||'').slice(0,90).replace(/\n/g,' / ')}" ${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)} ${s.fontSize}`}).join('\n'));
try{
  const ctx = await b.newContext({ viewport:{width:390,height:844}, deviceScaleFactor:1 });
  const p0 = await ctx.newPage(); p0.setDefaultTimeout(5000);
  const k0=await film(p0, async()=>{ await p0.goto(`${T}/storybook/iframe.html?id=ekranlar-pasaport--default&viewMode=story&globals=theme:light`,{waitUntil:'commit'}); }, 5500);
  const t0=k0.fr.find(f=>f.t>300)?.t||0; console.log('ilk', k0.fr.slice(0,12).map(f=>Math.round(f.t)).join(','), k0.fr.length);
  console.log(serit(k0,[500,800,1000,1200,1400,1600,1800,2000,2200,2500,2800,3200,3600,4000,4500,5000,5200,5400],'an-pasaport-yukleme',{cols:6,w:205}));
  console.log(await metin(p0)); console.log(await liste(p0));
  const k=await film(p0, async()=>{ await p0.getByRole('button',{name:'Istanbul'}).first().click(); }, 3000);
  console.log(serit(k,[0,120,240,360,480,600,750,900,1200,1600,2200,2900],'an-pasaport-damgaya-bas',{cols:6,w:205}));
  await p0.screenshot({path:OUT+'pasaport-damga.png'});
  console.log('SONRA', await metin(p0)); console.log(await liste(p0));
} catch(e){ console.log('HATA', String(e).slice(0,400)); } finally { await b.close(); }
