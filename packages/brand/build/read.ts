// Marka klasörünü okur: `brands/<id>/`. Eksik dosya burada hata vermez; ne eksikse `check.ts` söyler.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

export const root = resolve(import.meta.dirname, '../../..');
/** Markaların klasörü. Başka yerde duran marka da kurulabilir: `DS_BRANDS=/yol pnpm marka acme`. */
export const brandsDir = resolve(process.env['DS_BRANDS'] ?? join(root, 'brands'));
/** Bu deponun kendi markaları. Hikâyelerin ve belgelerin sözü bunların varsayılanınındır. */
export const homeDir = join(root, 'brands');
const list = join(brandsDir, 'brands.json');
/** Üretilen dosyaları doğrudan paketlerin içine yazılan marka. Öbürleri `brands/<id>/dist` içine yazılır. */
export const defaultBrand = existsSync(list) ? (JSON.parse(readFileSync(list, 'utf8')) as { default: string }).default : '';

export const brandIds = (): string[] =>
  readdirSync(brandsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(brandsDir, entry.name, 'brand.json')))
    .map((entry) => entry.name)
    .sort((a, b) => Number(b === defaultBrand) - Number(a === defaultBrand) || a.localeCompare(b, 'en'));

export interface Text {
  en: string;
  tr: string;
}
export interface BrandFile {
  id: string;
  name: string;
  /** Yayımlanan pakette sınıf ve CSS değişkeni öneki */
  prefix: string;
  /** Yayımlanan paketlerin kapsamı: `@acme` */
  scope: string;
  /** Kontrollerin köşesi: `rounded` markanın köşe ölçeğini kullanır, `pill` hepsini hap yapar */
  shape: 'rounded' | 'pill';
  /** Tek cümle: marka kimin için, ne hissettirir */
  description: string;
  /** İngilizce, adın arkasına gelir: "a free English app for children". Yapay zekâ araçlarına söylenir. */
  about: string;
}
/** Markanın dil kuralları. Hepsi isteğe bağlıdır; dosyası olmayan markada yalnızca ortak kurallar geçerlidir. */
export interface LanguageFile {
  /** Adın yanlış yazılışları (düzenli ifade) ve doğrusu */
  spelling?: { wrong: string; right: string };
  /** Çocuğa söylenmeyen, bu markaya özgü sözler → yerine ne denir */
  child?: Record<string, string>;
  /** Kodda, rotada ve dosya adında geçmeyen sözler */
  code?: { word: string; say: string; name: string; route: string; file: string }[];
}
export interface FontFace {
  /** Dosya adı ve native'de `useFonts` ile yüklenen ad */
  file: string;
  family: string;
  weight: 400 | 700;
  /** Özgün dosya, `fonts/` klasörüne göre. Alt küme bundan çıkarılır. */
  source?: string;
  /** Değişken fontta sabitlenen eksenler: `{ "wght": 700 }` */
  axes?: Record<string, number>;
}
export interface FontsFile {
  faces: FontFace[];
  licence: string;
}
export interface Segment {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  rotate: number;
  d?: string;
}
export interface MotionEntry {
  file?: string;
  duration: number;
  loop: boolean;
  fps: number;
  frames: number;
  stillFrame: number;
  /** Hareketle birlikte istenen an */
  moment?: string;
  cues: number[];
  /** Karakter bu harekette öbürlerindekinden küçük ya da kayık duruyorsa farkı: boyun oranı ve kayması, karenin oranı olarak. Koluna ya da zıplamasına yer açan harekette olur. Verilmezse öbürleriyle aynıdır. */
  stand?: { scale: number; x: number; y: number };
  alt: Text;
  use: string;
  avoid: string;
}
export interface EmblemFile {
  /** Amblemin adı: örnek cümlelerde "Fill the leaf" gibi geçer. */
  name: { en: string; tr: string };
  viewBox: string;
  /** Çizimin görünen kutusu: küçük işaret ve ikon bununla ortalanır. Verilmezse hesaplanır. */
  box?: { x: number; y: number; width: number; height: number };
  base?: string;
  segments: Segment[];
  /** Gövdenin içine sığan elips. Verilmezse ilk parçanın ortasıdır. */
  core?: Pick<Segment, 'cx' | 'cy' | 'rx' | 'ry'>;
  window?: { segmentScale: number; frame: number; minWidth: number; label?: { x: number; y: number; width: number; height: number } };
  view?: { width: number; height: number };
  motions?: Record<string, MotionEntry>;
}
export interface PoseEntry {
  alt: string;
  altTr: string;
  aspectRatio: number;
  file?: string;
  /** Yalnızca `welcome` pozunda: elindeki pasaportun yeri. Ekran geçişi pasaportu oradan kaldırır. Elinde pasaport yoksa yazılmaz. */
  passport?: { x: number; y: number; width: number; height: number; turn: number; lean: number; corner: number };
}
export interface CharacterFile {
  name: string;
  /** Kollar hareket sırasında duruştan yana en çok bu kadar açılır, karenin oranı olarak. Verilmezse 0,01. Tam ekranda bu yer bırakılır, kol kesilmez. */
  reach?: number;
  motions: Record<string, MotionEntry>;
  poses: Record<string, PoseEntry>;
}
export interface LogoFile {
  viewBox: string;
  width: number;
  height: number;
  gap: number;
  icon: { horizontal: number; stacked: number };
  letters: { first: string; second?: string };
  colors: Record<string, [string, string]>;
  lockups: string[];
  forSurface: Record<string, string>;
  /** Harf yollarının doldurma kuralı. Verilmezse SVG'nin kendi kuralı (`nonzero`) geçerlidir. */
  fillRule?: 'evenodd';
}
export interface PicturesFile {
  cities: Record<string, { name: string; ground: string; [key: string]: unknown }>;
  firstCities: string[];
  dayTimes: string[];
  scenes: Record<string, { alt: string; altTr: string }>;
  sceneAspectRatio: number;
  /** Damganın dış çizgisi, `0 0 400 400` içinde bir yol. Yazılmazsa köşesi markanın ölçeğinden çıkar. */
  stampOutline?: string;
  words: Record<string, { en: string; tr: string; alt: string }>;
  /** Çizimi olmayan kelimenin yerini tutan Solar Bold ikonu. Adı kelimeyle aynıysa yazılmaz. */
  wordIcons?: Record<string, string>;
  neighbours?: Record<string, { alt: string; altTr: string }>;
  teaching?: Record<string, { alt: string; altTr: string }>;
  teachingSeries?: Record<string, string[]>;
  patterns?: string[];
  windows?: string[];
  arrows?: string[];
}
export interface SoundEntry {
  files: string[];
  kind: string;
  level: number;
  gain: number;
  duration: number;
  audible: number;
  /** Duyulmaya başladığı yer, ms. Yazılmazsa dosyanın başıdır. */
  from?: number;
  /** Sesin vurduğu yerler, ms. Süzülen seste başladığı yer. Titreşim bunların üstüne düşer. */
  beats?: number[];
  when: string;
}
/** Bir hissin üç dili. Vuruşlar sırayladır, ilk sayı anın başından ms'dir. */
export interface FeelEntry {
  /** `[at, süre]`: titreşimin kaç ms sürdüğü */
  web: [at: number, length: number][];
  /** `[at, stil]`: `rigid`, `soft`, `selection` gibi */
  ios: [at: number, style: string][];
  /** `[at, sabit]`: `virtual-key`, `confirm` gibi */
  android: [at: number, effect: string][];
}
/** Markanın titreşim dili. Burada yazmayan an titremez. */
export interface HapticsFile {
  feels: Record<string, FeelEntry>;
  /** An → his */
  moments: Record<string, string>;
}
export interface MusicEntry {
  file: string;
  /** Ne zaman çalar */
  when: string;
  /** Bir turun süresi, ms. Dosya bu kadarda başına döner. */
  duration: number;
  /** Düzeyi, LUFS */
  level: number;
  /** En yüksek noktası, dBTP */
  peak: number;
}
/** Markanın kendi cümleleri: öbek → anahtar → cümle. Sayıya göre değişen cümle iki satırdır. */
export type MessagesFile = Record<string, Record<string, string | { one: string; other: string }>>;

