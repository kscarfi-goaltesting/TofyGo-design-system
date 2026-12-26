// Hareketin bütün karelerinde kapladığı yer: duruş payı ile karşılaştırılır.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const { chromium } = await import('/home/user/tofygo-design-system/node_modules/playwright/index.mjs');
const require = createRequire('/home/user/tofygo-design-system/packages/motion/package.json');
let path; for (const from of ['/home/user/tofygo-design-system/packages/motion/package.json', '/home/user/tofygo-design-system/packages/react/package.json']) try { path = createRequire(from).resolve('lottie-web/build/player/lottie_canvas.min.js'); break; } catch {}
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 300, height: 300 } });
await p.setContent('<div id="a" style="width:256px;height:256px"></div>');
await p.addScriptTag({ path });
for (const brand of ['tofygo', 'pirpir']) {
  const c = JSON.parse(readFileSync(`brands/${brand}/character/character.json`, 'utf8'));
  const seen = new Set();
  for (const name of ['correct', 'not-yet', 'point', 'hello', 'think', 'high-five', 'listen', 'speak', 'found', 'stamp', 'rest', 'jump', 'breathe']) {
    const m = c.motions[name]; let data;
    for (const f of [name, m.file]) try { data = JSON.parse(readFileSync(`brands/${brand}/character/lottie/${f}.json`, 'utf8')); break; } catch {}
    const r = await p.evaluate(async ({ data }) => {
      const host = document.querySelector('#a'); host.innerHTML = '';
      const a = lottie.loadAnimation({ container: host, renderer: 'canvas', loop: false, autoplay: false, animationData: data, rendererSettings: { clearCanvas: true, dpr: 1 } });
      await new Promise((r) => { a.addEventListener('DOMLoaded', r); setTimeout(r, 500); });
      const canvas = host.querySelector('canvas'); const g = canvas.getContext('2d');
      let box = [1, 1, 1, 1];
      for (let f = 0; f < a.totalFrames; f += 2) {
        a.goToAndStop(f, true);
        const { data: d, width: w, height: h } = g.getImageData(0, 0, canvas.width, canvas.height);
        let l = w, t = h, r = 0, bo = 0;
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 127) { if (x < l) l = x; if (x + 1 > r) r = x + 1; if (y < t) t = y; if (y + 1 > bo) bo = y + 1; }
        if (r) box = [Math.min(box[0], t / h), Math.min(box[1], 1 - r / w), Math.min(box[2], 1 - bo / h), Math.min(box[3], l / w)];
      }
      a.destroy();
      return box;
    }, { data });
    console.log(brand, name.padEnd(10), 'top', r[0].toFixed(3), 'end', r[1].toFixed(3), 'bottom', r[2].toFixed(3), 'start', r[3].toFixed(3));
  }
}
await b.close();
