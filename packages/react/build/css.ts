import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import postcss from 'postcss';
import { transform } from 'lightningcss';
import tofygoTokens from '@tofygo/tokens/postcss';

const require = createRequire(import.meta.url);
const srcDir = resolve(dirname(new URL(import.meta.url).pathname), '../src');
const outDir = resolve(dirname(new URL(import.meta.url).pathname), '../dist');

/** `@import` satırlarını elle birleştirir: hepsi yerel dosya ya da `@tofygo/tokens`'in derlenmiş CSS'i. */
function inline(css: string, base: string, seen: Set<string>): string {
  return css.replace(/@import\s+['"]([^'"]+)['"];?/g, (_, spec: string) => {
    const path = spec.startsWith('.') ? resolve(base, spec) : require.resolve(spec);
    if (seen.has(path)) return '';
    seen.add(path);
    const text = readFileSync(path, 'utf8');
    return inline(text, dirname(path), seen);
  });
}

const entry = resolve(srcDir, 'styles.css');
const raw = inline(readFileSync(entry, 'utf8'), srcDir, new Set([entry]));
const result = await postcss([tofygoTokens()]).process(raw, { from: entry });
const { code } = transform({ filename: 'styles.css', code: Buffer.from(result.css), minify: true, sourceMap: false });
mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, 'styles.css'), code);
console.log(`styles.css: ${(code.length / 1024).toFixed(1)} KB`);
