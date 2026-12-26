import { createRequire } from 'node:module';
const r=createRequire('/home/user/tofygo-design-system/package.json'); let pw; for (const m of ['playwright','playwright-core','@playwright/test']) try{pw=r(m);break}catch{}
const b=await pw.chromium.launch({executablePath:process.env.CHROMIUM??'/opt/pw-browsers/chromium',args:['--no-sandbox']});
const p=await b.newPage(); p.on('requestfailed',q=>console.log('FAIL',q.url().slice(0,150))); p.on('response',q=>{if(/webp|native/.test(q.url())&&/word|scene|image\//.test(q.url()+q.headers()['content-type']))console.log(q.status(),q.url().slice(0,150))});
p.on('console',m=>m.type()!='info'&&console.log(m.text().slice(0,200)));
await p.goto('http://127.0.0.1:6007/iframe.html?id=learning-image--word&viewMode=story',{timeout:90000}); await p.waitForTimeout(4000);
console.log(await p.evaluate(()=>document.querySelector('#storybook-root').innerHTML.slice(0,2500)));
await b.close();
