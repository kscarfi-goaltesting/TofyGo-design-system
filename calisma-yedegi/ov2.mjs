import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
await p.goto('http://127.0.0.1:6010/TofyGo-design-system/' + process.argv[2]); await p.addStyleTag({ content: 'html{font-size:200%}' });
console.log(await p.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > 391 && !e.closest('svg,pre')).map((e) => `${e.tagName}.${e.className} ${Math.round(e.getBoundingClientRect().right)} ${getComputedStyle(e).position} ${e.textContent.trim().slice(0, 40)}`)));
console.log(await p.evaluate(() => { const out=[]; const w=()=>document.documentElement.scrollWidth; const go=(n)=>{ for(const c of n.children){ const d=c.style.display; c.style.display='none'; const x=w(); c.style.display=d; if(x<=390){ out.push(c.tagName+'.'+c.className+' '+c.textContent.trim().slice(0,30)); go(c); return; } } }; go(document.body); return out; }));
await b.close();
