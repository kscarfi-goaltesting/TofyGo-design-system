import { brand } from '@ds/brand';

declare const process: { env: Record<string, string | undefined> };
declare const __dirname: string;

/** Seçili markanın klasörü. Markalar depo dışında da durabilir (`DS_BRANDS`). */
export const brandFolder = `${process.env['DS_BRANDS'] ?? `${__dirname}/../../../brands`}/${brand.id}`;
