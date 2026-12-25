// `icons:new` ile açılan boş çizimler. Denetleyici, içine dokunulmamış olanı hata sayar.
import { existsSync, readFileSync } from 'node:fs';
import { root, type Entry } from './icons.ts';

export const recipe = `import { circle, defineIcon, squircle } from '../build/lib/recipe.ts';

// Ne anlatıyor? Bir cümleyle yaz.
// Izgara 24 × 24. Kenar payı 2, en ince çizgi 2 (temel işarette 3), en dar boşluk 1,5 birim.
// Parçalar: rect, squircle, circle, ellipse, polygon, stroke, arcStroke, ring, stamp, path('M…').
// Hazır çizimden başlamak için: solar('bell'). "Kapalı" hâli için: slash([...]).
// Markanın amblemi ya da kendi ikonu gerekiyorsa işlev ver: defineIcon(({ emblem, drawnPart }) => ({ layers: [...] })).
export default defineIcon({
  layers: [{ add: squircle(2, 2, 20, 20), cut: circle(12, 12, 4) }],
});
`;

export const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
  <!-- Izgara 24 × 24. Kenar payı 2, en ince çizgi 2, en dar boşluk 1,5 birim. -->
  <!-- Yalnızca dolu <path>. Çizgiyi (stroke) dışa aktarmadan önce dolu biçime çevir. -->
  <path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 6a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z"/>
</svg>
`;

const drawing = (text: string) => text.replace(/^\s*(?:\/\/|<!--).*$/gm, '').replace(/\s+/g, '');

/** Çizim hâlâ şablonun kendisi mi. Yalnızca açıklaması değişen dosya da şablondur. */
export function untouched({ source, name }: Entry): boolean {
  if (source !== 'new') return false;
  return ([[`recipes/${name}.ts`, recipe], [`source/new/${name}.svg`, svg]] as const).some(([path, blank]) => {
    const file = new URL(path, root);
    return existsSync(file) && drawing(readFileSync(file, 'utf8')) === drawing(blank);
  });
}
