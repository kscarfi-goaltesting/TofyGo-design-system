/**
 * Marka kitindeki kaynaklar ve her birinin hangi çizim olduğu. Kit yalnızca okunur.
 * Adları marka klasörü verir (pictures.json, character.json, logo.json); burada kitteki karşılıkları ve küçültme ayarları durur.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { familiesOf } from '../../../../packages/brand/build/art.ts';
import { readBrand, root } from '../../../../packages/brand/build/read.ts';

export const brand = readBrand('tofygo');

export const kitRepository = 'goal-testing-development/tofygo-branding-website';
/** Dosyaların alındığı commit. Kit güncellenince burası da değişir. */
export const kitCommit = '6942ec9';
export const kitRepo = resolve(process.env['TOFYGO_BRAND'] ?? join(root, '../tofygo-branding-website'));
export const kitRoot = join(kitRepo, 'site/kit');
/** Kit bu makinede yoksa nedeni. Ona bakan test bununla atlanır. */
export const withoutKit = existsSync(kitRoot) ? false : `Marka kiti bu makinede yok: ${kitRoot}`;

/** Kitin beklenen commit'te ve değişmemiş durduğunu denetler, tam adını verir. */
export function assertKitCommit(): string {
  if (withoutKit) throw new Error(`${withoutKit}. Yolu TOFYGO_BRAND ile ver.`);
  // Kilitsiz: `git status` kitin dizinini tazelemeye kalkmasın.
  const git = (...args: string[]): string => execFileSync('git', ['--no-optional-locks', '-C', kitRepo, ...args], { encoding: 'utf8' }).trim();
  const commit = git('rev-parse', 'HEAD');
  if (!commit.startsWith(kitCommit)) throw new Error(`Marka kiti ${commit.slice(0, 7)} commit'inde, beklenen ${kitCommit}.`);
  if (git('status', '--porcelain', '--', 'site/kit')) throw new Error('Marka kitinde kaydedilmemiş değişiklik var.');
  return commit;
}

/** `path`, `site/kit/` içindeki yoldur. */
export const readKit = (path: string): Buffer => readFileSync(join(kitRoot, path));

export type Family = 'logo' | 'lockup' | 'stamp' | 'printed-stamp' | 'scene' | 'city-view' | 'word' | 'neighbour' | 'pose' | 'pattern' | 'arrow';

export interface Simplify {
  /** Yeni eğrinin özgünden uzaklaşabileceği en büyük mesafe, çizimin kendi biriminde. */
  readonly tolerance: number;
  /** Tam sayı ızgarasının sıklığı: 2 ise koordinatlar yarım birime yuvarlanır. */
  readonly grid: number;
}

