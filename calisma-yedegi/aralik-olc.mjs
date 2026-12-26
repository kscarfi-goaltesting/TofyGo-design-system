import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const B = 'http://127.0.0.1:6050/TofyGo-design-system';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
await Promise.all([['TofyGo', ''], ['Kerte', 'marka/kerte/'], ['Pırpır', 'marka/pirpir/']].map(async ([name, path]) => {
  for (const width of [360, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 844 } });
    await page.goto(`${B}/${path}storybook/iframe.html?id=ekranlar-sinif-formu--default&viewMode=story`);
    await page.waitForSelector('.ds-date-range-picker__ends');
    await page.evaluate(() => document.fonts.ready);
    console.log(name, width, JSON.stringify(await page.evaluate(() => {
      const ends = document.querySelector('.ds-date-range-picker__ends');
      const em = parseFloat(getComputedStyle(ends).fontSize);
      const inputs = [...ends.querySelectorAll('input')];
      const need = (input) => { const c = document.createElement('canvas').getContext('2d'); const s = getComputedStyle(input); const at = (size) => { c.font = `${s.fontWeight} ${size}px ${s.fontFamily}`; return +c.measureText(input.placeholder).width.toFixed(1); }; return { yazi: s.fontSize, en: +input.getBoundingClientRect().width.toFixed(1), gerek16: at(16), gerek14: at(14) }; };
      return { kap: ends.clientWidth, em, kapEm: +(ends.clientWidth / em).toFixed(2), uclar: inputs.map(need), ara: +(ends.querySelector('span')?.getBoundingClientRect().width ?? 0).toFixed(1) };
    })));
    await page.close();
  }
}));
await browser.close();
