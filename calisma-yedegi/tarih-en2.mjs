// Sınıf formundaki tarih alanının uçlarını ölçer: node tarih-en.mjs [taban]
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const root = process.argv[2] ?? 'http://127.0.0.1:6053/TofyGo-design-system';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
await Promise.all((process.argv[2]?.includes('6006') ? [['TofyGo', '']] : [['TofyGo', 'storybook'], ['Kerte', 'marka/kerte/storybook'], ['Pırpır', 'marka/pirpir/storybook']]).map(async ([brand, at]) => {
  const p = await (await b.newContext({ viewport: { width: 390, height: 800 }, reducedMotion: 'reduce' })).newPage();
  const rows = [];
  for (const [w, text] of [[320, 100], [344, 100], [360, 100], [375, 100], [390, 100], [320, 200], [360, 200], [390, 200], [430, 200]]) {
    await p.setViewportSize({ width: w, height: 800 });
    await p.goto(`${root}${at ? "/" + at : ""}/iframe.html?id=ekranlar-sinif-formu--default&viewMode=story&globals=text:${text}`, { waitUntil: 'load' });
    await p.waitForSelector('.ds-date-range-picker__ends'); await p.evaluate(() => document.fonts.ready);
    const read = () => p.evaluate(() => {
      const ends = document.querySelector('.ds-date-range-picker__ends'); const canvas = document.createElement('canvas').getContext('2d');
      const inputs = [...ends.querySelectorAll('input')].map((i) => { const s = getComputedStyle(i); canvas.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; const words = i.value || i.placeholder; const pad = parseFloat(s.paddingInlineStart) + parseFloat(s.paddingInlineEnd); return `${words}:${canvas.measureText(words).width.toFixed(1)}/${(i.clientWidth - pad).toFixed(1)}@${parseFloat(s.fontSize)}`; });
      return `en ${ends.clientWidth} (${(ends.clientWidth / parseFloat(getComputedStyle(ends).fontSize)).toFixed(2)}em) boy ${ends.closest('.ds-field__box').offsetHeight} ${inputs.join('  ')}`;
    });
    const empty = await read();
    const [first, last] = await p.$$('.ds-date-range-picker__ends input');
    await first.fill('09/28/2026'); await last.fill('12/28/2026'); await p.waitForTimeout(50);
    rows.push(`${w} %${text} BOŞ ${empty}\n         DOLU ${await read()}`);
  }
  console.log(brand + '\n' + rows.join('\n'));
}));
await b.close();