export interface Crop {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

interface Named<F extends string> {
  readonly family: F;
  readonly name: string;
  /** Marka klasöründeki yeri, uzantısız. */
  readonly path: string;
  /** `site/kit/` içindeki yol. */
  readonly source: string;
}

export interface Drawing extends Named<Family> {
  readonly simplify?: Simplify;
  readonly crop?: Crop;
  /** Üstten ve alttan kırpılan birim; yanlardan orana göre. Kitteki sahnelerin son satırında ve sütununda alttaki zemin görünür. */
  readonly trim?: number;
  /** Çizimden tek parça alınıyorsa: ilk çizim öğesi olan simge ve kutusu. */
  readonly part?: 'icon';
  /** Özgünle karşılaştırılırken en uzun kenar (piksel). */
  readonly compareSize: number;
  /** Telefon resminin en uzun kenarı (piksel, üç kat çözünürlük). Yoksa resim üretilmez. */
  readonly nativeSize?: number;
}

/** Kitte yalnızca piksel olarak duran görsel. */
export interface Picture extends Named<'emblem-window' | 'teaching'> {
  readonly width: number;
  readonly height: number;
}

/** Ailenin marka klasöründeki her çizimi için bir kaynak. Adı başka bir dosyayı gösteriyorsa kaynak o dosyadır. */
function all<F extends string, T>(family: F, settings: (name: string) => T): (T & Omit<Named<F>, 'source'>)[] {
  const { names, files, from } = familiesOf(brand).find(({ name }) => name === family)!;
  return [...new Set(names.map((name) => files?.[name] ?? name))].map((name) => ({ family, name, path: `${from}/${name}`, ...settings(name) }));
}
/** Adın kitteki karşılığı. Yeni ad önce buradaki tabloya eklenir. */
function inKit(files: Readonly<Record<string, string>>, name: string): string {
  const file = files[name];
  if (file === undefined) throw new Error(`"${name}" adının kitteki karşılığı art/kit.ts içinde yazılı değil.`);
  return file;
}

const cityFiles = { istanbul: 'istanbul', london: 'londra', 'new-york': 'new-york', tokyo: 'tokyo', lisbon: 'lizbon', cairo: 'kahire', rio: 'rio', seoul: 'seul' };
const logoFiles = { primary: 'ana', 'on-dark': 'koyu-zemin', 'mono-light': 'tek-renk-beyaz', 'mono-dark': 'tek-renk-koyu' };
const lockupFiles = {
  horizontal: 'ikonlu-yatay',
  'horizontal-on-dark': 'ikonlu-yatay-koyu-zemin',
  stacked: 'ikonlu-dikey',
  'stacked-on-dark': 'ikonlu-dikey-koyu-zemin',
  'app-icon': 'ikonlu-yatay',
};
const neighbourFiles = {
  'father-and-child': 'baba-ve-cocuk',
  'teen-with-ball': 'basketbolcu-genc',
  'child-on-bicycle': 'bisikletli-cocuk',
  'grandmother-with-flowers': 'cicek-sulayan-nine',
  'woman-with-bread': 'ekmek-alan-kadin',
  'grandfather-reading': 'kitap-okuyan-dede',
  'woman-at-market': 'pazardaki-kadin',
  'girl-with-umbrella': 'semsiyeli-kiz',
};
const poseFiles = {
  passport: 'R17-defter-uzatma',
  suitcase: 'R17-valiz',
  map: 'R17-harita-okuma',
  waiting: 'R17-bekleme',
  reading: 'R4B-okuma',
  writing: 'R4B-yazma',
  sign: 'R4C-bos-levha',
  istanbul: 'R5-istanbul',
  london: 'R5-londra',
  'new-york': 'R5-new-york',
  tokyo: 'R5-tokyo',
};
const patternFiles = { night: 'gece', day: 'gunduz' };
const arrowFiles = { straight: 'duz', curved: 'kavisli', short: 'kisa' };
const windowFiles = { empty: 'bos', tofy: 'tofy', 'tofy-light-pad': 'tofy-acik-yastik' };
const teachingFiles = {
  museum: 'louvre',
  greenhouse: 'botanik-bahcesi',
  telescope: 'gece-teleskop',
  station: 'tren-istasyonu',
  'ant-nest': 'karinca-yuvasi',
  'lake-van-1': 'van-golu-1',
  'lake-van-2': 'van-golu-2',
  'lake-van-3': 'van-golu-3',
  'lake-van-4': 'van-golu-4',
};

/** Şehir sahnesinin kitteki boyu. Gece treni ve harita bunun bir buçuk katıdır; oran aynıdır. */
const sceneSize = { width: 3344, height: 1882 };
/** Dördü elle yazılmıştır, sadeleştirme istemez. */
const stampSimplify = (city: string) => (['istanbul', 'london', 'new-york', 'tokyo'].includes(city) ? {} : { simplify: { tolerance: 0.1, grid: 5 } });
/** Şehir penceresinin parçasında görünen kesit: sahnenin tam yüksekliği, ortasında şehrin odak yeri. */
function cityCrop(city: string): Crop {
  const { width, height } = brand.emblem!.view!;
  const { focusX } = brand.pictures.cities[city] as unknown as { focusX: number };
  return { x: Math.round(focusX * sceneSize.width - width / 2), y: (sceneSize.height - height) / 2, width, height };
}

export const drawings: readonly Drawing[] = [
  ...all('logo', (name) => ({ source: `logo/TofyGo-logo-${inKit(logoFiles, name)}.svg`, compareSize: 1280, nativeSize: 960 })),
  ...all('lockup', (name) => ({
    source: `logo/TofyGo-logo-${inKit(lockupFiles, name)}.svg`,
    simplify: { tolerance: 1.6, grid: 1 },
    ...(name === 'app-icon' ? { part: 'icon' as const, compareSize: 512, nativeSize: 384 } : { compareSize: name.startsWith('horizontal') ? 1804 : 1280, nativeSize: 960 }),
  })),
  ...all('stamp', (name) => ({ source: `damga/duz/TofyGo-damga-${inKit(cityFiles, name)}-duz.svg`, ...stampSimplify(name), compareSize: 800, nativeSize: 720 })),
  ...all('printed-stamp', (name) => ({ source: `damga/TofyGo-damga-${inKit(cityFiles, name)}.svg`, ...stampSimplify(name), compareSize: 800, nativeSize: 720 })),
  ...all('scene', (name) => ({
    ...(name in cityFiles
      ? { source: `sahne/TofyGo-sahne-${inKit(cityFiles, name)}.svg`, simplify: { tolerance: 0.3, grid: 2 }, trim: 3 }
      : { source: `sahne/TofyGo-${inKit({ 'night-train': 'gece-treni', 'world-map': 'dunya-haritasi' }, name)}.svg`, simplify: { tolerance: 0.45, grid: 1.5 }, trim: 4.5 }),
    compareSize: 1672,
    nativeSize: 1674,
  })),
  ...all('city-view', (name) => ({ source: `sahne/TofyGo-sahne-${inKit(cityFiles, name)}.svg`, simplify: { tolerance: 0.9, grid: 1 }, crop: cityCrop(name), compareSize: 600, nativeSize: 600 })),
  ...all('word', (name) => ({ source: `cizim/kelime/svg/TofyGo-kelime-${name}.svg`, simplify: { tolerance: 0.3, grid: 2 }, compareSize: 900, nativeSize: 720 })),
  ...all('neighbour', (name) => ({ source: `cizim/komsu/svg/TofyGo-komsu-${inKit(neighbourFiles, name)}.svg`, simplify: { tolerance: 0.3, grid: 2 }, compareSize: 1200, nativeSize: 960 })),
  ...all('pose', (name) => ({ source: `tofy/svg/TofyGo-${inKit(poseFiles, name)}.svg`, simplify: { tolerance: 0.3, grid: 2 }, compareSize: 1200, nativeSize: 1200 })),
  ...all('pattern', (name) => ({ source: `iz/TofyGo-desen-${inKit(patternFiles, name)}.svg`, compareSize: 704, nativeSize: 1056 })),
  ...all('arrow', (name) => ({ source: `ogretim/TofyGo-ogretim-ok-${inKit(arrowFiles, name)}.svg`, compareSize: 800 })),
];

export const pictures: readonly Picture[] = [
  ...all('emblem-window', (name) => ({ source: `iz/TofyGo-pencere-${inKit(windowFiles, name)}.png`, width: 1200, height: 1010 })),
  ...all('teaching', (name) => ({ source: `ogretim/TofyGo-ogretim-${inKit(teachingFiles, name)}.jpg`, width: 1200, height: 900 })),
];

/** Uygulamanın ve sitelerin simge dosyaları, `app-icon/` içindeki adlarıyla. Olduğu gibi kopyalanır, küçültülmez. */
export const iconFiles: Readonly<Record<string, string>> = {
  'ios-1024.png': 'uygulama-ikonu/TofyGo-ikon-ios-1024.png',
  'ios-dark-1024.png': 'uygulama-ikonu/TofyGo-ikon-ios-koyu-1024.png',
  'ios-tinted-1024.png': 'uygulama-ikonu/TofyGo-ikon-ios-renkli-1024.png',
  'android-foreground-432.png': 'uygulama-ikonu/TofyGo-ikon-android-on-katman-432.png',
  'android-background-432.png': 'uygulama-ikonu/TofyGo-ikon-android-arka-katman-432.png',
  'android-monochrome-432.png': 'uygulama-ikonu/TofyGo-ikon-android-tek-renk-432.png',
  'google-play-512.png': 'uygulama-ikonu/TofyGo-ikon-google-play-512.png',
  'favicon.svg': 'favicon/favicon.svg',
  'favicon.ico': 'favicon/favicon.ico',
  'apple-touch-icon.png': 'favicon/apple-touch-icon.png',
  'icon-192.png': 'favicon/icon-192.png',
  'icon-512.png': 'favicon/icon-512.png',
  'icon-maskable-192.png': 'favicon/icon-maskable-192.png',
  'icon-maskable-512.png': 'favicon/icon-maskable-512.png',
};

/**
 * Sesler ve müzik, marka klasöründeki adlarıyla. Olduğu gibi kopyalanır: `.m4a` (AAC) iPhone'da, Android'de ve bütün tarayıcılarda çalar.
 * `.ogg` beşte bir küçüktür ama eski iPhone ve iPad'de çalmaz.
 */
export function recordings(): Record<string, string> {
  const inside = readdirSync(join(kitRoot, 'ses/m4a'), { recursive: true, encoding: 'utf8' });
  const sourceOf = (file: string): string => {
    const found = inside.find((path) => path.endsWith(`/TofyGo-${file}.m4a`));
    if (!found) throw new Error(`Kitte ses yok: TofyGo-${file}.m4a`);
    return `ses/m4a/${found}`;
  };
  const sounds = new Set(Object.values(brand.sounds ?? {}).flatMap(({ files }) => files));
  const music = Object.values(brand.music ?? {}).map(({ file }) => file);
  return Object.fromEntries([...[...sounds].map((file) => [`sounds/${file}.m4a`, sourceOf(`ses-${file}`)]), ...music.map((file) => [`music/${file}.m4a`, sourceOf(`muzik-${file}`)])]);
}

/** Pati izi. Sayıları emblem/emblem.json içindedir. */
export const emblemFile = 'pati/TofyGo-pati-koyu.svg';

/** Fontların özgün dosyaları, `fonts.json` içindeki dosya adıyla. */
export const fontSource = (file: string): string =>
  inKit({ 'Baloo2-Bold': 'font/ttf/Baloo2-Bold.ttf', 'AtkinsonNext-Regular': 'font/ttf/AtkinsonHyperlegibleNext-Regular.ttf', 'AtkinsonNext-Bold': 'font/ttf/AtkinsonHyperlegibleNext-Bold.ttf' }, file);
