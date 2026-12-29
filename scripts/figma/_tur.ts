import { readFileSync } from 'node:fs';
import { convert, type Node } from './agac.ts';
import { idOf } from './durum.ts';
import { outDir } from './yuk.ts';
for (const n of process.argv.slice(2)) {
  const { trees } = convert(JSON.parse(readFileSync(new URL(`${n}.json`, outDir), 'utf8')), idOf(n), undefined, true);
  trees.forEach((tree, i) => { const walk = (x: Node, p: string) => { if ('IACT'.includes(x.t) && x.k?.length) console.log(n, i, p, x.t, x.of, x.k.map((y) => y.t + y.n).join()); if (x.t === 'C' && i < 1) console.log(n, i, p, 'C', x.of); x.k?.forEach((y) => walk(y, `${p}/${y.n}`)); }; walk(tree, tree.n); });
}
