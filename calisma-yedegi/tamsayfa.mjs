// tamsayfa.mjs <çıktı.png> <yol> <genişlik> <light|dark> [baz] [sütun boyu]: sayfanın tamamını sütunlara bölünmüş tek görüntüde verir
import { createRequire } from 'node:module'; import { writeFileSync } from 'node:fs';
const R = '/home/user/tofygo-design-system/packages/'; const { chromium } = createRequire(R + 'react/package.json')('playwright'); const { PNG } = createRequire(R + 'motion/package.json')('pngjs');
const [out, path, width, scheme, base = 'http://127.0.0.1:6032/TofyGo-design-system/', tall = '1500'] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const c = await b.newContext({ viewport: { width: Number(width), height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' }); const p = await c.newPage();
await p.goto(base + path, { waitUntil: 'load' }); await p.evaluate(async () => { await document.fonts.ready; for (const i of document.images) i.loading = 'eager'; await Promise.race([Promise.all([...document.images].map((i) => i.decode().catch(() => {}))), new Promise((d) => setTimeout(d, 5000))]); }); await p.waitForTimeout(600);
const a = PNG.sync.read(await p.screenshot({ fullPage: true, animations: 'disabled' })); await b.close();
const H = Number(tall), n = Math.ceil(a.height / H), g = 16; const o = new PNG({ width: n * (a.width + g), height: Math.min(H, a.height) }); o.data.fill(140);
for (let k = 0; k < n; k++) { const h = Math.min(H, a.height - k * H); PNG.bitblt(a, o, 0, k * H, a.width, h, k * (a.width + g), 0); }
writeFileSync(out, PNG.sync.write(o)); console.log(a.width, a.height, n);
