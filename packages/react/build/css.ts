import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import postcss from 'postcss';
import { transform } from 'lightningcss';
import dsTokens from '@ds/tokens/postcss';

const require = createRequire(import.meta.url);
const srcDir = resolve(import.meta.dirname, '../src');
const outDir = resolve(import.meta.dirname, '../dist');

/** `@import` satırlarını elle birleştirir: hepsi yerel dosya ya da `@ds/tokens`'in derlenmiş CSS'i. */
function inline(css: string, base: string, seen: Set<string>, tokens?: string): string {
  return css.replace(/@import\s+['"]([^'"]+)['"];?/g, (_, spec: string) => {
    const path = spec.startsWith('.') ? resolve(base, spec) : (tokens ?? require.resolve(spec));
    if (seen.has(path)) return '';
    seen.add(path);
    return inline(readFileSync(path, 'utf8'), dirname(path), seen, tokens);
  });
}

/** Bütün bileşenlerin stili, tek dosya. `tokens`: başka bir markanın `tokens.css` dosyası. */
export async function buildStyles(tokens?: string): Promise<Uint8Array> {
  const entry = resolve(srcDir, 'styles.css');
  const raw = inline(readFileSync(entry, 'utf8'), srcDir, new Set([entry]), tokens);
  const result = await postcss([dsTokens()]).process(raw, { from: entry });
  // Hedef verilmezse Safari'nin istediği `-webkit-user-select` silinir ve basılan yazı seçilir. 18 onu ister, başka bir şeyi eskitmez.
  return transform({ filename: 'styles.css', code: Buffer.from(result.css), minify: true, sourceMap: false, targets: { safari: 18 << 16 } }).code;
}

if (import.meta.main) {
  const code = await buildStyles();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(resolve(outDir, 'styles.css'), code);
  console.log(`styles.css: ${(code.length / 1024).toFixed(1)} KB`);
}
