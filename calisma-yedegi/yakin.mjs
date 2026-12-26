// node yakin.mjs <web|native> <hikâye> <genişlik> <seçici> <çıktı.png> [baz] : seçilen öğeleri 3 kat çeker, kutularını yazar
import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const [platform, story, width, selector, out, base] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: +width, height: 900 }, deviceScaleFactor: 3 });
await p.goto(`${base ?? `http://127.0.0.1:${platform === 'web' ? 6006 : 6007}`}/iframe.html?id=${story}&viewMode=story&globals=motion:reduce;a11y.manual:!true`);
await p.waitForSelector(selector); await p.waitForTimeout(900);
const boxes = await p.$$eval(selector, (els) => els.map((el) => { const r = (e) => { const b = e.getBoundingClientRect(); return [b.left, b.right, b.width].map((n) => Math.round(n * 10) / 10); }; return { self: r(el), children: [...el.children].map(r) }; }));
console.log(JSON.stringify(boxes));
await p.screenshot({ path: out, clip: { x: 0, y: 0, width: +width, height: 330 } });
await b.close();
