import { readFileSync } from 'node:fs';
import { convert } from './agac.ts';
import { idOf } from './durum.ts';
import { layout } from './yerlesim.ts';
import { outDir } from './yuk.ts';
const full = process.argv.includes('--tam');
let clean = 0;
for (const n of process.argv.slice(2).filter((x) => !x.startsWith('--'))) {
  try {
    const { trees, problems } = convert(JSON.parse(readFileSync(new URL(`${n}.json`, outDir), 'utf8')), idOf(n), undefined, true);
    const all = trees.map((t) => { const spots: never[] = []; const off = layout(t, spots); return [...off, ...spots]; });
    const loose = new Map<string, number>(); for (const x of problems) if (x.what.startsWith('serbest')) loose.set(x.what.slice(18), (loose.get(x.what.slice(18)) ?? 0) + 1);
    if (loose.size) console.log(`~ ${n}: ${[...loose].slice(0, 5).map(([k, c]) => `${k} (${c})`).join(' ; ')}`);
    const seen = new Map<string, number>(); let first = '';
    all.flat().forEach(({ path, dw, dh, dx, dy }) => { const k = dx === undefined ? `${path} ${dw}×${dh}` : `${path} yer ${dx},${dy}`; seen.set(k, (seen.get(k) ?? 0) + 1); });
    const roots = all.filter((o, i) => o.some(({ path }) => path === trees[i]!.n)).length;
    if (!seen.size) { clean++; continue; }
    console.log(`${n}: ${all.filter((o) => o.length).length}/${trees.length} hâl, kökü farklı ${roots} | ${[...seen].slice(0, full ? 40 : 4).map(([k, c]) => `${k} (${c})`).join(' ; ')}`);
  } catch (e) { console.log(n, 'HATA', String(e).slice(0, 160)); }
}
console.log('temiz', clean);
