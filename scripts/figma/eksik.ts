// İçteki bileşenlerin kopya olabilmesi için gereken hâlleri bulur, `ek.json`a yazar. Son okunan ağaçlardan çalışır.
//   node scripts/figma/eksik.ts <Ad>…
import { readFileSync, writeFileSync } from 'node:fs';
import { convert } from './agac.ts';
import { idOf, knownIn } from './durum.ts';
import { outDir } from './yuk.ts';
const names = process.argv.slice(2);
const known = knownIn(Object.fromEntries(names.map((n) => [n, 1])));
const needs: Record<string, Set<string>> = {}, why = new Map<string, number>();
for (const n of names) {
  try {
    const { misses } = convert(JSON.parse(readFileSync(new URL(`${n}.json`, outDir), 'utf8')), idOf(n), known, true);
    for (const m of misses) { if (m.needs) (needs[m.of] ??= new Set()).add(m.needs); const k = `${n} < ${m.of}: ${m.why}`.slice(0, 150); why.set(k, (why.get(k) ?? 0) + 1); }
  } catch (e) { console.log(n, 'HATA', String(e).slice(0, 200)); }
}
const file = new URL('ek.json', import.meta.url);
const before = JSON.parse(readFileSync(file, 'utf8')) as Record<string, string[]>;
for (const [k, v] of Object.entries(needs)) before[k] = [...new Set([...(before[k] ?? []), ...v])].sort();
writeFileSync(file, `${JSON.stringify(before, null, 1)}\n`);
for (const [k, v] of Object.entries(needs)) console.log(k, v.size);
console.log('---'); for (const [k, v] of [...why].sort((a, b) => b[1] - a[1]).slice(0, 70)) console.log(v, k);
