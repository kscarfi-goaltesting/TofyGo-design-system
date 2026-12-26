import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const S='/tmp/claude-0/s/845220281294/scratchpad/dalga3/gezinme';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const open = async (id, theme='light') => { const p = await b.newPage({ viewport: { width: 390, height: 520 } });
 p.on('pageerror', (e) => console.log('PE', e.message.slice(0,200)));
 await p.goto(`http://127.0.0.1:6007/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`, { timeout: 60000 });
 await p.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount > 0 && document.body.classList.contains('sb-show-main'), null, { timeout: 60000 }); await p.waitForTimeout(900); return p; };
const shots=[]; const snap=async(p,t)=>shots.push([t,(await p.screenshot()).toString('base64')]);
if (process.argv[2]==='pull') { const p=await open('pull-to-refresh--default'); await p.mouse.move(150,330); await p.mouse.down();
 for (const [y,n] of [[60,'60'],[110,'110'],[150,'150'],[190,'190']]) { await p.mouse.move(150,330+y,{steps:8}); await p.waitForTimeout(80); await snap(p,'pull '+n);} await p.mouse.up(); await p.waitForTimeout(700); await snap(p,'refreshing'); await p.waitForTimeout(2200); await snap(p,'done'); }
else { const p=await open('swipe-actions--overview','light'); await p.mouse.move(200,165); await p.mouse.down(); await p.mouse.move(150,165,{steps:6}); await snap(p,'-50'); await p.mouse.move(60,165,{steps:6}); await snap(p,'-140'); await p.mouse.up(); await p.waitForTimeout(500); await snap(p,'open');
 await p.mouse.move(200,450); await p.mouse.down(); await p.mouse.move(40,450,{steps:8}); await p.mouse.up(); await p.waitForTimeout(500); await snap(p,'second open');
 await p.mouse.click(100,440); await p.waitForTimeout(500); await snap(p,'tapped'); const d=await open('swipe-actions--default','dark'); await d.mouse.move(200,50); await d.mouse.down(); await d.mouse.move(40,50,{steps:8}); await d.mouse.up(); await d.waitForTimeout(500); await snap(d,'dark'); }
const q=await b.newPage({viewport:{width:shots.length*398+8,height:560}}); await q.setContent(`<body style="margin:0;padding:8px;display:flex;gap:8px;background:#444;color:#fff;font:12px sans-serif">${shots.map(([t,s])=>`<div>${t}<br><img src="data:image/png;base64,${s}"></div>`).join('')}`); await q.waitForTimeout(100); await q.screenshot({path:`${S}/drag-${process.argv[2]}.png`}); await b.close();
