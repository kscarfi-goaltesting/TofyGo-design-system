// İkonların Figma yükü. Kaynak `packages/icons`; önce `pnpm icons:build`.
//   node scripts/figma/ikonlar.ts
import * as icons from '../../packages/icons/generated/index.js';
import { iconCategories, iconMeta } from '../../packages/icons/generated/meta.js';
import type { IconData } from '../../packages/icons/src/types.ts';
import { writePayload } from './yuk.ts';

const data = icons as unknown as Record<string, IconData>;
const svg = ({ grid, paths }: IconData) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 ${grid} ${grid}">${paths.map((p) => `<path id="${p.tone ?? 'shape'}" d="${p.d}"${p.evenOdd ? ' fill-rule="evenodd" clip-rule="evenodd"' : ''} fill="#000"/>`).join('')}</svg>`;
const groups = iconCategories.map(({ id, label }) => ({
  label: label.tr,
  icons: iconMeta
    .filter((icon) => icon.category === id)
    .map((icon) => ({ name: `icon/${icon.name}`, svg: svg(data[icon.exportName]!), description: [icon.exportName, [...icon.tags.tr, ...icon.tags.en].join(', '), icon.childAllowed ? '' : 'Yalnızca yetişkin ekranında'].filter(Boolean).join('\n') })),
}));
const { files, bytes } = writePayload('ikonlar', ['ikonlar'], { page: 'İkonlar', groups });
console.log(`${groups.flatMap((g) => g.icons).length} ikon, ${Math.round(bytes / 1024)} KB\n${files.join('\n')}`);
