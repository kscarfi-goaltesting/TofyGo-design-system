// Bir markanın çıktısında başka bir markanın izi var mı? Adı, yazı ailesi, rengi, çizimi ve dosyası aranır.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { draftMark } from './city.ts';
import type { Brand } from './read.ts';

const text = /\.(?:[cm]?js|[cm]?ts|css|json|md|txt|svg|html)$/;
/** Çizim yolu: SVG'de, JSON'da ve kodda aynı dizgidir. Kısa yollar (kare, daire) iki markada aynı olabilir. */
const path = /[Mm]-?[\d.][\d\s.,A-Za-z-]{58,}/g;
const files = (dir: string, skip: readonly string[] = []): string[] =>
  existsSync(dir)
    ? readdirSync(dir, { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? (skip.includes(entry.name) ? [] : files(join(dir, entry.name), skip)) : entry.isFile() ? [join(dir, entry.name)] : []))
    : [];
const hash = (file: string): string => createHash('sha256').update(readFileSync(file)).digest('hex');
/** Araçların kendisi yayımlanmaz; üretilen çıktı da kaynağın kopyasıdır. */
const own = (brand: Brand): string[] => files(brand.path('.'), ['tools', 'dist', 'node_modules']);

export interface Traces {
  words: string[];
  colors: string[];
  paths: Set<string>;
  files: Map<string, string>;
}

export function tracesOf(brand: Brand): Traces {
  const { json, character, fonts } = brand;
  const paths = new Set<string>();
  const binaries = new Map<string, string>();
  for (const file of own(brand)) {
    if (!text.test(file)) binaries.set(hash(file), file);
    else {
      const content = readFileSync(file, 'utf8');
      // Taslak çizimin biçimi komuttan gelir, markanın değildir.
      if (!content.startsWith(draftMark)) for (const [found] of content.matchAll(path)) paths.add(found);
    }
  }
  const colors = [...readFileSync(brand.path('tokens/color.json'), 'utf8').matchAll(/#[0-9a-f]{6}\b/gi)].map(([hex]) => hex.toLowerCase());
  return {
    words: [json.name, json.scope, `--${json.prefix}-`, ...(character ? [character.name] : []), ...new Set(fonts.faces.map(({ family }) => family))].map((word) => word.toLowerCase()),
    // Beyaz ve siyah kimsenin değildir.
    colors: [...new Set(colors)].filter((hex) => !['#ffffff', '#000000'].includes(hex)),
    paths,
    files: binaries,
  };
}

/** `dir` içinde bulunan izler: `dosya: iz`. */
export function leaks(dir: string, { words, colors, paths, files: binaries }: Traces): string[] {
  return files(dir).flatMap((file) => {
    const name = file.slice(dir.length + 1);
    if (!text.test(file)) return binaries.has(hash(file)) ? [`${name}: ${binaries.get(hash(file))}`] : [];
    const content = readFileSync(file, 'utf8');
    const small = content.toLowerCase();
    const drawing = [...content.matchAll(path)].find(([found]) => paths.has(found));
    return [
      ...words.filter((word) => small.includes(word)).map((word) => `${name}: "${word}"`),
      ...colors.filter((hex) => small.includes(hex)).map((hex) => `${name}: ${hex}`),
      ...(drawing ? [`${name}: çizim ${drawing[0].slice(0, 40)}…`] : []),
    ];
  });
}
