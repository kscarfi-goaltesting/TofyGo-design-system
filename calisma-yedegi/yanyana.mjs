// Birkaç görüntüyü tek görüntüde yan yana koyar: node yanyana.mjs cikti.png yukseklik a.png b.png …
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';
const [out, height, ...files] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1800, height: 900 } });
await page.setContent(`<body style="margin:0;background:#888;display:inline-flex;gap:8px;align-items:flex-start;padding:8px">${files.map((f) => `<figure style="margin:0;font:12px sans-serif;color:#fff"><figcaption>${f.split('/').pop().replace('.png', '')}</figcaption><img style="display:block;height:${height}px" src="data:image/png;base64,${readFileSync(f).toString('base64')}"></figure>`).join('')}</body>`);
await page.waitForTimeout(200);
await page.locator('body').screenshot({ path: out });
await browser.close();
