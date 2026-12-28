// `@ds/player` paketinin üretilen yarısı: anların sesi, titreşimi ve müzik. Üçünün de dosyası isteğe bağlıdır, olmayan sessizdir.
import { readFileSync } from 'node:fs';
import { momentNames, soundNames } from '../src/names.ts';
import { BrandError, type Brand, type SoundEntry } from './read.ts';
import { header, key, literal, quote, type Files } from './write.ts';

/** Sesin duyulan son noktası, ms. Dosya bundan sonra yalnızca söner. */
export const endOf = ({ from = 0, audible }: Pick<SoundEntry, 'from' | 'audible'>): number => from + audible;

export function playerFiles(brand: Brand): Files {
  const files: Files = new Map();
  const source = header(`brands/${brand.id}`);
  const bytesOf = (folder: 'sounds' | 'music', file: string): Buffer => {
    try {
      return readFileSync(brand.path(folder, `${file}.m4a`));
    } catch {
      throw new BrandError(`brands/${brand.id}/${folder}/${file}.m4a yok.`);
    }
  };
  /** Listedeki sırayla: markanın dosyası hangi sırada yazılmış olursa olsun çıktı aynı kalır. */
  const inOrder = <T>(own: Record<string, T> | undefined, names: readonly string[], where: string): [string, T][] => {
    for (const name of Object.keys(own ?? {})) if (!names.includes(name)) throw new BrandError(`brands/${brand.id}/${where}: "${name}" diye bir an yok.`);
    return names.flatMap((name): [string, T][] => (own?.[name] === undefined ? [] : [[name, own[name]]]));
  };

  const sounds = inOrder(brand.sounds, soundNames, 'sounds/sounds.json').filter(([, sound]) => sound.files.length > 0);
  // Paketteki dosya anın adını taşır, markanın kendi dosya adı marka klasöründe kalır. Çeşitleri olan sesin adına sırası eklenir.
  const packed = new Map<string, string>();
  for (const [name, { files: own }] of sounds) own.forEach((file, index) => packed.has(file) || packed.set(file, own.length > 1 ? `${name}-${index + 1}` : name));
  const filesOf = (sound: SoundEntry): string[] => sound.files.map((file) => packed.get(file)!);
  const recordings = new Map([...packed].map(([file, name]) => [name, bytesOf('sounds', file)]));
  const moments = inOrder(brand.haptics?.moments, momentNames, 'haptics/haptics.json');
  const feels = Object.entries(brand.haptics?.feels ?? {}).filter(([feel]) => moments.some(([, wanted]) => wanted === feel));
  for (const [moment, feel] of moments) if (!brand.haptics?.feels[feel]) throw new BrandError(`brands/${brand.id}/haptics/haptics.json: "${moment}" anı "${feel}" hissini istiyor, öyle bir his yok.`);
  const music = Object.entries(brand.music ?? {});
  const tracks = new Map(music.map(([, { file }]) => [file, bytesOf('music', file)]));

  for (const [file, bytes] of recordings) {
    files.set(`assets/sound/${file}.m4a`, bytes);
    files.set(`data/sound/${file}.js`, `${source}export default '${bytes.toString('base64')}';\n`);
  }
  for (const [file, bytes] of tracks) files.set(`assets/music/${file}.m4a`, bytes);

  const list = (name: string, entries: [string, unknown][]): string => `export const ${name} = ${literal(Object.fromEntries(entries))};\n`;
  const declare = (names: readonly string[]): string => names.map((name) => `export declare const ${name}: unknown;\n`).join('');
  /** Dosyası anın adını taşıyan ses adını yinelemez: liste her sayfayla iner. */
  const own = (name: string, sound: SoundEntry) => (filesOf(sound).join() === name ? {} : { files: filesOf(sound) });
  // Her liste ayrı dışa açılır: web telefonun, telefon web'in titreşimini taşımaz.
  files.set(
    'index.js',
    source +
      list('sounds', sounds.map(([name, sound]) => [name, { ...own(name, sound), ends: endOf(sound), ...(sound.beats?.[0] && { first: sound.beats[0] }), ...(sound.gain !== 1 && { gain: sound.gain }) }])) +
      list('beats', sounds.flatMap(([name, { beats }]): [string, unknown][] => (beats ? [[name, beats]] : []))) +
      list('feelOf', moments) +
      (['web', 'ios', 'android'] as const).map((device) => list(device, feels.map(([feel, own]) => [feel, own[device]]))).join(''),
  );
  files.set('index.d.ts', source + declare(['sounds', 'beats', 'feelOf', 'web', 'ios', 'android']));

  files.set('files.js', `${source}export const soundFiles = {\n${[...recordings.keys()].map((file) => `  ${key(file)}: () => import('./data/sound/${file}.js'),\n`).join('')}};\n`);
  files.set('files.d.ts', source + declare(['soundFiles']));

  files.set('music.js', `${source}export const musicNames = ${literal(music.map(([name]) => name))};\n${list('music', music.map(([name, { duration, level }]) => [name, { duration, level }]))}`);
  files.set('music.d.ts', `${source}export declare const musicNames: readonly [${music.map(([name]) => quote(name)).join(', ')}];\n${declare(['music'])}`);
  // Adres ancak istenince kurulur. Paketleyiciler dosyayı `new URL('…', import.meta.url)` yazımından tanır.
  const getters = (name: string, entries: [string, string][]): string => `export const ${name} = {\n${entries.map(([item, value]) => `  get ${key(item)}() { return ${value}; },\n`).join('')}};\n`;
  files.set('music.web.js', source + getters('musicFiles', music.map(([name, { file }]) => [name, `new URL('./assets/music/${file}.m4a', import.meta.url).href`])));
  files.set('music.web.d.ts', source + declare(['musicFiles']));

  // Native: Metro yalnızca düz `require('…')` satırını tanır.
  const native = (name: string, entries: [string, string][]): string => `/* eslint-disable */\n${source}${getters(name, entries.map(([item, path]) => [item, `require('../assets/${path}')`]))}`;
  files.set('native/sounds.js', native('soundFiles', [...recordings.keys()].map((file) => [file, `sound/${file}.m4a`])));
  files.set('native/sounds.d.ts', source + declare(['soundFiles']));
  files.set('native/music.js', native('musicFiles', music.map(([name, { file }]) => [name, `music/${file}.m4a`])));
  files.set('native/music.d.ts', source + declare(['musicFiles']));

  files.set(
    'manifest.json',
    `${JSON.stringify(
      {
        sounds: sounds.map(([name, sound]) => ({ name, ...sound, files: filesOf(sound).map((file) => `sound/${file}.m4a`), size: filesOf(sound).reduce((sum, file) => sum + recordings.get(file)!.length, 0) })),
        haptics: { feels: Object.fromEntries(feels), moments: Object.fromEntries(moments) },
        music: music.map(([name, { file, ...track }]) => ({ name, file: `music/${file}.m4a`, ...track, size: tracks.get(file)!.length })),
      },
      null,
      2,
    )}\n`,
  );
  return files;
}
