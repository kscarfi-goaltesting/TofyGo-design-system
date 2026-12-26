import {ac,sayfa,OUT} from './film.mjs';
const b=await ac();
try{
  for(const [w,h] of [[390,844],[820,1180],[1280,800]]){
    const p=await sayfa(b,'ekranlar-konusma--default',{w,h,wait:900});
    const o=()=>p.evaluate(()=>({y:Math.round(scrollY),sh:document.documentElement.scrollHeight,ch:document.documentElement.clientHeight,bar:Math.round(document.querySelector('[role=progressbar]')?.getBoundingClientRect().y??-999),kapat:Math.round([...document.querySelectorAll('button')].find(b=>/Close/.test(b.innerText+b.ariaLabel))?.getBoundingClientRect().y??-999)}));
    console.log(w,h,'basta',JSON.stringify(await o()));
    for(let i=0;i<3;i++){ await p.getByRole('button',{name:/Tap and say/i}).click(); await p.waitForTimeout(500); await p.getByRole('button',{name:'Tap when you finish'}).click(); await p.waitForTimeout(i==2?2600:2400); }
    console.log(w,h,'dogru sonrasi',JSON.stringify(await o()), (await p.evaluate(()=>document.activeElement?.innerText||'')).slice(0,30));
    await p.screenshot({path:OUT+`konusma-dogru-${w}.png`});
    await p.context().close();
  }
} finally { await b.close(); }
