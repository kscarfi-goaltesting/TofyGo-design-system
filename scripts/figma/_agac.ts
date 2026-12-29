import { readFileSync } from 'node:fs';
import { convert } from './agac.ts';
import { idOf } from './durum.ts';
import { outDir } from './yuk.ts';
const [n, i = '0'] = process.argv.slice(2);
const shot = JSON.parse(readFileSync(new URL(`${n}.json`, outDir), 'utf8'));
const { trees } = convert(shot, idOf(n!), undefined, true);
const show = (x: any, d = 0) => {
  const { t, n: name, b, k, text, fill, style, stroke, slots, ...rest } = x;
  console.log(`${'  '.repeat(d)}${t} ${name} [${b.map((v: number) => +v.toFixed(1))}] ${text ? JSON.stringify(text).slice(0, 30) : ''} ${JSON.stringify(rest, (_, v) => (Array.isArray(v) && typeof v[1] === 'string' && v.length === 2 && typeof v[0] === 'number' ? +v[0].toFixed(2) : v)).slice(0, 230)}`);
  k?.forEach((y: any) => show(y, d + 1));
};
console.log(JSON.stringify(shot.combos[+i]));
show(trees[+i]);
