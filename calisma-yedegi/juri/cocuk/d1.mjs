import {ac,sayfa,film,serit,OUT,T} from './film.mjs';
const b=await ac();
const metin=p=>p.evaluate(()=>document.body.innerText.replace(/\n+/g,' | '));
const liste=p=>p.evaluate(()=>[...document.querySelectorAll('button,a,[role],h1,h2,h3')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return `${e.tagName}[${e.getAttribute('role')||''}] "${(e.getAttribute('aria-label')||e.innerText||'').slice(0,90).replace(/\n/g,' / ')}" ${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)} ${s.fontSize}`}).join('\n'));
try{
  const ctx = await b.newContext({ viewport:{width:390,height:844}, deviceScaleFactor:1 });
  const p0 = await ctx.newPage();
  const k0=await film(p0, async()=>{ await p0.goto(`${T}/storybook/iframe.html?id=ekranlar-gun-sonu--default&viewMode=story&globals=theme:light`,{waitUntil:'commit'}); }, 5000);
  const ilk=k0.fr.findIndex(f=>f.t>0);
  console.log(serit(k0,[900,1100,1200,1300,1400,1500,1600,1700,1800,1900,2050,2200,2400,2700,3000,3500,4200,4900],'an-gunsonu-yukleme',{cols:6,w:205}));
  console.log(await metin(p0)); console.log(await liste(p0));
  const k=await film(p0, async()=>{ await p0.getByRole('button',{name:'Finish the day'}).click(); }, 6000);
  console.log(serit(k,[0,120,240,360,480,600,750,900,1100,1300,1600,1900,2300,2800,3400,4000,5000,5900],'an-gunsonu-bitir',{cols:6,w:205}));
  await p0.screenshot({path:OUT+'gunsonu-sonra.png'});
  console.log(await metin(p0)); console.log(await liste(p0));
} finally { await b.close(); }
