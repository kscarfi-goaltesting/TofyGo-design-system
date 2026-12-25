import { readFileSync } from 'node:fs';
import { familiesOf } from '../../brand/build/art.ts';
import { draftMark } from '../../brand/build/city.ts';
import type { Brand } from '../../brand/build/read.ts';

/** Markanın SVG çizimleri ve telefon resimleri. Aynı dosyayı kullanan adlar bir kez sayılır. */
export const drawingsOf = (brand: Brand) =>
  familiesOf(brand)
    .filter(({ pixels }) => !pixels)
    .flatMap(({ name: family, from, names, files, webOnly }) =>
      [...new Set(names.map((name) => files?.[name] ?? name))].map((name) => ({
        family,
        name: `${family}/${name}`,
        svg: readFileSync(brand.path(from, `${name}.svg`), 'utf8').replace(draftMark, ''),
        ...(!webOnly && { webp: readFileSync(brand.path(from, `${name}.webp`)) }),
      })),
    );
