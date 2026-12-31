// Aynı varyantın hâlleri (hover, pressed, focus…) aynı yapıda mı? Yalnız durumu değişen kutunun yönü, ölçü biçimi, akıştaki yeri ve sırası aynı kalmalıdır.
//   node scripts/figma/haller.ts [Ad …]      → `dist-figma/` okumalarından; ad verilmezse hepsi
// Fark varsa durum değişince parçalar kayar ya da kutu içeriğiyle uzamaz.
import { readdirSync, readFileSync } from 'node:fs';
import { convert, type Node } from './agac.ts';
import { idOf, knownIn, state as ledger } from './durum.ts';
import { outDir } from './yuk.ts';

const known = knownIn(ledger.bilesenler);
const names = process.argv.slice(2);
const all = names.length ? names : readdirSync(outDir).filter((file) => /^[A-Z][A-Za-z]+\.json$/.test(file)).map((file) => file.slice(0, -5));
type Row = [path: string, lay: string, sh: string, sv: string, flow: string];
const rows = (node: Node, path = '', list: Row[] = []): Row[] => {
  list.push([path, node.lay ?? '-', node.sh ?? '-', node.sv ?? '-', node.abs ? 'serbest' : 'akış']);
  if (node.t === 'C') return list;
  const seen = new Map<string, number>();
  for (const kid of node.k ?? []) {
    const n = (seen.get(kid.n) ?? 0) + 1;
    seen.set(kid.n, n);
    rows(kid, `${path}/${kid.n}${n > 1 ? `#${n}` : ''}`, list);
  }
  return list;
};
let bad = 0;
for (const name of all) {
  const shot = JSON.parse(readFileSync(new URL(`${name}.json`, outDir), 'utf8')) as Parameters<typeof convert>[0];
  if (!shot.combos.some(({ state }) => state === 'default')) continue;
  const { trees } = convert(shot, idOf(name), known);
  const rest = (combo: object) => JSON.stringify(Object.entries(combo).filter(([key]) => key !== 'state').sort());
  const still = new Map(shot.combos.flatMap((combo, i) => (combo.state === 'default' ? [[rest(combo), rows(trees[i]!)] as const] : [])));
  const found = new Map<string, number>();
  let count = 0;
  shot.combos.forEach((combo, i) => {
    const base = still.get(rest(combo));
    if (!base || combo.state === 'default') return;
    const mine = rows(trees[i]!);
    const at = new Map(base.map((row) => [row[0], row]));
    const both = mine.filter(([path]) => at.has(path));
    const order = base.filter(([path]) => mine.some((row) => row[0] === path));
    const moved = both.findIndex(([path], j) => path !== order[j]![0]);
    const changed = both.find((row) => at.get(row[0])!.some((value, j) => value !== row[j]));
    if (moved < 0 && !changed) return;
    count++;
    const what = `${String(combo.state)} ${moved >= 0 ? `sıra ${both[moved]![0]}` : `${changed![0] || 'kök'} ${changed!.map((value, j) => [at.get(changed![0])![j], value]).filter(([a, b]) => a !== b).map((x) => x.join('→')).join(' ')}`}`;
    found.set(what, (found.get(what) ?? 0) + 1);
  });
  if (count) {
    bad += count;
    console.log(`✗ ${name} ${count} | ${[...found].slice(0, 4).map(([what, n]) => `${what} (${n})`).join(' ; ')}`);
  }
}
console.log(bad ? `${bad} hâl durağan hâlinden farklı kurulu` : '✓ Bütün hâller aynı yapıda');
process.exitCode = bad ? 1 : 0;
