import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const root = 'http://127.0.0.1:6053/TofyGo-design-system';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
await Promise.all([['TofyGo', 'storybook'], ['Kerte', 'marka/kerte/storybook'], ['Pırpır', 'marka/pirpir/storybook']].map(async ([brand, at]) => {
  const p = await b.newPage({ viewport: { width: 390, height: 800 } });
  await p.goto(`${root}/${at}/iframe.html?id=ekranlar-sinif-formu--default&viewMode=story`, { waitUntil: 'load' });
  await p.waitForSelector('.ds-date-range-picker__ends'); await p.evaluate(() => document.fonts.ready);
  console.log(brand, await p.evaluate(() => {
    const i = document.querySelector('.ds-date-range-picker__ends input'); const s = getComputedStyle(i); const c = document.createElement('canvas').getContext('2d'); c.font = `${s.fontWeight} 100px ${s.fontFamily}`;
    const max = (write) => { let best = [0, '']; for (let d = new Date(2020, 0, 1); d < new Date(2040, 0, 1); d.setDate(d.getDate() + 1)) { const t = write(d); const w = c.measureText(t).width; if (w > best[0]) best = [w, t]; } return `${(best[0] / 100).toFixed(3)}em ${best[1]}`; };
    const two = (n) => String(n).padStart(2, '0');
    return { en: max((d) => `${two(d.getMonth() + 1)}/${two(d.getDate())}/${d.getFullYear()}`), tr: max((d) => `${two(d.getDate())}.${two(d.getMonth() + 1)}.${d.getFullYear()}`), format: ['MM/DD/YYYY', 'GG.AA.YYYY'].map((t) => (c.measureText(t).width / 100).toFixed(3)), to: ['to', 'ile', 'arası'].map((t) => (c.measureText(t).width / 100).toFixed(3)), boy: s.fontSize };
  }));
}));
await b.close();
