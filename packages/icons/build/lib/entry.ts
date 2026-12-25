// İkon komutlarının ortak parçaları: ad kuralı, seçenekler, marka, listeye kayıt.
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { brandIds, readBrand, type Brand } from '../../../brand/build/read.ts';
import { iconMotions } from '../../src/motion.ts';
import type { IconMotionName } from '../../src/types.ts';
import type { Entry, Manifest } from './icons.ts';

export function fail(message: string): never {
  console.error(`Olmadı: ${message}`);
  process.exit(1);
}

/** Komutun hatası tek satırdır: yazan kişi yığın izinden bir şey öğrenmez. */
export const guard = <T>(work: Promise<T>): Promise<T> => work.catch((error: Error) => fail(error.message));

/** `--help`: betiğin başındaki açıklamayı yazar. */
export function help(url: string): void {
  if (!process.argv.slice(2).some((arg) => arg === '--help' || arg === '-h')) return;
  const lines = readFileSync(new URL(url), 'utf8').split('\n');
  console.log(lines.slice(0, lines.findIndex((line) => !line.startsWith('//'))).map((line) => line.slice(3)).join('\n'));
  process.exit(0);
}

/** Bilinmeyen seçenekte Node'un yığın izi yerine tek satır. */
export function tryArgs<T>(read: () => T): T {
  try {
    return read();
  } catch (error) {
    return fail(`${(error as Error).message.split('.')[0]}. Yardım için --help yaz.`);
  }
}

/** Komuta adı yazılan marka. */
export function brandOf(id: string): Brand {
  const ids = brandIds();
  return ids.includes(id) ? readBrand(id) : fail(`"${id}" diye bir marka yok. Olanlar: ${ids.join(', ')}`);
}

/** `EmblemTrail`, `emblemTrail` ve `emblem-trail` aynı addır. */
export const kebab = (name: string): string =>
  name
    .replace(/Icon$/, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase();

export function checkName(name: string | undefined, manifest: Manifest, usage: string): string {
  if (!name) fail(`ad yaz.\nKullanım: ${usage}`);
  const id = kebab(name);
  if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(id)) fail(`"${name}" uygun değil. Ad İngilizce, küçük harfli ve tireli olur: emblem-trail`);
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

export const readArgs = () => tryArgs(() => parseArgs({ allowPositionals: true, options }));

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
