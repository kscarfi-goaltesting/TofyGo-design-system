import { createRequire } from 'node:module';
const r=createRequire('/home/user/tofygo-design-system/package.json'); let pw; for (const m of ['playwright','playwright-core','@playwright/test']) try{pw=r(m);break}catch{}
const b=await pw.chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:390,height:700}});
await p.goto('http://127.0.0.1:6006/iframe.html?id=celebration--playable&viewMode=story',{timeout:90000}); await p.waitForTimeout(4000);
for (const mode of ['js','mouse']) for (const q of ['Finish the task','Continue','Continue','Continue']) {
  await p.evaluate(()=>{ window.__l=[]; const t0=performance.now(); let last=''; clearInterval(window.__i); window.__i=setInterval(()=>{ const e=document.querySelector('.tg-tofy-stage'); const s=e? e.dataset.motionName+'/'+(e.dataset.playing??'-')+'/svg'+e.querySelectorAll('.tg-tofy-stage__motion > *').length:'none'; if(s!==last){last=s;window.__l.push(Math.round(performance.now()-t0)+':'+s)} },10); });
  const l=p.getByRole('button',{name:q}); if(mode==='js') await l.evaluate(e=>e.click()); else await l.click();
  await p.waitForTimeout(mode==='js'?700:3200); console.log(mode,q, await p.evaluate(()=>window.__l.join('  ')));
}
await b.close();
