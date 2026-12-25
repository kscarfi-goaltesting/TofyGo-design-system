// `@ds/motion` paketinin üretilen yarısı: karakterin ve amblemin hareketleri, sesler, liste dosyası.
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { characterMotionNames, soundNames } from '../src/names.ts';
import { packDotLottie } from './dotlottie.ts';
import { BrandError, type Brand, type MotionEntry, type SoundEntry } from './read.ts';
import { header, key, literal, quote, type Files } from './write.ts';

const size = (text: string) => ({ raw: Buffer.byteLength(text), gzip: gzipSync(text, { level: 9 }).length });
/** Sayfaya gömülen duruş ekran okuyucuya adını söylemez: adı bileşen verir. */
const bare = (svg: string): string => svg.replace(' role="img"', '').replace(/<title>[^<]*<\/title>/, '');
const silent: SoundEntry = { files: [], kind: '', level: 0, gain: 1, duration: 0, audible: 0, when: '' };

export function motionFiles(brand: Brand): Files {
  const files: Files = new Map();
  const source = header(`brands/${brand.id}`);
  const by = { generator: `${brand.json.scope}/motion`, author: brand.json.name };
  const read = (path: string): string => {
    try {
      return readFileSync(brand.path(path), 'utf8');
    } catch {
      throw new BrandError(`brands/${brand.id}/${path} yok.`);
    }
  };
  const manifest: object[] = [];
  /** Adın dosyası. Birkaç ad aynı dosyayı gösterebilir: maskotun üç hareketi varsa on altı ad onlara dağılır, dosya pakete bir kez girer. */
  const clips = new Map<string, { file: string; folder: string }>();

  const add = (folder: 'character' | 'emblem', name: string, { file: brandFile, ...motion }: MotionEntry, withStill: boolean): void => {
    const file = brand.has(folder, 'lottie', `${name}.json`) || !brandFile ? name : brandFile;
    if ([...clips.values()].some((clip) => clip.file === file && clip.folder !== folder)) throw new BrandError(`brands/${brand.id}: "${file}" adı hem karakterin hem amblemin hareketinde geçiyor.`);
    clips.set(name, { file, folder });
    const json = read(`${folder}/lottie/${file}.json`);
    const live = read(`${folder}/svg/${file}.svg`);
    const still = read(`${folder}/still/${file}.svg`);
    // Dönüp dönmeyeceğini bileşen söyler; dosyanın içindeki değer yalnızca varsayılandır.
    const zip = packDotLottie(file, json, motion.loop, by);
    const png = readFileSync(brand.path(folder, 'still', `${file}.png`));
    files.set(`assets/lottie/${file}.json`, json);
    files.set(`assets/dotlottie/${file}.lottie`, zip);
    files.set(`assets/svg/${file}.svg`, live);
    files.set(`assets/still/${file}.svg`, still);
    files.set(`assets/still/${file}.png`, png);
    // Tarayıcı, uzun bir dizgiyi JSON.parse ile nesne yazımından daha hızlı okur.
    files.set(`data/lottie/${file}.js`, `${source}export default JSON.parse(${quote(json)});\n`);
    if (withStill) files.set(`data/still/${file}.js`, `${source}export default ${quote(bare(still))};\n`);
    manifest.push({
      name,
      ...(brandFile && { brandFile }),
      ...motion,
      files: { lottie: `lottie/${file}.json`, dotLottie: `dotlottie/${file}.lottie`, svg: `svg/${file}.svg`, still: `still/${file}.svg`, png: `still/${file}.png` },
      size: { lottie: size(json), dotLottie: zip.length, svg: size(live), still: size(still), png: png.length },
    });
  };

  const character = brand.character?.motions ?? {};
  const emblem = brand.emblem?.motions ?? {};
  const characterNames = brand.character ? [...characterMotionNames] : [];
  const emblemNames = Object.keys(emblem);
  for (const name of characterNames) {
    const motion = character[name];
    if (!motion) throw new BrandError(`brands/${brand.id}/character/character.json: "${name}" hareketi yok.`);
    add('character', name, motion, true);
  }
  for (const name of emblemNames) add('emblem', name, emblem[name]!, false);

  const sounds = Object.fromEntries(soundNames.map((name) => [name, brand.sounds?.[name] ?? silent]));
  for (const unknown of Object.keys(brand.sounds ?? {})) if (!(unknown in sounds)) throw new BrandError(`brands/${brand.id}/sounds/sounds.json: "${unknown}" diye bir ses adı yok.`);
  const soundFiles = [...new Set(soundNames.flatMap((name) => sounds[name]!.files))];
  const bytes = new Map(soundFiles.map((file) => [file, readFileSync(brand.path('sounds', `${file}.m4a`))]));
  for (const file of soundFiles) {
    files.set(`assets/sound/${file}.m4a`, bytes.get(file)!);
    files.set(`data/sound/${file}.js`, `${source}export default 'data:audio/mp4;base64,${bytes.get(file)!.toString('base64')}';\n`);
  }
  files.set(
    'manifest.json',
    `${JSON.stringify({ motions: manifest, sounds: soundNames.map((name) => ({ name, ...sounds[name]!, files: sounds[name]!.files.map((file) => `sound/${file}.m4a`), size: sounds[name]!.files.reduce((sum, file) => sum + bytes.get(file)!.length, 0) })) }, null, 2)}\n`,
  );

  // Native: her dosya ancak istendiğinde okunur. Metro yalnızca düz `require('…')` satırını tanır.
  const nativeModule = (lists: Record<string, [string, string | string[]][]>, web: boolean): string => {
    const at = (path: string): string => (web ? `{ uri: new URL('../assets/${path}', import.meta.url).href }` : `require('../assets/${path}')`);
    return `/* eslint-disable */\n${source}${Object.entries(lists)
      .map(([list, items]) => `export const ${list} = {\n${items.map(([name, path]) => `  get ${key(name)}() { return ${Array.isArray(path) ? `[${path.map(at).join(', ')}]` : at(path)}; },\n`).join('')}};\n`)
      .join('\n')}`;
  };
  // Web oynatıcısı JSON okur, cihazdaki oynatıcı sıkıştırılmış `.lottie` dosyasını.
  const clip = (name: string): string => clips.get(name)!.file;
  const lottie = (name: string, web: boolean): string => (web ? `lottie/${clip(name)}.json` : `dotlottie/${clip(name)}.lottie`);
  const doors: Record<string, (web: boolean) => Record<string, [string, string | string[]][]>> = {
    motions: (web) => ({ characterMotionSources: characterNames.map((n) => [n, lottie(n, web)]), emblemMotionSources: emblemNames.map((n) => [n, lottie(n, web)]) }),
    stills: () => ({ characterStillSources: characterNames.map((n) => [n, `still/${clip(n)}.png`]) }),
    sounds: () => ({ soundSources: soundNames.map((n) => [n, sounds[n]!.files.map((file) => `sound/${file}.m4a`)]) }),
  };
  for (const [door, lists] of Object.entries(doors)) {
    files.set(`native/${door}.js`, nativeModule(lists(false), false));
    files.set(`native/${door}.web.js`, nativeModule(lists(true), true));
  }
  files.set('native/index.js', Object.keys(doors).map((door) => `export * from './${door}.js';\n`).join(''));
  files.set('native/web.js', Object.keys(doors).map((door) => `export * from './${door}.web.js';\n`).join(''));

  const loaders = (list: readonly string[], folder: string): string => `{\n${list.map((n) => `  ${key(n)}: () => import('./data/${folder}/${clip(n)}.js'),\n`).join('')}}`;
  files.set(
    'files.js',
    `${source}export const characterFiles = ${loaders(characterNames, 'lottie')};
export const stillFiles = ${loaders(characterNames, 'still')};
export const emblemFiles = ${loaders(emblemNames, 'lottie')};
export const soundFiles = {\n${soundNames.map((n) => `  ${key(n)}: [${sounds[n]!.files.map((file) => `() => import('./data/sound/${file}.js')`).join(', ')}],\n`).join('')}};
`,
  );
  files.set('files.d.ts', `${source}${['characterFiles', 'stillFiles', 'emblemFiles', 'soundFiles'].map((name) => `export declare const ${name}: unknown;\n`).join('')}`);
  const strip = (list: Record<string, MotionEntry>, order: readonly string[]) =>
    Object.fromEntries(order.map((name) => { const { use: _use, avoid: _avoid, ...rest } = list[name]!; return [name, { ...rest, file: rest.file ?? name }]; }));
  files.set('index.js', `${source}export const characterMotions = ${literal(strip(character, characterNames))};\nexport const emblemMotions = ${literal(strip(emblem, emblemNames))};\nexport const sounds = ${literal(sounds)};\nexport const emblemMotionNames = ${literal(emblemNames)};\n`);
  files.set('index.d.ts', `${source}export declare const characterMotions: unknown;\nexport declare const emblemMotions: unknown;\nexport declare const sounds: unknown;\nexport declare const emblemMotionNames: readonly [${emblemNames.map(quote).join(', ')}];\n`);
  return files;
}
