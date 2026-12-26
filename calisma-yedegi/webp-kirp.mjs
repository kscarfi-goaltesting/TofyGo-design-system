// node webp-kirp.mjs çıktı.png x y w h k görüntü…  (kaynak piksel; k büyütme)
import { readFileSync } from 'node:fs';
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [out, x, y, w, h, k, ...files] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: Math.round(w * k * files.length + 12 * files.length), height: Math.round(h * k) } });
await p.setContent(`<style>body{margin:0;display:flex;gap:12px;background:#fff}div{width:${w * k}px;height:${h * k}px;overflow:hidden;position:relative}img{position:absolute;left:${-x * k}px;top:${-y * k}px;transform-origin:0 0;transform:scale(${k});image-rendering:auto}</style>${files.map((f) => `<div><img src="data:image/webp;base64,${readFileSync(f).toString('base64')}"></div>`).join('')}`);
await p.waitForTimeout(300);
console.log(await p.evaluate(() => [...document.images].map((i) => `${i.naturalWidth}x${i.naturalHeight}`)));
await p.screenshot({ path: out });
await b.close();
