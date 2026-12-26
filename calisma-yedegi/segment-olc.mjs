import { createRequire } from 'node:module'; import { readFileSync } from 'node:fs';
const { PNG } = createRequire('/home/user/tofygo-design-system/packages/motion/package.json')('pngjs');
// Bir yatay çizgide renk değişen yerler (dp)
function runs(file, y, from, to) { const p = PNG.sync.read(readFileSync(file)); const k = p.width / 360; const at = (x) => { const i = (y * p.width + x) * 4; return [p.data[i], p.data[i + 1], p.data[i + 2]]; };
  const out = []; let last = at(from), start = from; for (let x = from + 1; x < to; x++) { const c = at(x); if (Math.abs(c[0] - last[0]) + Math.abs(c[1] - last[1]) + Math.abs(c[2] - last[2]) > 60) { if (x - start > 6) out.push(`${(start / k).toFixed(1)}-${(x / k).toFixed(1)} rgb(${last})`); start = x; last = c; } }
  out.push(`${(start / k).toFixed(1)}- rgb(${last})`); return out.join('\n   '); }
function ink(file, y0, y1, x0, x1, dark = 330) { const p = PNG.sync.read(readFileSync(file)); const k = p.width / 360; let lo = 1e9, hi = -1; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = (y * p.width + x) * 4; if (p.data[i] + p.data[i + 1] + p.data[i + 2] < dark) { lo = Math.min(lo, x); hi = Math.max(hi, x); } } return `${(lo / k).toFixed(1)}-${((hi + 1) / k).toFixed(1)} = ${((hi + 1 - lo) / k).toFixed(1)}`; }
const c = 'boy/dar/android-dar/calendar--overview-light.png', s = 'boy/dar/android-dar/segmented-control--overview-light.png';
console.log('takvim kutu', runs(c, 2330 + 100, 20, 520)); console.log('Day', ink(c, 2330 + 55, 2330 + 102, 90, 260)); console.log('Month', ink(c, 2330 + 55, 2330 + 102, 295, 460)); console.log('Year', ink(c, 2330 + 118, 2330 + 158, 60, 300));
console.log('practice kutu', runs(s, 1180 + 172, 20, 530)); console.log('Read', ink(s, 1180 + 170, 1180 + 215, 60, 260)); console.log('Listen', ink(s, 1180 + 172, 1180 + 212, 300, 480)); console.log('Speak', ink(s, 1180 + 232, 1180 + 280, 60, 300));
