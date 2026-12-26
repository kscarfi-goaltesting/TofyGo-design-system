// Canlı SVG ile Lottie'yi aynı anlarda yan yana çeker.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';
const [,, dir, out, ...clips] = process.argv;
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1300, height: 160 * 2 * clips.length + 20 } });
await page.setContent('<body style="margin:0;display:grid;grid-template-columns:repeat(8,160px);background:#ddd"></body>');
await page.addScriptTag({ path: '/home/user/tofygo-design-system/packages/motion/node_modules/lottie-web/build/player/lottie_svg.js' }).catch(async () => page.addScriptTag({ path: '/home/user/tofygo-design-system/brands/tofygo/tools/node_modules/lottie-web/build/player/lottie_svg.js' }));
for (const clip of clips) {
  const json = JSON.parse(readFileSync(`${dir}/lottie/${clip}.json`, 'utf8'));
  const svg = readFileSync(`${dir}/svg/${clip}.svg`, 'utf8');
  await page.evaluate(({ json, svg }) => {
    for (const kind of ['svg', 'lottie']) for (let i = 0; i < 8; i++) {
      const box = document.createElement('div'); box.style.cssText = 'width:160px;height:160px;outline:1px solid #fff';
      document.body.append(box);
      const at = (json.op * i) / 7.01;
      if (kind === 'svg') { const root = box.attachShadow({ mode: 'open' }); root.innerHTML = svg; for (const a of root.getAnimations()) { a.pause(); a.currentTime = (at / json.fr) * 1000; } }
      else { const a = window.lottie.loadAnimation({ container: box, renderer: 'svg', loop: false, autoplay: false, animationData: structuredClone(json) }); a.goToAndStop(at, true); }
    }
  }, { json, svg });
}
await page.waitForTimeout(300);
await page.screenshot({ path: out });
await browser.close();
