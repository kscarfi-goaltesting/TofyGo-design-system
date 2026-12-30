// Figma'nın yerleşimini hesaplar, tarayıcının ölçtüğüyle karşılaştırır: node scripts/figma/fark.ts <Ad>… [--tam]
import { readFileSync } from 'node:fs';
import { convert } from './agac.ts';
import { idOf } from './durum.ts';
import { layout } from './yerlesim.ts';
import { outDir } from './yuk.ts';

type Off = ReturnType<typeof layout>[number];
const most = process.argv.includes('--tam') ? 40 : 4;
let clean = 0;
for (const name of process.argv.slice(2).filter((each) => !each.startsWith('--'))) {
  const { trees } = convert(JSON.parse(readFileSync(new URL(`${name}.json`, outDir), 'utf8')), idOf(name), undefined, true);
  const all = trees.map((tree) => {
    const spots: Off[] = [];
    return [...layout(tree, spots), ...spots];
  });
  const seen = new Map<string, number>();
  for (const { path, dw, dh, dx, dy } of all.flat()) {
    const key = dx === undefined ? `${path} ${dw}×${dh}` : `${path} yer ${dx},${dy}`;
    seen.set(key, (seen.get(key) ?? 0) + 1);
  }
  if (!seen.size) clean++;
  else console.log(`${name}: ${all.filter((each) => each.length).length}/${trees.length} hâl | ${[...seen].slice(0, most).map(([key, count]) => `${key} (${count})`).join(' ; ')}`);
}
console.log(`temiz ${clean}`);
