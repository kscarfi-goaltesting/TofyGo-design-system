// Figma'dan dönen kimlikleri `docs/figma/durum.json` dosyasına yazar.
//   node scripts/figma/kaydet.ts cizimler "ad kimlik, ad kimlik"
//   node scripts/figma/kaydet.ts bilesenler "Ad küme sayfa, …"
import { readFileSync, writeFileSync } from 'node:fs';
import { root } from './yuk.ts';

const file = new URL('docs/figma/durum.json', root);
const state = JSON.parse(readFileSync(file, 'utf8')) as Record<string, Record<string, unknown>>;
const [kind, list] = process.argv.slice(2) as [string, string];
const own = (state[kind] ??= {});
for (const [name, id, page] of list.split(',').map((entry) => entry.trim().split(/\s+/))) own[name!] = kind === 'bilesenler' ? { ...(own[name!] as object), id, sayfa: page } : id;
writeFileSync(file, `${JSON.stringify(state, null, 1)}\n`);
console.log(kind, Object.keys(own).length);
