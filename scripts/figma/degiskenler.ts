// Token'ların Figma yükü. Kaynak `packages/tokens/dist/figma.json`; önce `pnpm --filter @ds/tokens build`.
//   node scripts/figma/degiskenler.ts
import { readFileSync } from 'node:fs';
import { defaultBrand, readBrand } from '../../packages/brand/build/read.ts';
import type { FigmaFile } from '../../packages/tokens/build/meta.ts';
import { root, writePayload } from './yuk.ts';

const { prefix } = readBrand(defaultBrand).json;
const source = JSON.parse(readFileSync(new URL('packages/tokens/dist/figma.json', root), 'utf8')) as FigmaFile;
// Geliştirici yayımlanan paketi kullanır: oradaki önek markanındır.
for (const { variables } of source.collections) for (const variable of variables) variable.code.WEB = variable.code.WEB.replace('var(--ds-', `var(--${prefix}-`);
const { files, bytes } = writePayload('degiskenler', ['degiskenler'], { collections: source.collections, textStyles: source.textStyles });
console.log(`${source.collections.reduce((sum, c) => sum + c.variables.length, 0)} değişken, ${source.textStyles.length} yazı stili, ${Math.round(bytes / 1024)} KB\n${files.join('\n')}`);
