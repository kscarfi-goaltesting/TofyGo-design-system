// Üretilen dosyaları yazar. Değişmeyen dosyaya dokunmaz, karşılığı kalmayanı siler.
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { brandsDir, defaultBrand, root } from './read.ts';

/** Yol → içerik. `copy` verilen dosya olduğu gibi kopyalanır. */
export type Files = Map<string, Content>;

export type Pkg = 'brand' | 'art' | 'motion' | 'player' | 'icons' | 'tokens';

/** Markanın o pakete yazdığı klasör. Varsayılan marka paketin içindedir, öbürleri kendi klasöründedir. */
export const outputOf = (brand: string, pkg: Pkg): string =>
  brand === defaultBrand ? join(root, 'packages', pkg, pkg === 'tokens' ? 'dist' : 'generated') : join(brandsDir, brand, 'dist', pkg);

type Content = string | Uint8Array | { copy: string };
/** Buffer'ın da `copy` diye bir işlevi var: yol, dizgi olandır. */
const isCopy = (content: Content): content is { copy: string } => typeof content === 'object' && typeof (content as { copy?: unknown }).copy === 'string';

const same = (target: string, content: Content): boolean => {
  if (!existsSync(target)) return false;
  const bytes = isCopy(content) ? readFileSync(content.copy) : Buffer.from(content as string);
  return statSync(target).size === bytes.length && readFileSync(target).equals(bytes);
};

/** Önce geçici dosyaya yazar, sonra adını değiştirir: aynı anda okuyan bir araç yarım dosya görmez. */
export function writeFiles(dir: string, files: Files): number {
  let changed = 0;
  const kept = new Set<string>();
  for (const [name, content] of files) {
    const target = join(dir, name);
    kept.add(target);
    if (same(target, content)) continue;
    changed += 1;
    mkdirSync(dirname(target), { recursive: true });
    const temp = `${target}.${process.pid}.tmp`;
    if (isCopy(content)) copyFileSync(content.copy, temp);
    else writeFileSync(temp, content);
    renameSync(temp, target);
  }
  if (existsSync(dir))
    for (const entry of readdirSync(dir, { recursive: true, withFileTypes: true })) {
      const file = join(entry.parentPath, entry.name);
      if (!entry.isFile() || kept.has(file) || /\.\d+\.tmp$/.test(file)) continue;
      rmSync(file);
      changed += 1;
    }
  return changed;
}

export const header = (from: string): string => `// Üretilen dosya, elle değiştirilmez. Kaynak: ${from}, komut: pnpm marka\n`;
export const short = (path: string): string => relative(root, path);

export const quote = (text: string): string => `'${text.replaceAll('\\', '\\\\').replaceAll("'", "\\'").replaceAll('\n', '\\n')}'`;
export const key = (name: string): string => (/^[A-Za-z_$][\w$]*$/.test(name) ? name : quote(name));
/** Değeri okunur JavaScript olarak yazar. */
export function literal(value: unknown, indent = ''): string {
  if (typeof value === 'string') return quote(value);
  if (Array.isArray(value)) return value.every((item) => typeof item !== 'object') ? `[${value.map((item) => literal(item)).join(', ')}]` : `[\n${value.map((item) => `${indent}  ${literal(item, `${indent}  `)},\n`).join('')}${indent}]`;
  if (typeof value === 'object' && value !== null)
    return `{\n${Object.entries(value)
      .filter(([, item]) => item !== undefined)
      .map(([name, item]) => `${indent}  ${key(name)}: ${literal(item, `${indent}  `)},\n`)
      .join('')}${indent}}`;
  return String(value);
}
export const camel = (name: string): string => name.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());
