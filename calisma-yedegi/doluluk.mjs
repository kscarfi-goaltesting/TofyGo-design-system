// Tofy karesinde figürün kapladığı yer: her hareketin her 4. karesinden saydam olmayan alanın kutusu (yüzde).
import { createRequire } from 'node:module';
import { readFileSync, readdirSync } from 'node:fs';
const require = createRequire('/home/user/tofygo-design-system/package.json');
const reactRequire = createRequire('/home/user/tofygo-design-system/packages/react/package.json');
const { chromium } = require('playwright');
const player = readFileSync(reactRequire.resolve('lottie-web/build/player/lottie_canvas.min.js'), 'utf8');
const dir = '/home/user/tofygo-design-system/packages/motion/assets/lottie/';
const names = readdirSync(dir).filter((f) => f.endsWith('.json'));
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 220, height: 220 } });
await p.setContent('<div id="x" style="width:200px;height:200px"></div>');
await p.addScriptTag({ content: player });
for (const n of names) {
  const data = JSON.parse(readFileSync(dir + n, 'utf8'));
  const box = await p.evaluate(async (d) => {
    const el = document.getElementById('x'); el.innerHTML = '';
    const a = lottie.loadAnimation({ container: el, renderer: 'canvas', loop: false, autoplay: false, animationData: d, rendererSettings: { clearCanvas: true } });
    const c = el.querySelector('canvas'); const g = c.getContext('2d', { willReadFrequently: true });
    let x0 = 1, y0 = 1, x1 = 0, y1 = 0;
    for (let f = 0; f < a.totalFrames; f += 4) { a.goToAndStop(f, true); const { width: w, height: h } = c; const px = g.getImageData(0, 0, w, h).data; for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (px[(y * w + x) * 4 + 3] > 20) { x0 = Math.min(x0, x / w); x1 = Math.max(x1, x / w); y0 = Math.min(y0, y / h); y1 = Math.max(y1, y / h); } }
    a.destroy(); return [x0, x1, y0, y1].map((v) => Math.round(v * 100));
  }, data);
  console.log(n.padEnd(22), 'x', box[0], '-', box[1], ' y', box[2], '-', box[3]);
}
await b.close();
