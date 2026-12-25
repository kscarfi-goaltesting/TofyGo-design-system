// Temiz kopyada üretilmiş hiçbir dosya yoktur: `pnpm install` önce üreticiyi koşturur. Üretici kendi çıktısını okursa
// kurulum yalnızca başka makinede düşer; burada her şey bir kez üretilmiş olduğu için görünmez.
import { deepEqual, ok } from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, relative, resolve } from 'node:path';
import { test } from 'node:test';
import { root } from '../build/read.ts';

/** Çalışırken okunan içe aktarmalar. `import type` derlemede silinir, sayılmaz. */
const importsOf = (file: string): string[] =>
  [...readFileSync(file, 'utf8').matchAll(/^(?:import|export)\s+(?!type\b)(?:[^'";]*?\sfrom\s+)?'([^']+)'/gm)].map((match) => match[1]!);

const resolveFrom = (file: string, path: string): string | undefined => {
  if (path.startsWith('.')) return resolve(dirname(file), path);
  if (!path.startsWith('@ds/')) return undefined;
  try {
    return createRequire(file).resolve(path);
  } catch (error) {
    // Paket yalnızca `import` ile açılıyorsa yolu hata iletisinden değil, paketin kendi kaydından okunur.
    const [, name = '', sub = ''] = /^@ds\/([\w-]+)(.*)$/.exec(path) ?? [];
    const { exports } = JSON.parse(readFileSync(join(root, 'packages', name, 'package.json'), 'utf8')) as { exports: Record<string, string | Record<string, string>> };
    const entry = exports[`.${sub}`];
    const target = typeof entry === 'string' ? entry : (entry?.['import'] ?? entry?.['default']);
    if (!target) throw error;
    return join(root, 'packages', name, target);
  }
};

const isGenerated = (file: string): boolean => /\/(generated|dist)\//.test(relative(root, file));

/** Girişten başlayıp okunan bütün dosyalar, her biri oraya gelen yolla. */
function graph(entry: string): Map<string, string[]> {
  const seen = new Map<string, string[]>();
  const visit = (file: string, path: string[]): void => {
    if (seen.has(file)) return;
    const here = [...path, relative(root, file)];
    seen.set(file, here);
    if (isGenerated(file) || !/\.[cm]?[jt]sx?$/.test(file) || !existsSync(file)) return;
    for (const next of importsOf(file)) {
      const target = resolveFrom(file, next);
      if (target) visit(target, here);
    }
  };
  visit(entry, []);
  return seen;
}

test('marka üreticisi üretilmiş dosya okumaz', () => {
  const files = graph(join(root, 'packages/brand/build/cli.ts'));
  ok(files.size > 15, `zincir izlenemedi: ${files.size} dosya`);
  deepEqual([...files].filter(([file]) => isGenerated(file)).map(([, path]) => path.join(' → ')), []);
});
