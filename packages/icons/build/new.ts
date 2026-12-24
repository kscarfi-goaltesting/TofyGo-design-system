// Yeni ikon şablonu açar.
// pnpm icons:new paw-trail --kategori travel --tr "pati izi, yol" --en "paw trail, path" [--hareket select] [--yetiskin]
// pnpm icons:new paw-trail --svg    tarif yerine boş bir SVG açar; Figma'da çizip üzerine yaz
import { mkdirSync, writeFileSync } from 'node:fs';
import { write } from './generate.ts';
import { checkName, entryFrom, readArgs } from './lib/entry.ts';
import { exportNameOf, readManifest, root, writeManifest } from './lib/icons.ts';
import { searchSolar } from './lib/solar.ts';

const recipe = `import { circle, defineIcon, squircle } from '../build/lib/recipe.ts';

// Ne anlatıyor? Bir cümleyle yaz.
// Izgara 24 × 24. Kenar payı 2, en ince çizgi 2 (temel işarette 3), en dar boşluk 1,5 birim.
// Parçalar: rect, squircle, circle, ellipse, polygon, stroke, arcStroke, ring, paw, stamp, path('M…').
// Hazır çizimden başlamak için: solar('bell'), brand('listen'). "Kapalı" hâli için: slash([...]).
export default defineIcon({
  layers: [{ add: squircle(2, 2, 20, 20), cut: circle(12, 12, 4) }],
});
`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
  <!-- Izgara 24 × 24. Kenar payı 2, en ince çizgi 2, en dar boşluk 1,5 birim. -->
  <!-- Yalnızca dolu <path>. Çizgiyi (stroke) dışa aktarmadan önce dolu biçime çevir. -->
  <path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 6a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z"/>
</svg>
`;

const { values, positionals } = readArgs();
const manifest = readManifest();
const name = checkName(positionals[0], manifest, 'pnpm icons:new paw-trail --kategori travel --tr "pati izi" --en "paw trail"');
const entry = entryFrom(values, manifest, { name, source: 'new' });

const file = values.svg ? `source/new/${name}.svg` : `recipes/${name}.ts`;
mkdirSync(new URL(values.svg ? 'source/new/' : 'recipes/', root), { recursive: true });
writeFileSync(new URL(file, root), values.svg ? svg : recipe, { flag: 'wx' });
writeManifest({ ...manifest, icons: [...manifest.icons, entry] });
await write();

const similar = searchSolar(name.split('-')).slice(0, 12);
console.log(`Şablon açıldı: packages/icons/${file}
${similar.length ? `Solar'da benzer adlar var, önce onlara bak: ${similar.join(', ')}\n` : ''}
Sırada:
  1. Çizimi yap.${entry.tags.tr[0] === 'TODO' ? ' Arama kelimelerini source/icons.json içine yaz.' : ''}
  2. pnpm icons:check ${name}   kuralları denetler, sheets/${name}.png basar. Aç ve bak.
  3. pnpm icons:build           paketi üretir.
Kullanım: import { ${exportNameOf(name)} } from '@tofygo/icons'`);
