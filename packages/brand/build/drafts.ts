// Taslak çizimler: komutun yazdığı dosyalar ve özetleri, `brands/<ad>/drafts.json`. Dosya hâlâ bu özetteyse taslaktır; renk, font ya da ad
// değişince yeniden çizilir. Çizer üstüne kendi dosyasını koyunca özet tutmaz, komut ona bir daha dokunmaz.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { draftMark } from './city.ts';
import type { Brand } from './read.ts';

export const draftFile = 'drafts.json';
export interface Drafts {
  /** Taslaklar çizilirken markanın görünüşü: adı, rengi, köşesi, fontu ve amblemi */
  look: string;
  files: Record<string, string>;
}

export const digest = (content: string | Uint8Array): string => createHash('sha256').update(content).digest('hex');

/** Çizimin baktığı her şeyin özeti. Biri değişince taslaklar eskir. */
export function lookMark(brand: Brand): string {
  const { json, fonts, emblem } = brand;
  const files = ['tokens/color.json', 'tokens/shape.json', 'tokens/type.json'].map((file) => (brand.has(file) ? readFileSync(brand.path(file), 'utf8') : ''));
  return digest(JSON.stringify([json.name, json.prefix, fonts.faces, emblem?.base, emblem?.segments, emblem?.box, ...files]));
}

export const readDrafts = (brand: Brand): Drafts | undefined => (brand.has(draftFile) ? (JSON.parse(readFileSync(brand.path(draftFile), 'utf8')) as Drafts) : undefined);

/** Dosya komutun bıraktığı gibi mi duruyor? */
export function isDraft(brand: Brand, path: string, drafts = readDrafts(brand)): boolean {
  if (!brand.has(path)) return false;
  const content = readFileSync(brand.path(path));
  return drafts?.files[path] === digest(content) || content.toString('utf8', 0, Buffer.byteLength(draftMark)) === draftMark;
}

/** Eski görünüşte kalan taslaklar: renk değişmiş, logo ve simge değişmemiştir. */
export function staleDrafts(brand: Brand): string[] {
  const drafts = readDrafts(brand);
  return drafts && drafts.look !== lookMark(brand) ? Object.keys(drafts.files).filter((path) => isDraft(brand, path, drafts)) : [];
}
