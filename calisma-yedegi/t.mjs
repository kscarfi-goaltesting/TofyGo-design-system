import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 800, height: 900 }, deviceScaleFactor:2 });
const cdp = await p.context().newCDPSession(p);
let t=Date.now();
for (const id of ['button','table','answer-option']) {
  await p.goto(`http://127.0.0.1:6008/iframe.html?id=${id}--belge&viewMode=docs&globals=theme:light;motion:reduce`, { waitUntil: 'load' });
  await p.waitForSelector('.doc-rule__stage', { timeout: 60000 });
  await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(1200);
  const boxes = await p.$$eval('.doc-rule__stage, .doc-anatomy__stage', els=>els.map(e=>{const r=e.getBoundingClientRect();return {c:e.className,x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height}}));
  console.log(id, Date.now()-t);
  for (const [i,{c,...clip}] of boxes.entries()) for (const q of [70,85,100]) {
    const {data}=await cdp.send('Page.captureScreenshot',{format:'webp',quality:q,captureBeyondViewport:true,clip:{...clip,scale:1}});
    const buf=Buffer.from(data,'base64'); if(i<4) writeFileSync(`/tmp/claude-0/s/845220281294/scratchpad/kitap/t-${id}-${i}-${q}.webp`,buf);
    console.log(c,Math.round(clip.width),Math.round(clip.height),q,buf.length);
  }
}
await b.close();
