import type { Alias, AliasOptions, Plugin } from 'vite';
import { defaultBrand, readBrand } from '../../../packages/brand/build/read.ts';

/** Vite takma adları iki biçimde alır: nesne ya da liste. Sıra önemli olduğunda liste gerekir. */
export const aliasList = (alias: AliasOptions | undefined): Alias[] => (Array.isArray(alias) ? [...(alias as Alias[])] : Object.entries(alias ?? {}).map(([find, replacement]) => ({ find, replacement: String(replacement) })));

/**
 * Örnek ekranların ve hikâyelerin sözü varsayılan markanındır: "Tofy is waiting at the station."
 * Başka markanın derlemesinde uygulamanın, maskotun ve amblemin adı o markanınkiyle değişir; maskotu yoksa uygulamanın adı geçer.
 */
export function brandWords(id: string): Plugin {
  const from = readBrand(defaultBrand);
  const to = readBrand(id);
  const words: [RegExp, string][] = [
    [new RegExp(`\\b${from.json.name}\\b`, 'g'), to.json.name],
    ...(from.character ? [[new RegExp(`\\b${from.character.name}\\b`, 'g'), to.character?.name ?? to.json.name] as [RegExp, string]] : []),
    ...(from.emblem ? [[new RegExp(`(?<![-\\w])${from.emblem.name.en}(?=s?\\b(?!-))`, 'g'), to.emblem?.name.en ?? 'sign'] as [RegExp, string]] : []),
  ];
  return {
    name: 'ds-brand-words',
    enforce: 'pre',
    transform(code, file) {
      if (id === defaultBrand || !/\/apps\/docs(-native)?\/src\/.*\.tsx?(\?|$)/.test(file)) return null;
      return { code: words.reduce((text, [word, own]) => text.replace(word, own), code), map: null };
    },
  };
}
