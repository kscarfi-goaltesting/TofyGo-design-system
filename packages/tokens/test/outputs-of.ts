import { readBrand } from '../../brand/build/read.ts';
import { buildCss } from '../build/css.ts';
import { buildNative } from '../build/js.ts';
import type { TokenTable } from '../build/load.ts';
import { buildFigma } from '../build/meta.ts';

/** Bir token tablosunun çıktıları, dosyaya yazılmadan. */
export const cssOf = (table: TokenTable): string => buildCss(table);
export const nativeOf = (table: TokenTable, brand?: string): string => buildNative(table, (brand === undefined ? defaults : readBrand(brand)).fonts.faces, {}).js;
export const figmaOf = (table: TokenTable) => buildFigma(table);
const defaults = readBrand((await import('../../brand/build/read.ts')).defaultBrand);
