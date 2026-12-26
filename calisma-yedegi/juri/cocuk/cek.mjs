import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const T='http://127.0.0.1:6052/TofyGo-design-system';
const OUT='/tmp/claude-0/s/845220281294/scratchpad/juri/cocuk/';
const [,, tema='light', bw='390', bh='844', ids='karsilama--default,soru--default,cevap--default,cevap--correct,cevap--not-yet,konusma--default,gun-sonu--default,pasaport--default,ayarlar--default', wait='2500', full='0', extra=''] = process.argv;
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
try {
  const ctx = await b.newContext({ viewport: { width: +bw, height: +bh }, deviceScaleFactor: 1 });
  for (const id of ids.split(',')) {
    const p = await ctx.newPage();
    const errs=[]; p.on('pageerror', e=>errs.push(String(e).slice(0,200)));
    await p.goto(`${T}/storybook/iframe.html?id=ekranlar-${id}&viewMode=story&globals=theme:${tema}${extra}`, { waitUntil: 'load' });
    await p.waitForTimeout(+wait);
    const m = await p.evaluate(()=>({sw:document.documentElement.scrollWidth, cw:document.documentElement.clientWidth, sh:document.documentElement.scrollHeight, ch:document.documentElement.clientHeight}));
    const f = `${OUT}${id.replace('--','-')}-${tema}-${bw}${extra.replace(/[^a-z0-9]/gi,'')}${full==='1'?'-tam':''}.png`;
    await p.screenshot({ path: f, fullPage: full==='1' });
    console.log(id, JSON.stringify(m), errs.join(' | '), f.split('/').pop());
    await p.close();
  }
} finally { await b.close(); }
