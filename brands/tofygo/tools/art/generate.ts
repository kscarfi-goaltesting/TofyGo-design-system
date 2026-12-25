/**
 * TofyGo'nun çizimlerini, simgelerini, fontlarını ve seslerini marka kitinden çıkarır:
 *
 *   pnpm --filter @brand/tofygo-tools generate:art && pnpm marka
 *
 * Kit yalnızca okunur. Yazdıkları bu marka klasöründedir: `pictures/`, `logo/`, `character/pose/`, `app-icon/`,
 * `emblem/emblem.svg`, `fonts/`, `sounds/`, `music/` ve `sources.json`. Adları veren JSON dosyalarına dokunmaz. Denemek için
 * başka bir yere yazdırılır: JSON dosyalarını `<klasör>/tofygo` altına kopyala, komutun başına `DS_BRANDS=<klasör>` koy.
 */
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { gzipSync } from 'node:zlib';
import { compareDrawings, fileUri, openBrowser, sizeOf, svgUri } from '../../../../packages/brand/build/canvas.ts';
import { familiesOf } from '../../../../packages/brand/build/art.ts';
import { writeFonts } from '../../../../packages/brand/build/fonts.ts';
import { toFlatWebp, toWebp } from '../../../../packages/brand/build/webp.ts';
import { assertKitCommit, brand, drawings, emblemFile, fontSource, iconFiles, kitRepository, pictures, readKit, recordings } from './kit.ts';
import { appearanceLimits, compareGround } from './limits.ts';
import { sha256, type SourceEntry, type Sources } from './sources.ts';
import { aspectRatio, prepareSvg, referenceSvg } from './svg.ts';

type Box = { width: number; height: number };

/** Oranı koruyarak, en uzun kenarı `size` olan kutu. */
const boxFor = (ratio: number, size: number): Box => (ratio >= 1 ? { width: size, height: Math.round(size / ratio) } : { width: Math.round(size * ratio), height: size });

/**
 * Telefon resminin kutusu. İki kenar da üçe bölünür; böylece uygulamada boy tam sayı çıkar.
 * İstenen boya en yakın olan ve oranı binde bir buçuktan az değiştiren kutu seçilir (240 px'te üçte bir piksel).
 */
function nativeBoxFor(ratio: number, size: number): Box {
  const wanted = Math.round(boxFor(ratio, size).width / 3);
  for (let step = 0; step < wanted; step += 1) {
    for (const units of [wanted + step, wanted - step]) {
      const width = units * 3;
      const height = Math.round(width / ratio / 3) * 3;
      if (Math.abs(width / height / ratio - 1) < 0.0015) return { width, height };
    }
  }
  throw new Error(`${size} px için kutu bulunamadı.`);
}

const files = new Map<string, Uint8Array | string>();
const entries: SourceEntry[] = [];

function add(file: string, content: Uint8Array | string, source: string, work: string, difference?: SourceEntry['difference']): void {
  files.set(file, content);
  entries.push({
    file,
    source: `site/kit/${source}`,
    sourceSha256: sha256(readKit(source)),
    sha256: sha256(content),
    bytes: Buffer.byteLength(content),
    ...(file.endsWith('.svg') && { gzip: gzipSync(content, { level: 9 }).length }),
    work,
    ...(difference && { difference }),
  });
}

const commit = assertKitCommit();
const { browser, pages: [page] } = await openBrowser();

// 1. Vektör çizimler: küçült, özgünle karşılaştır, telefon resmini özgünden çıkar.
for (const drawing of drawings) {
  const { family, path, source } = drawing;
  const original = readKit(source).toString('utf8');
  const { svg, segmentsBefore, segmentsAfter } = prepareSvg(original, drawing);
  const reference = referenceSvg(original, drawing);
  const ratio = aspectRatio(reference);
  if (Math.abs(ratio - aspectRatio(svg)) > 1e-6) throw new Error(`${path}: oran değişti.`);

  const { width, height } = boxFor(ratio, drawing.compareSize);
  const { changed, lost, mean } = await compareDrawings(page, svgUri(reference), svgUri(svg), width, height, compareGround);
  const limit = appearanceLimits[family];
  if (lost > limit.lost || mean > limit.mean) throw new Error(`${path}: özgünden fazla uzak (kayıp ${lost}, ortalama ${mean}).`);
  const work = drawing.simplify ? `simplified: ${segmentsBefore} → ${segmentsAfter} segments` : 'minified';
  add(`${path}.svg`, svg, source, work, { width, height, changed: Number(changed.toFixed(6)), lost: Number(lost.toFixed(6)), mean: Number(mean.toFixed(3)) });

  if (drawing.nativeSize !== undefined) {
    const box = nativeBoxFor(ratio, drawing.nativeSize);
    // Sahnenin zemini kenara kadar doludur. Kutunun oranı binde bir şaşar; çizim ona gerilmezse kenarda saydam bir çizgi kalır.
    const drawn = family === 'scene' ? reference.replace('<svg ', '<svg preserveAspectRatio="none" ') : reference;
    add(`${path}.webp`, await toFlatWebp(page, svgUri(drawn), box.width, box.height), source, `drawn at ${box.width} × ${box.height}, 256 colours, lossless WebP`);
  }
}

