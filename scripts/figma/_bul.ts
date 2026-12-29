import { readFileSync } from 'node:fs';
import { convert, type Node } from './agac.ts';
import { idOf } from './durum.ts';
import { outDir } from './yuk.ts';
const [n, i, word] = process.argv.slice(2);
const { trees } = convert(JSON.parse(readFileSync(new URL(`${n}.json`, outDir), 'utf8')), idOf(n!), undefined, true);
const walk = (x: Node, p: string) => { if (p.includes(word!)) { const { k, b, ...rest } = x; console.log(p, JSON.stringify(b), JSON.stringify(rest).slice(0, 420)); } x.k?.forEach((y) => walk(y, `${p}/${y.n}`)); };
walk(trees[Number(i)]!, trees[Number(i)]!.n);
