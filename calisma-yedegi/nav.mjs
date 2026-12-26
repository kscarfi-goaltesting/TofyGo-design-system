// Seçim anı kare kare: web ve native, alt menü ile yan menü; ayrıca basılı, odak, %200 yazı.
import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const S='/tmp/claude-0/s/845220281294/scratchpad/dalga3/gezinme';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const rows=[];
for (const [kind,port] of [['web',6006],['native',6007]]) for (const [id,clip] of [['navigation-bar--default',{x:0,y:0,width:390,height:110}],['side-navigation--default',{x:0,y:20,width:320,height:460}]]) {
 try { const p=await b.newPage({viewport:{width:390,height:520}}); await p.goto(`http://127.0.0.1:${port}/iframe.html?id=${id}&viewMode=story`,{timeout:60000});
 await p.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount > 0 && document.body.classList.contains('sb-show-main'), null, { timeout: 60000 }); await p.waitForTimeout(900);
 const c=await p.context().newCDPSession(p); const name=p.getByText('Journey',{exact:true}); const box=await name.boundingBox();
 const row=[]; const snap=async t=>row.push([`${kind} ${t}`,(await p.screenshot({clip,animations:'allow'})).toString('base64'),clip]);
 await p.mouse.move(box.x+10,box.y+5); await p.mouse.down(); await p.waitForTimeout(150); await snap('basılı');
 await p.evaluate(()=>{ window.__slow=setInterval(()=>document.getAnimations().forEach(a=>{ if(a.playbackRate!==0.1) a.playbackRate=0.1; }),4); });
 await p.mouse.up(); for (const t of ['kare 1','kare 2','kare 3','kare 4']) { await p.waitForTimeout(350); await snap(t);} 
 await p.evaluate(()=>{clearInterval(window.__slow);document.getAnimations().forEach(a=>a.finish?.call&&a.effect.getTiming().iterations!==Infinity&&a.finish())}); await p.mouse.move(380,500); await p.waitForTimeout(300); await p.keyboard.press('Tab'); await p.waitForTimeout(200); await snap('son + odak'); rows.push(row); await p.close(); } catch(e){console.log(kind,id,e.message.slice(0,200))}
}
const q=await b.newPage({viewport:{width:2400,height:1300}}); await q.setContent(`<body style="margin:0;padding:8px;background:#444;color:#fff;font:12px sans-serif">${rows.map(r=>`<div style="display:flex;gap:8px;margin-bottom:8px">${r.map(([t,s])=>`<div>${t}<br><img src="data:image/png;base64,${s}"></div>`).join('')}</div>`).join('')}`); await q.waitForTimeout(100); await q.screenshot({path:`${S}/nav.png`}); await b.close();
