// Zıplamada karakterin tabanı ne zaman yerden kesilir, ne zaman basar: canlı kareler ölçülür.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';
const lottie = readFileSync('/home/user/tofygo-design-system/node_modules/.pnpm/node_modules/lottie-web/build/player/lottie_light.min.js', 'utf8');
const names = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 512, height: 512 } });
await p.setContent('<body style="margin:0"><div id="a" style="width:512px;height:512px"></div>');
await p.addScriptTag({ content: lottie });
for (const n of names) {
  const data = JSON.parse(readFileSync(`/home/user/tofygo-design-system/packages/motion/generated/assets/lottie/${n}.json`, 'utf8'));
  const rows = await p.evaluate((data) => { const box = document.getElementById('a'); box.innerHTML = ''; const a = window.lottie.loadAnimation({ container: box, renderer: 'svg', loop: false, autoplay: false, animationData: data }); const out = []; const total = a.totalFrames, fps = a.frameRate; for (let f = 0; f < total; f++) { a.goToAndStop(f, true); let bottom = 0, top = 9999; for (const g of box.querySelectorAll('path')) { const r = g.getBoundingClientRect(); if (r.width < 4 || r.height < 4) continue; const o = Number(getComputedStyle(g.parentElement).opacity); if (o === 0) continue; bottom = Math.max(bottom, r.bottom); top = Math.min(top, r.top); } out.push([Math.round((f / fps) * 1000), Math.round(top), Math.round(bottom)]); } a.destroy(); return out; }, data);
  let last = ''; console.log(n, rows.filter((r) => { const k = `${Math.round(r[1] / 6)}`; if (k === last) return false; last = k; return true; }).map((r) => `${r[0]}:${r[1]}-${r[2]}`).join(' '));
}
await b.close();
