// docs/son-tur/ses-eslesmesi.md: hangi ses ve titreşimi hangi bileşen, ne zaman çalar? Sesler marka klasöründen, bileşenler iki kütüphanenin kaynağından okunur.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { momentNames, type MomentName } from '../../packages/brand/src/names.ts';
import type { HapticsFile, MusicEntry, SoundEntry } from '../../packages/brand/build/read.ts';
import { root } from './components.ts';
import { defaultBrand } from './site.ts';

const platforms = ['react', 'react-native'] as const;
type Platform = (typeof platforms)[number];

/** Anı kendisi istemeyen yardımcılar: kullanan `moment` yazmazsa bu an gelir. */
const defaults: readonly [use: RegExp, moment: MomentName][] = [
  [/<PressBox(?=[\s>])/g, 'tap'],
  [/\busePress(?:<[^(]*>)?\(/g, 'tap'],
  [/<Choice(?=[\s>])/g, 'select'],
];
/** Yazıldığı satırdan okunamayan anlar: değeri veriden, çekirdekteki kancadan ya da değişkenden gelir. */
const told: Readonly<Record<string, readonly MomentName[]>> = {
  AppOpening: ['app-open'],
  CharacterStage: momentNames.filter((name) => name.startsWith('character-')),
  FeedbackBar: ['correct', 'not-yet'],
  PassportPage: ['passport-open'],
  ProcessFrames: ['not-yet'],
  SpeakButton: ['your-turn', 'recorded'],
  SpellRow: ['correct', 'not-yet'],
  StampPress: ['passport-open', 'stamp', 'step'],
  Toast: ['notice'],
};
/** Uygulamada çalmayan sesler. */
const outside: Partial<Record<MomentName, string>> = { signature: 'reklam ve video', 'signature-short': 'uygulama açılışının videosu, kısa video' };
/** Karakter bu hareketleri sonuç ve kutlama bileşenlerinin içinde de yapar; orada susar, anı o bileşen verir. */
const quietInside: readonly MomentName[] = ['character-correct', 'character-not-yet', 'character-found', 'character-think', 'character-jump', 'character-high-five'];

/** Açılan ayraçtan kapanışına kadar olan metin. */
function inside(source: string, from: number): string {
  const pairs: Record<string, string> = { '(': ')', '{': '}' };
  const open = source[from]!;
  let depth = 0;
  for (let at = from; at < source.length; at++) {
    if (source[at] === open) depth++;
    else if (source[at] === pairs[open] && --depth === 0) return source.slice(from + 1, at);
  }
  return '';
}
/** JSX etiketinin özellikleri, kapanışına kadar. Süslü ayracın içindeki `>` sayılmaz. */
function attributes(source: string, from: number): string {
  let depth = 0;
  for (let at = from; at < source.length; at++) {
    if (source[at] === '{') depth++;
    else if (source[at] === '}') depth--;
    else if (source[at] === '>' && depth === 0) return source.slice(from, at);
  }
  return '';
}
const namesIn = (text: string): MomentName[] =>
  momentNames.filter((name) => new RegExp(`['"\`]${name}['"\`]`).test(text) || [...text.matchAll(/`([\w-]+-)\$\{/g)].some(([, start]) => name.startsWith(start!)));

/** Dosyanın istediği anlar: `moment(…)`, `moment="…"`, `moment={…}`, `moment: …` ve yazılmayınca gelenler. */
function askedIn(source: string): MomentName[] {
  const asked = [
    ...[...source.matchAll(/\bmoment(?=\()/g)].map(({ index }) => inside(source, index + 'moment'.length)),
    ...[...source.matchAll(/\bmoment=("[^"]*"|(?=\{))/g)].map(({ 0: all, 1: text, index }) => text || inside(source, index + all.length)),
    ...[...source.matchAll(/\bmoment: ([^,}\n]+)/g)].map(([, text]) => text!),
    ...[...source.matchAll(/\bmoment = ('[^']*')/g)].map(([, text]) => text!),
  ].flatMap(namesIn);
  for (const [use, moment] of defaults)
    for (const { 0: all, index } of source.matchAll(use)) {
      const given = all.endsWith('(') ? inside(source, index + all.length - 1) : attributes(source, index);
      if (!/\bmoment\b/.test(given)) asked.push(moment);
    }
  return asked;
}

/** Bileşenin kendisi ve kullandığı ortak parçalar. Başka bileşenin istediği an onun kendi satırındadır. */
function askedBy(platform: Platform, present: (path: string) => boolean): Map<MomentName, Set<string>> {
  const src = `packages/${platform}/src`;
  // Yazılmayan anı söyleyen yardımcının kendisi hiçbir an istemez.
  const doors = ['press', 'choice'];
  const cache = new Map<string, MomentName[]>();
  const read = (path: string): MomentName[] => {
    const known = cache.get(path);
    if (known) return known;
    cache.set(path, []);
    const source = readFileSync(root + path, 'utf8');
    const helpers = [...source.matchAll(/from '\.\.?\/(?:internal\/)?([\w-]+\.tsx?)'/g)].map(([, file]) => `${src}/internal/${file}`).filter((file) => existsSync(root + file));
    const own = doors.some((door) => path.startsWith(`${src}/internal/${door}.`)) ? [] : askedIn(source);
    const all = [...new Set([...own, ...helpers.flatMap(read)])];
    cache.set(path, all);
    return all;
  };
  const found = new Map<MomentName, Set<string>>(momentNames.map((name) => [name, new Set()]));
  for (const entry of readdirSync(root + src, { withFileTypes: true })) {
    if (!entry.isDirectory() || !/^[A-Z]/.test(entry.name)) continue;
    const files = readdirSync(`${root}${src}/${entry.name}`).filter((file) => /\.tsx?$/.test(file) && !file.includes('.test.'));
    for (const file of files.map((name) => `${src}/${entry.name}/${name}`).filter(present)) for (const moment of read(file)) found.get(moment)!.add(entry.name);
  }
  for (const [component, moments] of Object.entries(told)) for (const moment of moments) found.get(moment)!.add(component);
  return found;
}

const say = (list: readonly string[]) => list.join(', ');
const row = (...cells: string[]) => `| ${cells.join(' | ')} |`;
const table = (head: string[], rows: string[][]) => [row(...head), row(...head.map(() => '---')), ...rows.map((cells) => row(...cells))].join('\n');

export function soundTable(present: (path: string) => boolean = () => true): string {
  const file = <T>(path: string) => JSON.parse(readFileSync(`${root}brands/${defaultBrand.id}/${path}`, 'utf8')) as T;
  const sounds = file<Record<string, SoundEntry>>('sounds/sounds.json');
  const { feels, moments } = file<HapticsFile>('haptics/haptics.json');
  const music = file<Record<string, MusicEntry>>('music/music.json');
  const asked = Object.fromEntries(platforms.map((platform) => [platform, askedBy(platform, present)])) as Record<Platform, Map<MomentName, Set<string>>>;

  /** İki kütüphanede de isteyen önce, yalnızca birinde isteyen platformuyla. */
  const players = (moment: MomentName): string => {
    const [web, native] = platforms.map((platform) => asked[platform].get(moment)!) as [Set<string>, Set<string>];
    const all = [...new Set([...web, ...native])].sort();
    const text = say(all.map((name) => (web.has(name) && native.has(name) ? name : `${name} (${web.has(name) ? 'web' : 'native'})`)));
    return quietInside.includes(moment) ? `${text}, tek başına kullanılırsa` : text;
  };
  // Tarayıcı, sayfaya dokunulmadan ses çalmaz; açılış ekranı çoğu zaman ondan önce gelir.
  const plays = (moment: MomentName, platform: Platform) => (asked[platform].get(moment)!.size === 0 ? 'yok' : moment === 'app-open' && platform === 'react' ? 'sayfaya dokunulduysa' : 'çalar');
  const feelOf = (moment: MomentName) => (moments[moment] ? `\`${moments[moment]}\`` : 'yok');
  const effects = momentNames.flatMap((moment) => {
    const { files = [], when = '' } = sounds[moment] ?? {};
    const away = outside[moment];
    if (files.length > 0 && !away && !players(moment)) throw new Error(`"${moment}" sesini hiçbir bileşen istemiyor. scripts/lib/sound-table.ts`);
    return files.map((name) => [`${name}.m4a`, `\`${moment}\``, away ?? players(moment), when, feelOf(moment), ...platforms.map((platform) => (away ? 'yok' : plays(moment, platform)))]);
  });
  const tracks = Object.entries(music).map(([name, { file: track, when }]) => [`${track}.m4a`, `\`${name}\``, 'uygulama, `createMusic()`', when, 'yok', 'çalar', 'çalar']);
  const still = momentNames.filter((moment) => !sounds[moment]);
  const beats = (list: readonly (readonly [number, number | string])[]) => say(list.map(([at, how]) => `${at}: ${how}`));

  return `<!-- scripts/index.ts yazar, elle değiştirme. Sesler ve titreşim: brands/${defaultBrand.id}. Bileşenler: iki kütüphanenin kaynağı. -->

# Ses eşleşmesi

${effects.length + tracks.length} dosya: ${effects.length} efekt, ${tracks.length} müzik. Her satır bir dosyadır. Aynı kod adını taşıyan satırlar çeşittir, sırayla çalar. Marka kitindeki dosya adlarının başında bir de \`${defaultBrand.name}-ses-\` ya da \`${defaultBrand.name}-muzik-\` vardır.

Efekt, titreşim ve müzik baştan kapalıdır. Bileşen anı kendisi ister, uygulama hiçbir ses için kod yazmaz. Kelime çalarken ve kayıt sürerken hiçbiri çalmaz.

Oynatıcının kuralları: [0016](../decisions/0016-an-ve-oynatici.md).

## Dosyalar

${table(['Dosya', 'Kod adı', 'Çalan bileşen', 'An', 'Titreşim', 'Web', 'Native'], [...effects, ...tracks])}

## Titreşimler

Vuruşlar anın başından sayılır: \`116: 24\`, 116. ms'de 24 ms. Web'de yalnızca Android'deki Chrome titrer.

${table(['Ad', 'Web', 'iPhone', 'Android', 'Anlar'], Object.entries(feels).map(([name, { web, ios, android }]) => [`\`${name}\``, beats(web), beats(ios), beats(android), say(momentNames.filter((moment) => moments[moment] === name).map((moment) => `\`${moment}\``))]))}

## Sesi olmayan anlar

${table(['Kod adı', 'İsteyen bileşen', 'Titreşim'], still.map((moment) => [`\`${moment}\``, players(moment), feelOf(moment)]))}
`;
}
