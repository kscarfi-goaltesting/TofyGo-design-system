// icons:new ve icons:add için ortak parçalar: ad kuralı, seçenekler, listeye kayıt.
import { parseArgs } from 'node:util';
import { iconMotions } from '../../src/motion.ts';
import type { IconMotionName } from '../../src/types.ts';
import type { Entry, Manifest } from './icons.ts';

export function fail(message: string): never {
  console.error(`Olmadı: ${message}`);
  process.exit(1);
}

/** `PawTrail`, `pawTrail` ve `paw-trail` aynı addır. */
export const kebab = (name: string): string =>
  name
    .replace(/Icon$/, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase();

export function checkName(name: string | undefined, manifest: Manifest, usage: string): string {
  if (!name) fail(`ad yaz.\nKullanım: ${usage}`);
  const id = kebab(name);
  if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(id)) fail(`"${name}" uygun değil. Ad İngilizce, küçük harfli ve tireli olur: paw-trail`);
  if (manifest.icons.some((i) => i.name === id)) fail(`"${id}" zaten var.`);
  return id;
}

export const options = {
  kategori: { type: 'string', default: 'action' },
  tr: { type: 'string', default: '' },
  en: { type: 'string', default: '' },
  hareket: { type: 'string' },
  yetiskin: { type: 'boolean', default: false },
  svg: { type: 'boolean', default: false },
} as const;

export const readArgs = () => parseArgs({ allowPositionals: true, options });

type Values = ReturnType<typeof readArgs>['values'];

const words = (text: string) => text.split(',').map((w) => w.trim()).filter(Boolean);

/** Seçeneklerden liste kaydı kurar. Arama kelimesi verilmezse TODO yazar; denetleyici bunu hata sayar. */
export function entryFrom(values: Values, manifest: Manifest, base: Pick<Entry, 'name' | 'source' | 'solarId'>): Entry {
  const category = values.kategori;
  if (!manifest.categories.some((c) => c.id === category))
    fail(`"${category}" diye bir kategori yok. Olanlar: ${manifest.categories.map((c) => c.id).join(', ')}`);
  if (values.hareket && !(values.hareket in iconMotions))
    fail(`"${values.hareket}" diye bir hareket yok. Olanlar: ${Object.keys(iconMotions).join(', ')}`);
  const tags = { tr: words(values.tr), en: words(values.en) };
  return {
    ...base,
    category,
    tags: { tr: tags.tr.length ? tags.tr : ['TODO'], en: tags.en.length ? tags.en : ['TODO'] },
    ...(values.hareket && { motion: values.hareket as IconMotionName }),
    childAllowed: !values.yetiskin,
  };
}
