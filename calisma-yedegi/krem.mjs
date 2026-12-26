// Kelime çizimlerinin krem parçaları: 24 çizim, beş zemin üstünde yan yana
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readdirSync, readFileSync } from 'node:fs';
const dir = '/home/user/tofygo-branding-website/site/kit/cizim/kelime/svg';
const words = ['key', 'tea', 'ice-cream', 'flower', 'hat', 'letter', 'map', 'lamp', 'ticket', 'umbrella', 'cheese', 'clock'];
const grounds = ['#ffffff', '#f7f5ff', '#efe8fb', '#e3ddfc', '#d7cbf7'];
const html = grounds.map((bg) => `<div style="display:flex;background:${bg};padding:8px">${words.map((w) => `<img width="96" height="96" style="margin:6px" src="data:image/svg+xml;base64,${readFileSync(`${dir}/TofyGo-kelime-${w}.svg`).toString('base64')}">`).join('')}</div>`).join('');
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: 1320, height: 640 } });
await page.setContent(`<body style="margin:0">${html}</body>`);
await page.waitForTimeout(500);
await page.screenshot({ path: 'tasarim/krem-zemin.png' });
await browser.close();
