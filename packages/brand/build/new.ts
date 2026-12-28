// Yeni marka: `pnpm marka:yeni acme [--ad "Acme"] [--onek ac] [--kapsam @acme]`
// Boş klasörü açar, istenen her değeri adıyla ve kimin okuduğuyla yazar, sonra eksikleri sırayla söyler. Var olan markaya dokunmaz.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { checkBrand, fileOf, neededValues, report } from './check.ts';
import { brandIds, brandsDir, readBrand } from './read.ts';

type Node = { [key: string]: unknown };

const kinds = {
  color: ['color', 'Ham renkler. Komutla yazılır: `pnpm marka:renk <marka> brand=<#rrggbb>` hepsini bir renkten çıkarır. `brand` ana renk, `soft` yumuşak eşi, `ink` metin ve koyu zemin, `accent` vurgu, `green` doğru cevap.'],
  type: ['fontFamily', 'Başlığın ve metnin yazı ailesi, iki ağırlık.'],
  shape: ['dimension', 'Köşe ölçeği, keskinden yumuşağa on basamak. Hepsi 0 olabilir. Etiketin ve çubuğun köşesi ayrıca yazılır, 9999 tam yuvarlaktır.'],
  motion: ['cubicBezier', 'Dört eğri: kalkış, basış, yerine oturma, akış.'],
} as const;

/** `ref.brand.500` gibi adları iç içe yazar. Değer yoktur: onu marka verir. */
function skeleton(file: keyof typeof kinds): Node {
  const [type, about] = kinds[file];
  const tree: Node = {};
  for (const [id, users] of [...neededValues()].filter(([name]) => fileOf(name) === file)) {
    const path = id.split('.');
    const last = path.pop()!;
    let node = tree;
    for (const part of path) node = (node[part] ??= {}) as Node;
    node[last] = { $description: `Okuyan: ${users.slice(0, 4).join(', ')}${users.length > 4 ? ` ve ${users.length - 4} token daha` : ''}` };
  }
  const ref = tree['ref'] as Node;
  for (const [name, group] of Object.entries(ref)) if (file !== 'color') ref[name] = { $type: name === 'font-weight' ? 'fontWeight' : type, ...(group as Node) };
  return { $description: about, ref: file === 'color' ? { $type: type, ...ref } : ref };
}

export function newBrand(id: string, given: { name?: string; prefix?: string; scope?: string } = {}): string[] {
  if (!/^[a-z][a-z0-9-]*$/.test(id)) throw new Error(`"${id}" olmaz. Klasörün adı küçük harfle başlar; harf, rakam ve tire taşır.`);
  if (existsSync(join(brandsDir, id))) throw new Error(`brands/${id} zaten var. Eksiklerini görmek için: pnpm marka ${id}`);
  const taken = brandIds().map((other) => readBrand(other).json.prefix);
  const letters = id.replace(/[^a-z]/g, '');
  const free = [letters.slice(0, 2), ...[...letters.slice(1)].map((letter) => letters[0] + letter), letters.slice(0, 3)].find((prefix) => prefix.length > 1 && prefix !== 'ds' && !taken.includes(prefix));
  const files: Record<string, unknown> = {
    'brand.json': { id, name: given.name ?? '', prefix: given.prefix ?? free ?? '', scope: given.scope ?? `@${id}`, shape: 'rounded', description: '', about: '' },
    ...Object.fromEntries((Object.keys(kinds) as (keyof typeof kinds)[]).map((file) => [`tokens/${file}.json`, skeleton(file)])),
    'fonts/fonts.json': { $description: 'Yazı yüzleri. `source` özgün dosyayı gösterir (fonts/ klasörüne göre), `axes` değişken fontta sabitlenen eksendir.', faces: [], licence: '' },
    'messages/en.json': { $description: 'Ortak metinden ayrılan cümleler. Yazılmayan her cümle ortak metinden gelir.' },
    'messages/tr.json': { $description: 'Ortak metinden ayrılan cümleler. Yazılmayan her cümle ortak metinden gelir.' },
    'language.json': { $description: 'Markanın dil kuralları: adın yanlış yazılışı, çocuğa ve koda girmeyen kendi sözleri. Boş kalabilir.' },
  };
  for (const [path, content] of Object.entries(files)) {
    const file = join(brandsDir, id, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, `${JSON.stringify(content, null, 2)}\n`);
  }
  return Object.keys(files);
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const value = (flag: string) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined);
  const id = args[0];
  try {
    if (!id || id.startsWith('--')) throw new Error('Kullanım: pnpm marka:yeni <klasör adı> [--ad "Görünen ad"] [--onek iki-harf] [--kapsam @paketler]');
    const [name, prefix, scope] = [value('--ad'), value('--onek'), value('--kapsam')];
    const files = newBrand(id, { ...(name && { name }), ...(prefix && { prefix }), ...(scope && { scope }) });
    console.log(`brands/${id} açıldı: ${files.length} dosya.\n`);
    console.log(report(id, checkBrand(id)));
    console.log(`\nHer adımdan sonra yeniden sor: pnpm marka ${id}`);
  } catch (error) {
    console.error((error as Error).message);
    process.exitCode = 1;
  }
}
