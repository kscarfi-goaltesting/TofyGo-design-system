// Koddaki görünüş prop'larından Figma kümesinde karşılığı olmayanları yazar.
//   node scripts/figma/proplar.ts
import { readFileSync, readdirSync } from 'node:fs';
import { readApi } from '../lib/api.ts';
import { outDir } from './yuk.ts';

const api = readApi();
/** Görünüşü olmayan prop'lar: kimlik ve yalnızca okunan ad. Olay ve `name` de sorulur: ChildRow'da ikisi de görünür. */
const silent = /^(id$|className|style|testID|ref$|messages|accessibilityLabel|default[A-Z]|locale|on(Change|Focus|Blur|KeyDown|Submit|End|ChangeEnd)$)/;
let missing = 0;
for (const file of readdirSync(outDir).filter((x) => /^[A-Z][A-Za-z]+\.json$/.test(x)).sort()) {
  const name = file.slice(0, -5);
  const { spec, combos } = JSON.parse(readFileSync(new URL(file, outDir), 'utf8')) as { spec: Record<string, Record<string, unknown>>; combos: Record<string, unknown>[] };
  const have = new Set([...['axes', 'text', 'icons', 'slots', 'arts'].flatMap((key) => Object.keys(spec[key] ?? {})), ...Object.keys(combos[0]!)].map((key) => key.replace(/ .*/, '')));
  const lost = (api[name]?.parts[0]?.props ?? []).filter((prop) => prop.only !== 'native' && !silent.test(prop.name) && !have.has(prop.name));
  const cut = (api[name]?.parts[0]?.props ?? []).flatMap((prop) => {
    const drawn = spec.axes?.[prop.name] as unknown[] | undefined;
    const all = prop.values?.filter((value) => /^'.*'$|^-?[\d.]+$/.test(value)) ?? [];
    return drawn && all.length > drawn.length ? [`${prop.name} ${drawn.length}/${all.length}`] : [];
  });
  missing += lost.length + cut.length;
  if (lost.length || cut.length) console.log(`${name}: ${[...lost.map((prop) => `${prop.name}:${(prop.values?.join('|') ?? prop.type).slice(0, 34)}`), ...cut].join(' · ')}`);
}
console.log(`eksik ${missing}`);