export interface Brand {
  id: string;
  dir: string;
  /** Dosyanın tam yolu */
  path: (...parts: string[]) => string;
  has: (...parts: string[]) => boolean;
  json: BrandFile;
  fonts: FontsFile;
  logo: LogoFile;
  emblem?: EmblemFile;
  character?: CharacterFile;
  pictures: PicturesFile;
  sounds?: Record<string, SoundEntry>;
  haptics?: HapticsFile;
  music?: Record<string, MusicEntry>;
  messages: { en: MessagesFile; tr: MessagesFile };
  language: LanguageFile;
}

export class BrandError extends Error {
  override name = 'BrandError';
}

export function readBrand(id: string, folder = brandsDir): Brand {
  const dir = join(folder, id);
  const path = (...parts: string[]) => join(dir, ...parts);
  const has = (...parts: string[]) => existsSync(path(...parts));
  const read = <T>(file: string): T | undefined => {
    if (!has(file)) return undefined;
    try {
      return JSON.parse(readFileSync(path(file), 'utf8')) as T;
    } catch (error) {
      throw new BrandError(`brands/${id}/${file}: JSON okunamadı. ${(error as Error).message}`);
    }
  };
  if (!has('brand.json')) throw new BrandError(`brands/${id}/brand.json yok. Yeni marka: pnpm marka:yeni ${id}`);
  const emblem = read<EmblemFile>('emblem/emblem.json');
  const character = read<CharacterFile>('character/character.json');
  const sounds = read<Record<string, SoundEntry>>('sounds/sounds.json');
  const haptics = read<HapticsFile>('haptics/haptics.json');
  const music = read<Record<string, MusicEntry>>('music/music.json');
  return {
    id,
    dir,
    path,
    has,
    json: read<BrandFile>('brand.json')!,
    fonts: read<FontsFile>('fonts/fonts.json') ?? { faces: [], licence: '' },
    logo: read<LogoFile>('logo/logo.json') ?? ({ letters: {}, colors: {}, lockups: [], forSurface: {} } as unknown as LogoFile),
    ...(emblem && { emblem }),
    ...(character && { character }),
    pictures: { cities: {}, firstCities: [], dayTimes: ['morning', 'noon', 'afternoon', 'evening'], scenes: {}, sceneAspectRatio: 1.777, words: {}, ...read<PicturesFile>('pictures/pictures.json') },
    ...(sounds && { sounds }),
    ...(haptics && { haptics }),
    ...(music && { music }),
    messages: { en: read<MessagesFile>('messages/en.json') ?? {}, tr: read<MessagesFile>('messages/tr.json') ?? {} },
    language: read<LanguageFile>('language.json') ?? {},
  };
}
