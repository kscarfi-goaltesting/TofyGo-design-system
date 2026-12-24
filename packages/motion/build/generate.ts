/**
 * Bütün hareket ve ses dosyalarını üretir: pnpm --filter @tofygo/motion generate
 * Sesler marka deposundan okunur (TOFYGO_BRAND ya da yan klasör). Depo yoksa duran ses dosyaları kalır.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Worker } from 'node:worker_threads';
import { gzipSync } from 'node:zlib';
import type { SoundName, TofyMotion } from '@tofygo/core';
import { PNG } from 'pngjs';
import { pawMotions, tofyMotions } from '../src/motions.ts';
import { sounds } from '../src/sounds.ts';
import type { MotionManifest, MotionManifestEntry, MotionSize, PawMotion } from '../src/types.ts';
import { openBrowser, openPlayer, renderCells } from './browser.ts';
import { pawUsage, tofyUsage } from './catalog.ts';
import { packDotLottie } from './dotlottie.ts';
import type { Motion } from './ir.ts';
import { toLottie } from './lottie.ts';
import { paws } from './reference.ts';
import { liveSvg, stillSvg } from './svg.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const brand = process.env['TOFYGO_BRAND'] ?? join(root, '../../../tofygo-branding-website');
const write = (path: string, content: string | Uint8Array): void => {
  const target = join(root, path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
};
const clear = (path: string): void => rmSync(join(root, path), { recursive: true, force: true });
const size = (text: string): MotionSize => ({ raw: Buffer.byteLength(text), gzip: gzipSync(text, { level: 9 }).length });

const header = '// Bu dosya üretilir: pnpm --filter @tofygo/motion generate\n';
const quote = (text: string): string => `'${text.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
/** Tarayıcı, uzun bir dizgiyi JSON.parse ile nesne yazımından daha hızlı okur. */
const dataModule = (json: string): string => `${header}export default JSON.parse(${quote(json)}) as object;\n`;
const textModule = (text: string): string => `${header}export default ${quote(text)};\n`;

const pawNames = Object.keys(paws) as PawMotion[];
const tofyNames = Object.keys(tofyMotions) as TofyMotion[];
const soundNames = Object.keys(sounds) as SoundName[];

for (const folder of ['lottie', 'dotlottie', 'svg', 'still']) clear(`assets/${folder}`);
for (const folder of ['lottie', 'still']) clear(`src/data/${folder}`);

const browser = await openBrowser();
const page = await openPlayer(browser, 512, 1, 1);
/** Tarayıcının PNG'si hızlı ama iridir; aynı pikseller en iyi süzgeçle yeniden sıkıştırılır. */
const still = async (svg: string): Promise<Uint8Array> => {
  const [image] = await renderCells(page, 512, 1, [{ svg }]);
  return [-1, 0, 1, 2, 3, 4].map((filterType) => PNG.sync.write(image!, { deflateLevel: 9, filterType })).reduce((a, b) => (b.length < a.length ? b : a));
};

const entries: MotionManifestEntry[] = [];
const add = async (motion: Motion, info: Omit<MotionManifestEntry, 'name' | 'files' | 'size'>): Promise<void> => {
  const { name } = motion;
  const json = JSON.stringify(toLottie(motion));
  const zip = packDotLottie(name, json, motion.loop);
  const live = liveSvg(motion, info.alt.en);
  const inline = stillSvg(motion);
  const file = stillSvg(motion, info.alt.en);
  const png = await still(file);
  write(`assets/lottie/${name}.json`, json);
  write(`assets/dotlottie/${name}.lottie`, zip);
  write(`assets/svg/${name}.svg`, live);
  write(`assets/still/${name}.svg`, file);
  write(`assets/still/${name}.png`, png);
  write(`src/data/lottie/${name}.ts`, dataModule(json));
  if (name in tofyMotions) write(`src/data/still/${name}.ts`, textModule(inline));
  entries.push({
    name,
    ...info,
    files: { lottie: `lottie/${name}.json`, dotLottie: `dotlottie/${name}.lottie`, svg: `svg/${name}.svg`, still: `still/${name}.svg`, png: `still/${name}.png` },
    size: { lottie: size(json), dotLottie: zip.length, svg: size(live), still: size(file), png: png.length },
  });
};

const build = (name: string, file: string): Promise<Motion> =>
  new Promise((resolve, reject) => {
    new Worker(new URL('./worker.ts', import.meta.url), { workerData: { name, file } }).once('message', resolve).once('error', reject);
  });
const built = new Map<string, Motion>();
const queue = [...tofyNames];
await Promise.all(
  Array.from({ length: availableParallelism() }, async () => {
    for (let name = queue.shift(); name; name = queue.shift()) built.set(name, await build(name, tofyMotions[name].file));
  }),
);
for (const name of tofyNames) {
  const { file, ...info } = tofyMotions[name];
  await add(built.get(name)!, { brandFile: file, ...info, ...tofyUsage[name] });
}
for (const name of pawNames) await add(paws[name](), { ...pawMotions[name], ...pawUsage[name] });
await browser.close();

