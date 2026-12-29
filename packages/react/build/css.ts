import assert from 'node:assert/strict';
import { globSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import postcss from 'postcss';
import { transform } from 'lightningcss';
import dsTokens from '@ds/tokens/postcss';
import { squeeze } from './squeeze.ts';

const require = createRequire(import.meta.url);
const srcDir = resolve(import.meta.dirname, '../src');
const outDir = resolve(import.meta.dirname, '../dist');
const packages = resolve(import.meta.dirname, '../..');

/** `@import` satırlarını elle birleştirir: hepsi yerel dosya ya da `@ds/tokens`'in derlenmiş CSS'i. */
function inline(css: string, base: string, seen: Set<string>, tokens?: string): string {
  return css.replace(/@import\s+['"]([^'"]+)['"];?/g, (_, spec: string) => {
    const path = spec.startsWith('.') ? resolve(base, spec) : (tokens ?? require.resolve(spec));
    if (seen.has(path)) return '';
    seen.add(path);
    return inline(readFileSync(path, 'utf8'), dirname(path), seen, tokens);
  });
}

/** Paketlerin kodu, denemeler olmadan. Orada geçen ad kısalmaz. */
const codeOf = () =>
  globSync('{react,core,icons,art,motion,player,brand}/src/**/*.{ts,tsx}', { cwd: packages })
    .filter((file) => !file.includes('.test.'))
    .map((file) => readFileSync(resolve(packages, file), 'utf8'))
    .join('\n');

/** Kodun `style` ile verdiği `--_ad`'lar; şablonla kurulanı da tanır (`--_${shape}-x`). */
function namesInCode(): RegExp {
  const names = new Set(codeOf().match(/--_(?:[a-z0-9-]|\$\{[^}]*\})+/g) ?? []);
  return new RegExp(`^(?:${[...names].map((name) => name.replaceAll(/\$\{[^}]*\}/g, '[a-z0-9-]+')).join('|')})$`);
}

/** En kısa adlar, sırayla: a, b, … z, aa, ab … Hepsi harfle başlar: paketleyici markanın önekini ancak harfin önünde tanır. */
function* briefs(): Generator<string, never> {
  for (let next = 10; ; next++) {
    const brief = next.toString(36);
    if (/^[a-z]/.test(brief)) yield brief;
  }
}

/**
 * Yalnızca stil dosyasının içinde yaşayan `--_ad`'lar kısalır, JavaScript küçültücünün yerel değişkenlere yaptığı gibi: her uygulama daha az indirir.
 * Kodun verdiği adlar olduğu gibi kalır. Sonuç geri açılıp karşılaştırılır; tek ad karışsa derleme durur.
 */
function shorten(css: string): string {
  const own = /--_[a-z0-9-]+/g;
  const kept = namesInCode();
  const count = new Map<string, number>();
  for (const [name] of css.matchAll(own)) count.set(name, (count.get(name) ?? 0) + 1);
  // En çok geçen ad en kısasını alır; eşitlikte alfabe karar verir, çıktı her makinede aynıdır.
  const free = [...count].filter(([name]) => !kept.test(name)).sort(([a, times], [b, others]) => others - times || (a < b ? -1 : 1));
  const taken = new Set([...count.keys()].filter((name) => kept.test(name)));
  const short = new Map<string, string>();
  const next = briefs();
  for (const [name] of free) {
    let brief;
    do brief = `--_${next.next().value}`;
    while (taken.has(brief));
    short.set(name, brief);
  }
  const result = css.replace(own, (name) => short.get(name) ?? name);
  const long = new Map([...short].map(([name, brief]) => [brief, name]));
  assert.equal(result.replace(own, (name) => long.get(name) ?? name), css, 'Kısaltılan adlar geri açılınca aynı stil çıkmadı.');
  return result;
}

/** Hareketin kareleri de yalnızca stil dosyasında yaşar, adları kısalır. Önek kalır: uygulamanın kendi karelerine çarpmaz. */
function shortenFrames(css: string): string {
  const code = codeOf();
  const names = [...new Set([...css.matchAll(/@keyframes (ds-[\w-]+)/g)].map(([, name]) => name!))].filter((name) => !code.includes(name)).sort();
  // Sınıf (`.ds-fade`) ve değişken (`--ds-fade`) aynı adı taşısa da kalır.
  const swap = (text: string, pairs: Map<string, string>) =>
    text.replace(new RegExp(`(?<![\\w.-])(?:${[...pairs.keys()].sort((a, b) => b.length - a.length).join('|')})(?![\\w-])`, 'g'), (name) => pairs.get(name)!);
  const next = briefs();
  const short = new Map(names.map((name) => [name, `ds-${next.next().value}`]));
  const result = swap(css, short);
  assert.equal(swap(result, new Map([...short].map(([name, brief]) => [brief, name]))), css, 'Kısaltılan kare adları geri açılınca aynı stil çıkmadı.');
  return result;
}

/** Bütün bileşenlerin küçültülmüş stili. Sırası ve adları kaynaktaki gibidir. */
export async function minified(tokens?: string): Promise<string> {
  const entry = resolve(srcDir, 'styles.css');
  const raw = inline(readFileSync(entry, 'utf8'), srcDir, new Set([entry]), tokens);
  const result = await postcss([dsTokens()]).process(raw, { from: entry });
  // Hedef verilmezse Safari'nin istediği `-webkit-user-select` silinir ve basılan yazı seçilir. 18 onu ister, başka bir şeyi eskitmez.
  const { code } = transform({ filename: 'styles.css', code: Buffer.from(result.css), minify: true, sourceMap: false, targets: { safari: 18 << 16 } });
  return shortenFrames(shorten(new TextDecoder().decode(code)));
}

/** Bütün bileşenlerin stili, tek dosya. `tokens`: başka bir markanın `tokens.css` dosyası. */
export const buildStyles = async (tokens?: string): Promise<Uint8Array> => Buffer.from(squeeze(await minified(tokens)));

if (import.meta.main) {
  const code = await buildStyles();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(resolve(outDir, 'styles.css'), code);
  console.log(`styles.css: ${(code.length / 1024).toFixed(1)} KB`);
}
