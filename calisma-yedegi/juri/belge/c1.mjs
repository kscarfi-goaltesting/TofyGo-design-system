import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800, { dsf: 1 }); c.setDefaultTimeout(5000);
  const p = await c.newPage();
  await p.goto(`${B}/storybook/iframe.html?id=temel-hareket--belge&viewMode=docs`, { waitUntil: 'load' }); await sleep(3000);
  // ham işaretler: bütün sayfada ters tırnak
  const raw = await p.evaluate(() => { const o = []; const w = document.createTreeWalker(document.querySelector('.doc,.ds-scope,body'), NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (/`|\*\*|\]\(/.test(n.data) && n.parentElement.offsetParent && !n.parentElement.closest('pre,code')) o.push(n.data.slice(0, 160)); return o; });
  console.log('ham işaret', raw);
  const kart = p.locator('text=motion.launch-letter').first(); await kart.scrollIntoViewIfNeeded(); await sleep(400);
  const bx = await kart.boundingBox(); await p.screenshot({ path: `${OUT}/ham-isaret.png`, clip: { x: Math.max(0, bx.x - 330), y: Math.max(0, bx.y - 50), width: 640, height: 190 } });
  // doğru yanlış hareket ediyor mu
  const h = p.locator('text=One stamp.').first(); await h.scrollIntoViewIfNeeded(); await sleep(200);
  await p.mouse.wheel(0, 200); await sleep(200);
  const bb = await p.locator('text=One stamp.').first().boundingBox();
  for (let i = 0; i < 8; i++) { await p.screenshot({ path: `${OUT}/dy-${i}.png`, clip: { x: 20, y: Math.max(0, bb.y - 30), width: 980, height: 150 } }); await sleep(220); }
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
