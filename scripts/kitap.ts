// Kitabın üretilen sayfalarını ve şemalarını yazar: kitap/ klasörü GitBook biçimindedir.
//   node scripts/kitap.ts           yazar
//   node scripts/kitap.ts --check   yazmaz; bayat, eksik ya da fazla dosya varsa 1 ile çıkar
// Elle yazılan sayfalar bu dosyaya girmez. Bir sayfanın üretilip üretilmediği ön bilgisindeki `uretildi` alanında yazar.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { coverPages, signOf } from '../apps/kitap/src/isaret.ts';
import { frontMatter } from '../apps/kitap/src/kitap.ts';
import { cropNotes } from '../apps/kitap/src/kesimler.ts';
import { cover, drawAll, manifest } from '../apps/kitap/src/sema.ts';
import { groupPath, groups, pages } from '../apps/kitap/src/sayfalar.ts';
import { branded, defaultBrand, packageNames, release, repository, root as home, tarball, version } from './lib/site.ts';
import { root } from './lib/components.ts';
import { defaultBrand as brandId, readBrand } from '../packages/brand/build/read.ts';

export { firstStory, screens } from '../apps/kitap/src/sayfalar.ts';

const book = `${root}kitap/`;
const assets = '.gitbook/assets/';

/** Marka çizimlerinin kitaptaki kopyası: GitBook yalnızca kendi klasörünü görür. */
function artwork(): Map<string, string> {
  const files = new Map<string, string>();
  const art = `${root}packages/art/generated/assets/`;
  for (const folder of ['stamp', 'word', 'neighbour', 'logo'])
    for (const name of readdirSync(art + folder).filter((file) => file.endsWith('.svg'))) files.set(`cizim/${folder}/${name}`, readFileSync(`${art}${folder}/${name}`, 'utf8'));
  for (const name of ['istanbul', 'night-train', 'world-map']) files.set(`cizim/scene/${name}.svg`, readFileSync(`${art}scene/${name}.svg`, 'utf8'));
  for (const name of Object.keys(readBrand(brandId).character!.poses)) files.set(`tofy/poz/${name}.svg`, readFileSync(`${art}pose/${name}.svg`, 'utf8'));
  for (const { name, files: { still } } of manifest.motions) files.set(`tofy/${name}.svg`, readFileSync(`${root}packages/motion/generated/assets/${still}`, 'utf8'));
  return files;
}

/** Üretilen her dosya: `kitap/` altındaki yol → içerik. */
export async function files(): Promise<Map<string, string>> {
  // Kitap okuyana kurduğu paketin adlarını gösterir. Çizimin rengi sitenin kendi değişkeninden gelir, orada yalnızca paket adı çevrilir.
  const all = new Map([...(await pages())].map(([path, content]) => [path, branded(content)]));
  for (const [path, content] of drawAll()) all.set(assets + path, content.replaceAll('@ds/', `${defaultBrand.scope}/`));
  for (const [path, content] of artwork()) all.set(assets + path, content);
  for (const [name, path] of coverPages) {
    const { data } = frontMatter(all.get(path) ?? readFileSync(book + path, 'utf8'), path);
    all.set(`${assets}sema/kapak/${name}.svg`, cover(data.tone!, signOf(data.icon!)));
  }
  for (const { name, tone, icon } of groups) all.set(`${assets}sema/kapak/${groupPath(name).slice(11, -3)}.svg`, cover(tone, signOf(icon)));
  return all;
}

const under = (folder: string): string[] =>
  existsSync(book + folder) ? readdirSync(book + folder, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile()).map((entry) => `${entry.parentPath}/${entry.name}`.replaceAll('//', '/').slice(book.length)) : [];
/** Eskiden üretilmiş, artık kaynağı olmayan dosyalar. */
const orphans = (expected: Map<string, string>) => [
  ...under('').filter((path) => path.endsWith('.md') && !expected.has(path) && /^uretildi: /m.test(readFileSync(book + path, 'utf8').split('\n---')[0]!)),
  ...['sema', 'cizim', 'tofy'].flatMap((folder) => under(assets + folder)).filter((path) => !expected.has(path)),
];

/** Elle yazılan sayfalardaki paket adresleri `docs/yayin.json` ile aynı mı: `kurulum.md:12 …`. */
function addresses(): string[] {
  const known = new Set([...packageNames.map((name) => `${release}/${tarball(name)}`), `${repository}/releases/tag/v${version}`]);
  return ['README.md', ...under('').filter((path) => path.endsWith('.md')).map((path) => `kitap/${path}`)].flatMap((path) =>
    readFileSync(`${home}/${path}`, 'utf8')
      .split('\n')
      .flatMap((line, index) => [...line.matchAll(/https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/releases\/[^\s)"'`]+/g)].filter(([url]) => !known.has(url)).map(([url]) => `${path}:${index + 1} eski paket adresi: ${url}`)),
  );
}

/** Sayfaların andığı ama klasörde olmayan görseller. Bileşenin ya da hikâyenin adı değişince görseli de yeni adla çekilir. */
function missingPictures(): string[] {
  const named = under('').filter((path) => path.endsWith('.md')).flatMap((path) => [...readFileSync(book + path, 'utf8').matchAll(/\.gitbook\/(assets\/[^\s"')>]+)/g)].map(([, picture]) => picture!));
  return [...new Set(named)].filter((picture) => !existsSync(`${book}.gitbook/${picture}`)).map((picture) => `${picture} yok. Çözüm: node apps/kitap/src/gorseller.ts --eksik`);
}

/** Diskteki kitap ile üretilen arasındaki farklar. */
export async function stale(): Promise<string[]> {
  const expected = await files();
  const changed = [...expected].filter(([path, content]) => !existsSync(book + path) || readFileSync(book + path, 'utf8') !== content).map(([path]) => path);
  return [...changed, ...orphans(expected).map((path) => `${path} (kaynağı yok)`), ...addresses(), ...missingPictures()];
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  if (process.argv.includes('--check')) {
    const found = await stale();
    if (found.length > 0) {
      console.log(`${found.length} dosya bayat. Çözüm: node scripts/kitap.ts\n${found.slice(0, 20).map((path) => `  ${path}`).join('\n')}`);
      process.exitCode = 1;
    } else console.log('Kitap taze.');
    // Uyarıdır, durdurmaz: kesimi olmayan bileşenin yerinde bölümünün damgası durur.
    const crops = cropNotes();
    if (crops.length > 0) console.log(`Duvarda ve aramada kesimi olmayan ${crops.length} bileşen, apps/kitap/src/kesimler.ts:\n${crops.map((line) => `  ${line}`).join('\n')}`);
  } else {
    const expected = await files();
    for (const path of orphans(expected)) rmSync(book + path);
    let written = 0;
    for (const [path, content] of expected) {
      if (existsSync(book + path) && readFileSync(book + path, 'utf8') === content) continue;
      mkdirSync(dirname(book + path), { recursive: true });
      writeFileSync(book + path, content);
      written++;
    }
    console.log(`${expected.size} dosyadan ${written} tanesi yazıldı.`);
  }
}