// m4a (AAC) iOS'ta, Android'de ve bütün tarayıcılarda çalar. ogg yüzde 14 küçüktür ama eski iPhone ve iPad'de çalmaz.
const source = join(brand, 'site/kit/ses/m4a');
if (existsSync(source)) {
  clear('assets/sound');
  clear('src/data/sound');
  const families = readdirSync(source);
  for (const file of soundNames.flatMap((n) => [...sounds[n].files])) {
    const family = families.find((f) => existsSync(join(source, f, `TofyGo-ses-${file}.m4a`)));
    if (!family) throw new Error(`Ses yok: ${file}`);
    const bytes = readFileSync(join(source, family, `TofyGo-ses-${file}.m4a`));
    write(`assets/sound/${file}.m4a`, bytes);
    write(`src/data/sound/${file}.ts`, `${header}export default 'data:audio/mp4;base64,${bytes.toString('base64')}';\n`);
  }
}

const manifest: MotionManifest = {
  motions: entries,
  sounds: soundNames.map((name) => ({
    name,
    ...sounds[name],
    files: sounds[name].files.map((f) => `sound/${f}.m4a`),
    size: sounds[name].files.reduce((sum, f) => sum + readFileSync(join(root, `assets/sound/${f}.m4a`)).length, 0),
  })),
};
write('manifest.json', `${JSON.stringify(manifest, null, 2)}\n`);

const key = (name: string): string => (/^[a-z]+$/.test(name) ? name : `'${name}'`);
// Native: her dosya ancak istendiğinde okunur. Metro yalnızca düz `require('…')` satırını tanır.
const nativeModule = (lists: Record<string, [string, string | string[]][]>, web: boolean): string => {
  const file = (path: string): string => (web ? `{ uri: new URL('../assets/${path}', import.meta.url).href }` : `require('../assets/${path}')`);
  return `/* eslint-disable */\n${header}${Object.entries(lists)
    .map(
      ([list, items]) =>
        `export const ${list} = {\n${items.map(([name, path]) => `  get ${key(name)}() { return ${Array.isArray(path) ? `[${path.map(file).join(', ')}]` : file(path)}; },`).join('\n')}\n};\n`,
    )
    .join('\n')}`;
};
const writeNative = (file: string, lists: (web: boolean) => Record<string, [string, string | string[]][]>): void => {
  write(`native/${file}.js`, nativeModule(lists(false), false));
  write(`native/${file}.web.js`, nativeModule(lists(true), true));
};
// Web oynatıcısı JSON okur, cihazdaki oynatıcı sıkıştırılmış `.lottie` dosyasını.
const lottiePath = (name: string, web: boolean): string => (web ? `lottie/${name}.json` : `dotlottie/${name}.lottie`);
writeNative('motions', (web) => ({
  tofyMotionSources: tofyNames.map((n) => [n, lottiePath(n, web)]),
  pawMotionSources: pawNames.map((n) => [n, lottiePath(n, web)]),
}));
writeNative('stills', () => ({ tofyStillSources: tofyNames.map((n) => [n, `still/${n}.png`]) }));
writeNative('sounds', () => ({ soundSources: soundNames.map((n) => [n, sounds[n].files.map((f) => `sound/${f}.m4a`)]) }));

const loaders = (names: readonly string[], folder: string): string => names.map((n) => `  ${key(n)}: () => import('./data/${folder}/${n}.ts'),`).join('\n');
write(
  'src/loaders.ts',
  `${header}import type { SoundName, TofyMotion } from '@tofygo/core';
import type { PawMotion } from './types.ts';

type Loader<T> = () => Promise<{ default: T }>;

export const tofyLoaders: Record<TofyMotion, Loader<object>> = {
${loaders(tofyNames, 'lottie')}
};

export const stillLoaders: Record<TofyMotion, Loader<string>> = {
${loaders(tofyNames, 'still')}
};

export const pawLoaders: Record<PawMotion, Loader<object>> = {
${loaders(pawNames, 'lottie')}
};

export const soundLoaders: Record<SoundName, readonly Loader<string>[]> = {
${soundNames.map((n) => `  ${key(n)}: [${sounds[n].files.map((f) => `() => import('./data/sound/${f}.ts')`).join(', ')}],`).join('\n')}
};
`,
);

const kb = (n: number): string => (n / 1024).toFixed(1).padStart(7);
console.log('KB'.padEnd(13), 'lottie gzip   .lottie  canlı gzip  duran gzip     png');
for (const e of entries) console.log(e.name.padEnd(12), kb(e.size.lottie.raw), kb(e.size.lottie.gzip), kb(e.size.dotLottie), '   ', kb(e.size.svg.gzip), '   ', kb(e.size.still.gzip), kb(e.size.png));