// 2. Kitte yalnızca piksel olarak duran görseller. Web ve telefon aynı dosyayı kullanır.
for (const { family, path, source, width, height } of pictures) {
  const uri = fileUri(readKit(source), source.endsWith('.png') ? 'image/png' : 'image/jpeg');
  const size = await sizeOf(page, uri);
  if (Math.abs(size.width / size.height - width / height) > 0.002) throw new Error(`${path}: oran değişirdi (${size.width} × ${size.height}).`);
  const flat = family === 'emblem-window';
  const webp = flat ? await toFlatWebp(page, uri, width, height) : await toWebp(page, uri, width, height, 0.86);
  add(`${path}.webp`, webp, source, `resized to ${width} × ${height}, ${flat ? '256 colours, lossless WebP' : 'WebP, quality 86'}`);
}
await browser.close();

// 3. Simgeler ve pati izi: olduğu gibi. Patinin sayıları emblem.json içindedir; test onları bu dosyayla karşılaştırır.
for (const [file, source] of Object.entries(iconFiles)) add(`app-icon/${file}`, readKit(source), source, 'copied');
add('emblem/emblem.svg', readKit(emblemFile), emblemFile, 'copied; emblem.json holds the same geometry');

// 4. Fontlar. Ortak araç `fonts.css` dosyasını da yazar; onun tek bir kaynağı yoktur, listede durmaz.
for (const { face: { file }, base, extended, native } of await writeFonts(brand.id, (face) => readKit(fontSource(face.file)))) {
  add(`fonts/${file}.woff2`, base, fontSource(file), 'subset: English, Turkish, Western Europe');
  add(`fonts/${file}-ext.woff2`, extended, fontSource(file), 'subset: other Latin letters');
  add(`fonts/${file}.ttf`, native, fontSource(file), 'subset: all Latin letters');
}

// 5. Sesler ve müzik: olduğu gibi. Ne zaman çalacakları ve ölçüleri elle yazılan iki JSON'dadır.
for (const [file, source] of Object.entries(recordings())) add(file, readKit(source), source, 'copied');

// 6. Hepsi hazır olunca yazılır: yarıda kalan üretim klasörü bozmaz. Adı kalmayan çizim silinir.
for (const [file, content] of files) {
  mkdirSync(dirname(brand.path(file)), { recursive: true });
  writeFileSync(brand.path(file), content);
}
for (const { from } of familiesOf(brand)) for (const file of readdirSync(brand.path(from))) if (/\.(?:svg|webp)$/.test(file) && !files.has(`${from}/${file}`)) rmSync(brand.path(from, file));
const sources: Sources = { repository: kitRepository, branch: 'ogretim-cizimi', commit, files: entries };
writeFileSync(brand.path('sources.json'), `${JSON.stringify(sources, null, 2)}\n`);

const kb = (bytes: number): string => `${Math.round(bytes / 1024)} KB`;
const total = (list: readonly SourceEntry[]): number => list.reduce((sum, { bytes }) => sum + bytes, 0);
for (const folder of new Set(entries.map(({ file }) => dirname(file)))) {
  const inside = entries.filter(({ file }) => dirname(file) === folder);
  const [drawn, pixels] = [inside.filter(({ file }) => file.endsWith('.svg')), inside.filter(({ file }) => !file.endsWith('.svg'))];
  console.log(`${folder}: ${[drawn.length && `${drawn.length} SVG ${kb(total(drawn))} (gzip ${kb(drawn.reduce((sum, { gzip = 0 }) => sum + gzip, 0))})`, pixels.length && `${pixels.length} dosya ${kb(total(pixels))}`].filter(Boolean).join(', ')}`);
}
console.log(`${files.size} dosya yazıldı, toplam ${(total(entries) / 1024 / 1024).toFixed(1)} MB. Sonra: pnpm marka`);
