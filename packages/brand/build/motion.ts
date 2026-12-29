// `@ds/motion` paketinin üretilen yarısı: karakterin ve amblemin hareketleri, liste dosyası.
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { characterMotionNames } from '../src/names.ts';
import { packDotLottie } from './dotlottie.ts';
import { frameOf, marginsOf, type Margins } from './margins.ts';
import { BrandError, type Brand, type MotionEntry } from './read.ts';
import { header, key, literal, quote, type Files } from './write.ts';

const size = (text: string) => ({ raw: Buffer.byteLength(text), gzip: gzipSync(text, { level: 9 }).length });
/** Karenin tamamını kullanan hareketler: kenardan bakan ve yürüyüp geçen. Ortak çerçeveye girmezler. */
const across: readonly string[] = ['peek-in', 'pass-by'];
/** Sayfaya gömülen duruş ekran okuyucuya adını söylemez: adı bileşen verir. */
const bare = (svg: string): string => svg.replace(' role="img"', '').replace(/<title>[^<]*<\/title>/, '');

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
  const trims = new Map<string, Margins>();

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
    if (folder === 'character') {
      const trim = marginsOf(png);
      if (!trim) throw new BrandError(`brands/${brand.id}/character/still/${file}.png boş: karakterin duruşu saydam zeminde çizilmiş olmalı.`);
      trims.set(name, trim);
    }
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
      ...(trims.has(name) && { trim: trims.get(name) }),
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

  files.set('manifest.json', `${JSON.stringify({ motions: manifest }, null, 2)}\n`);

  // Native: her dosya ancak istendiğinde okunur. Metro yalnızca düz `require('…')` satırını tanır.
  const nativeModule = (lists: Record<string, [string, string][]>, web: boolean): string => {
    const at = (path: string): string => (web ? `{ uri: new URL('../assets/${path}', import.meta.url).href }` : `require('../assets/${path}')`);
    return `/* eslint-disable */\n${source}${Object.entries(lists)
      .map(([list, items]) => `export const ${list} = {\n${items.map(([name, path]) => `  get ${key(name)}() { return ${at(path)}; },\n`).join('')}};\n`)
      .join('\n')}`;
  };
  // Web oynatıcısı JSON okur, cihazdaki oynatıcı sıkıştırılmış `.lottie` dosyasını.
  const clip = (name: string): string => clips.get(name)!.file;
  const lottie = (name: string, web: boolean): string => (web ? `lottie/${clip(name)}.json` : `dotlottie/${clip(name)}.lottie`);
  const doors: Record<string, (web: boolean) => Record<string, [string, string][]>> = {
    motions: (web) => ({ characterMotionSources: characterNames.map((n) => [n, lottie(n, web)]), emblemMotionSources: emblemNames.map((n) => [n, lottie(n, web)]) }),
    stills: () => ({ characterStillSources: characterNames.map((n) => [n, `still/${clip(n)}.png`]) }),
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
`,
  );
  files.set('files.d.ts', `${source}${['characterFiles', 'stillFiles', 'emblemFiles'].map((name) => `export declare const ${name}: unknown;\n`).join('')}`);
  const strip = (list: Record<string, MotionEntry>, order: readonly string[]) =>
    Object.fromEntries(order.map((name) => { const { use: _use, avoid: _avoid, ...rest } = list[name]!; return [name, { ...rest, file: rest.file ?? name, ...(list === character && { trim: trims.get(name) }) }]; }));
  // Cümleler ayrı durur: bileşen onları dil dosyasından okur, kütüphaneyle ikinci kez inmez.
  const { clips: characterClips, alts } = Object.entries(strip(character, characterNames)).reduce(
    (sum, [name, { alt, ...clip }]) => ({ clips: { ...sum.clips, [name]: clip }, alts: { ...sum.alts, [name]: alt } }),
    { clips: {}, alts: {} },
  );
  const frame = characterNames.length > 0 ? frameOf(characterNames.filter((name) => !across.includes(name)).map((name) => trims.get(name)!), brand.character?.reach) : { top: 0, inline: 0, bottom: 0 };
  // Figürün penceresine sığmayacak kadar geniş çizilen poz tam ekranda karenin bütün enini kullanır.
  const widest = (1 - 2 * frame.inline) / (1 - frame.top - frame.bottom);
  const widePoses = Object.entries(brand.character?.poses ?? {}).filter(([, { aspectRatio }]) => aspectRatio > widest).map(([name]) => name);
  files.set('index.js', `${source}export const characterClips = ${literal(characterClips)};\nexport const characterAlts = ${literal(alts)};\nexport const characterFrame = ${literal(frame)};\nexport const widePoses = ${literal(widePoses)};\nexport const emblemMotions = ${literal(strip(emblem, emblemNames))};\nexport const emblemMotionNames = ${literal(emblemNames)};\n`);
  files.set('index.d.ts', `${source}export declare const characterClips: Readonly<Record<string, object>>;\nexport declare const characterAlts: Readonly<Record<string, { en: string; tr: string }>>;\nexport declare const characterFrame: { top: number; inline: number; bottom: number };\nexport declare const widePoses: readonly string[];\nexport declare const emblemMotions: unknown;\nexport declare const emblemMotionNames: readonly [${emblemNames.map(quote).join(', ')}];\n`);
  return files;
}
