// Yeni ikon şablonu açar.
// pnpm icons:new paw-trail --kategori travel --tr "pati izi, yol" --en "paw trail, path" [--hareket select] [--yetiskin]
// pnpm icons:new paw-trail --svg    tarif yerine boş bir SVG açar; Figma'da çizip üzerine yaz
import { mkdirSync, writeFileSync } from 'node:fs';
import { write } from './generate.ts';
import { checkName, entryFrom, guard, help, readArgs } from './lib/entry.ts';
import { exportNameOf, readManifest, root, writeManifest } from './lib/icons.ts';
import { searchSolar } from './lib/solar.ts';
import { recipe, svg } from './lib/template.ts';

help(import.meta.url);
const { values, positionals } = readArgs();
const manifest = readManifest();
const name = checkName(positionals[0], manifest, 'pnpm icons:new paw-trail --kategori travel --tr "pati izi" --en "paw trail"');
const entry = entryFrom(values, manifest, { name, source: 'new' });

const file = values.svg ? `source/new/${name}.svg` : `recipes/${name}.ts`;
mkdirSync(new URL(values.svg ? 'source/new/' : 'recipes/', root), { recursive: true });
writeFileSync(new URL(file, root), values.svg ? svg : recipe, { flag: 'wx' });
writeManifest({ ...manifest, icons: [...manifest.icons, entry] });
await guard(write());

const similar = searchSolar(name.split('-')).slice(0, 12);
console.log(`Şablon açıldı: packages/icons/${file}
${similar.length ? `Solar'da benzer adlar var, önce onlara bak: ${similar.join(', ')}\n` : ''}
Sırada:
  1. Çizimi yap.${entry.tags.tr[0] === 'TODO' ? ' Arama kelimelerini source/icons.json içine yaz.' : ''}
  2. pnpm icons:check ${name}   kuralları denetler, sheets/${name}.png basar. Aç ve bak.
  3. pnpm icons:build           paketi üretir.
Kullanım: import { ${exportNameOf(name)} } from '@tofygo/icons'`);
