// node webp-bak.mjs çıktı.png yükseklik a.webp b.webp …  → yan yana PNG
import { readFileSync } from 'node:fs';
const { chromium } = await import('/home/user/tofygo-design-system/node_modules/playwright/index.mjs');
const [out, height, ...files] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1000, height: Number(height) } });
await page.setContent(`<body style="margin:0;display:flex;gap:16px;align-items:flex-start;background:linear-gradient(90deg,#fff 0 50%,#0d1117 50%)">${files.map((f) => `<img height="${height}" src="data:image/${f.endsWith('png') ? 'png' : 'webp'};base64,${readFileSync(f).toString('base64')}">`).join('')}`);
await page.waitForTimeout(300);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
