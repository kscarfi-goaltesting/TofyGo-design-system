/**
 * Tofy'nin ve pati izinin hareketlerini çizer, marka klasörüne yazar:
 *   pnpm --filter @brand/tofygo-tools generate:motion               → hepsi, yaklaşık 2 dakika işlemci süresi
 *   pnpm --filter @brand/tofygo-tools generate:motion walk correct  → yalnızca adı verilenler
 * Yazdıkları: `character/` ve `emblem/` içinde `lottie/`, `svg/`, `still/`, bir de iki JSON'daki ölçüler: süre, kare sayısı, duran kare.
 * Ad, cümle, ses ve vuruş anları JSON'a elle yazılır. Paketin dosyaları bunlardan çıkar: ardından `pnpm marka`.
 * Hepsi üretilirken sesler de marka deposundan yenilenir. Depo yoksa duran ses dosyaları kalır.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { join } from 'node:path';
import { Worker } from 'node:worker_threads';
import { gzipSync } from 'node:zlib';
import { PNG } from 'pngjs';
import type { MotionEntry } from '../../../../packages/brand/build/read.ts';
import { openBrowser, openPlayer, renderCells } from './browser.ts';
import type { Motion } from './ir.ts';
import { toLottie } from './lottie.ts';
import { type Entry, brand, kit, measuresOf, pick } from './motions.ts';
import { liveSvg, stillSvg } from './svg.ts';

const names = process.argv.slice(2);
const wanted = pick(names);

let changed = 0;
/** Yol marka klasörüne göredir. Aynı içerik yeniden yazılmaz. */
const save = (path: string, content: string | Uint8Array): void => {
  const target = brand.path(path);
  if (existsSync(target) && readFileSync(target).equals(Buffer.from(content as string))) return;
  writeFileSync(target, content);
  changed += 1;
};

const drawn = new Map<Entry, Motion>();
const queue = [...wanted];
const draw = (motion: Entry): Promise<Motion> =>
  new Promise((resolve, reject) => {
    new Worker(new URL('./worker.ts', import.meta.url), { workerData: motion }).once('message', resolve).once('error', reject);
  });
await Promise.all(
  Array.from({ length: availableParallelism() }, async () => {
    for (let motion = queue.shift(); motion; motion = queue.shift()) drawn.set(motion, await draw(motion));
  }),
);

const browser = await openBrowser();
const page = await openPlayer(browser, 512, 1, 1);
/** Tarayıcının PNG'si hızlı ama iridir; aynı pikseller en iyi süzgeçle yeniden sıkıştırılır. */
const pngOf = async (svg: string): Promise<Uint8Array> => {
  const [image] = await renderCells(page, 512, 1, [{ svg }]);
  return [-1, 0, 1, 2, 3, 4].map((filterType) => PNG.sync.write(image!, { deflateLevel: 9, filterType })).reduce((a, b) => (b.length < a.length ? b : a));
};

const cell = (text: string): string => text.padStart(11);
const kb = (content: string | Uint8Array): string => cell((content.length / 1024).toFixed(1));
const zipped = (text: string): Uint8Array => gzipSync(text, { level: 9 });
console.log('KB'.padEnd(14), ...['lottie', 'lottie gzip', 'canlı gzip', 'duran gzip', 'png'].map(cell));
for (const entry of wanted) {
  const { folder, name, alt } = entry;
  const motion = drawn.get(entry)!;
  const lottie = JSON.stringify(toLottie(motion));
  const live = liveSvg(motion, alt.en);
  const still = stillSvg(motion, alt.en);
  const png = await pngOf(still);
  save(`${folder}/lottie/${name}.json`, lottie);
  save(`${folder}/svg/${name}.svg`, live);
  save(`${folder}/still/${name}.svg`, still);
  save(`${folder}/still/${name}.png`, png);
  console.log(name.padEnd(14), kb(lottie), kb(zipped(lottie)), kb(zipped(live)), kb(zipped(still)), kb(png));
}
await browser.close();

// JSON yazılacağı anda okunur: üretim sürerken değişen cümle kaybolmaz.
for (const folder of ['character', 'emblem'] as const) {
  const file = JSON.parse(readFileSync(brand.path(folder, `${folder}.json`), 'utf8')) as { motions: Record<string, MotionEntry> };
  for (const [entry, motion] of drawn) if (entry.folder === folder) Object.assign(file.motions[entry.name]!, measuresOf(motion));
  save(`${folder}/${folder}.json`, `${JSON.stringify(file, null, 2)}\n`);
}

// m4a (AAC) iOS'ta, Android'de ve bütün tarayıcılarda çalar. ogg yüzde 14 küçüktür ama eski iPhone ve iPad'de çalmaz.
const recordings = join(kit, 'site/kit/ses/m4a');
if (names.length === 0 && existsSync(recordings)) {
  const sources = readdirSync(recordings, { recursive: true, encoding: 'utf8' });
  for (const file of new Set(Object.values(brand.sounds!).flatMap((sound) => sound.files))) {
    const source = sources.find((path) => path.endsWith(`/TofyGo-ses-${file}.m4a`));
    if (!source) throw new Error(`Marka deposunda ses yok: ${file}`);
    save(`sounds/${file}.m4a`, readFileSync(join(recordings, source)));
  }
}

console.log(changed ? `\n${changed} dosya değişti. Sırada: pnpm marka` : '\nDeğişen dosya yok.');
