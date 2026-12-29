// `@ds/art` paketinin üretilen yarısı: ad listeleri, çizimler, yazı dosyaları.
import { readFileSync } from 'node:fs';
import { draftMark, stampOutline } from './city.ts';
import { BrandError, type Brand } from './read.ts';
import { camel, header, key, literal, quote, type Files } from './write.ts';

interface Family {
  /** Klasör adı ve veri klasörü */
  name: string;
  /** Marka klasöründeki yeri */
  from: string;
  names: readonly string[];
  /** Yalnızca piksel olarak duran çizim */
  pixels?: boolean;
  /** Telefon için hazır resmi yok */
  webOnly?: boolean;
  /** İstendiğinde inen parça mı? Logo ve ok kodun içindedir. */
  inline?: boolean;
  /** Uygulamayı ağırlaştırmasın diye ayrı kapıda duran aile */
  extra?: boolean;
  /** Aynı çizimi başka bir dosyadan alan adlar */
  files?: Record<string, string>;
}

const names = (record: object | undefined): string[] => Object.keys(record ?? {});

export function familiesOf({ pictures, logo, character }: Brand): Family[] {
  const poses = character?.poses ?? {};
  return [
    { name: 'stamp', from: 'pictures/stamp', names: names(pictures.cities) },
    { name: 'printed-stamp', from: 'pictures/printed-stamp', names: names(pictures.cities) },
    { name: 'scene', from: 'pictures/scene', names: names(pictures.scenes) },
    { name: 'city-view', from: 'pictures/city-view', names: names(pictures.cities) },
    { name: 'word', from: 'pictures/word', names: names(pictures.words) },
    { name: 'logo', from: 'logo', names: names(logo.colors), inline: true },
    { name: 'lockup', from: 'logo/lockup', names: logo.lockups },
    { name: 'neighbour', from: 'pictures/neighbour', names: names(pictures.neighbours) },
    { name: 'pose', from: 'character/pose', names: names(poses), files: Object.fromEntries(Object.entries(poses).flatMap(([name, pose]) => (pose.file ? [[name, pose.file]] : []))) },
    { name: 'pattern', from: 'pictures/pattern', names: pictures.patterns ?? [] },
    { name: 'arrow', from: 'pictures/arrow', names: pictures.arrows ?? [], inline: true, webOnly: true },
    { name: 'emblem-window', from: 'pictures/emblem-window', names: pictures.windows ?? [], pixels: true, extra: true },
    { name: 'teaching', from: 'pictures/teaching', names: names(pictures.teaching), pixels: true, extra: true },
  ];
}

/** WebP başlığından piksel boyunu okur (kayıplı, kayıpsız ve genişletilmiş biçim). */
export function webpSize(bytes: Buffer): { width: number; height: number } {
  const kind = bytes.toString('latin1', 12, 16);
  if (kind === 'VP8X') return { width: bytes.readUIntLE(24, 3) + 1, height: bytes.readUIntLE(27, 3) + 1 };
  if (kind === 'VP8L') {
    const bits = bytes.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
  }
  return { width: bytes.readUInt16LE(26) & 0x3fff, height: bytes.readUInt16LE(28) & 0x3fff };
}

interface NativeFile {
  family: string;
  name: string;
  file: string;
  size?: { width: number; height: number };
}

const variable = (family: string): string => `${camel(family)}Sources`;
const membersOf = (files: readonly NativeFile[], family: string) => files.filter((file) => file.family === family);

/** Metro ve Jest: dosya ancak istendiğinde `require` ile bağlanır, kullanılmayan resim okunmaz. */
const metroModule = (files: readonly NativeFile[], groups: readonly string[]): string =>
  groups.map((family) => `export const ${variable(family)} = {\n${membersOf(files, family).map(({ name, file }) => `  get ${key(name)}() {\n    return require('../${file}')\n  },\n`).join('')}}\n`).join('\n');

/** Vite gibi web derleyicileri `import` ister. Adres, native'deki gibi boyuyla birlikte verilir. */
function webModule(files: readonly NativeFile[], groups: readonly string[]): string {
  const id = (file: NativeFile): string => camel(`${file.family}-${file.name}`);
  const used = groups.flatMap((family) => membersOf(files, family));
  const record = (family: string) =>
    `export const ${variable(family)} = /* @__PURE__ */ (() => ({\n${membersOf(files, family)
      .map((file) => `  ${key(file.name)}: ${file.size ? `image(${id(file)}, ${file.size.width}, ${file.size.height})` : id(file)},\n`)
      .join('')}}))()\n`;
  return `${used.map((file) => `import ${id(file)} from '../${file.file}'\n`).join('')}
// Expo'nun web derlemesi sayı verir, Vite adres verir. İkisi de \`<Image source>\` içine konur.
const image = (source, width, height) => (typeof source === 'string' ? { uri: source, width, height } : source)

${groups.map(record).join('\n')}`;
}

function nativeTypes(files: readonly NativeFile[], groups: readonly string[]): string {
  const union = (family: string) => membersOf(files, family).map(({ name }) => `\n    | ${quote(name)}`).join('') || ' never';
  return `/** \`<Image source>\` içine olduğu gibi konur. Görsel üç kat çözünürlüktedir; boyu her zaman sen ver. */
export type NativeImage = number | { readonly uri: string; readonly width: number; readonly height: number }
${groups.includes('font') ? "\n/** Expo'nun `useFonts` işlevine konur: `useFonts(fontSources)`. */\nexport type FontFile = number | string\n" : ''}
${groups.map((family) => `export declare const ${variable(family)}: Readonly<\n  Record<${union(family)},\n    ${family === 'font' ? 'FontFile' : 'NativeImage'}\n  >\n>\n`).join('\n')}`;
}

/** Köşe basamağı → piksel. */
const radiusOf = (brand: Brand) => {
  const { ref } = JSON.parse(readFileSync(brand.path('tokens/shape.json'), 'utf8')) as { ref: { radius: Record<string, { $value: { value: number } }> } };
  return (step: number): number => ref.radius[step]!.$value.value;
};

export function artFiles(brand: Brand): Files {
  const files: Files = new Map();
  const source = header(`brands/${brand.id}`);
  const { pictures, logo, character } = brand;
  const read = (path: string): Buffer => {
    try {
      return readFileSync(brand.path(path));
    } catch {
      throw new BrandError(`brands/${brand.id}/${path} yok.`);
    }
  };
  const native: NativeFile[] = [];
  const loaders: string[] = [];
  const inline: Record<string, Record<string, string>> = {};

  for (const family of familiesOf(brand)) {
    const lines: string[] = [];
    for (const name of family.names) {
      const file = family.files?.[name] ?? name;
      const data = `data/${family.name}/${name}.js`;
      if (family.pixels) {
        const bytes = read(`${family.from}/${file}.webp`);
        files.set(`assets/${family.name}/${name}.webp`, { copy: brand.path(family.from, `${file}.webp`) });
        files.set(data, `${source}export default 'data:image/webp;base64,${bytes.toString('base64')}'\n`);
        native.push({ family: family.name, name, file: `assets/${family.name}/${name}.webp`, size: webpSize(bytes) });
      } else {
        const svg = read(`${family.from}/${file}.svg`).toString('utf8').replace(draftMark, '');
        files.set(`assets/${family.name}/${name}.svg`, svg);
        if (family.inline) (inline[family.name] ??= {})[name] = svg;
        else files.set(data, `${source}export default ${quote(svg)}\n`);
        if (!family.webOnly) {
          const bytes = read(`${family.from}/${file}.webp`);
          files.set(`assets/native/${family.name}/${name}.webp`, { copy: brand.path(family.from, `${file}.webp`) });
          native.push({ family: family.name, name, file: `assets/native/${family.name}/${name}.webp`, size: webpSize(bytes) });
        }
      }
      lines.push(`  ${key(name)}: () => import('./${data}'),\n`);
    }
    if (!family.inline) loaders.push(`export const ${camel(family.name)}Files = {\n${lines.join('')}}\n`);
  }
  for (const face of brand.fonts.faces) {
    for (const file of [`${face.file}.woff2`, `${face.file}-ext.woff2`]) if (brand.has('fonts', file)) files.set(`assets/font/${file}`, { copy: brand.path('fonts', file) });
    files.set(`assets/font/native/${face.file}.ttf`, { copy: brand.path('fonts', `${face.file}.ttf`) });
    native.push({ family: 'font', name: face.file, file: `assets/font/native/${face.file}.ttf` });
  }
  files.set('assets/font/fonts.css', { copy: brand.path('fonts/fonts.css') });
  for (const file of appIcons) if (brand.has('app-icon', file)) files.set(`assets/app-icon/${file}`, { copy: brand.path('app-icon', file) });

  const families = familiesOf(brand);
  const doors = { index: [...families.filter((f) => !f.extra && !f.webOnly).map((f) => f.name), 'font'], extra: families.filter((f) => f.extra).map((f) => f.name) };
  for (const [door, groups] of Object.entries(doors)) {
    files.set(`native/${door}.js`, source + metroModule(native, groups));
    files.set(`native/${door === 'index' ? 'web' : 'extra.web'}.js`, source + webModule(native, groups));
    files.set(`native/${door}.d.ts`, source + nativeTypes(native, groups));
  }
  files.set('files.js', `${source}// Her satır ayrı bir parçadır: çizim ancak istendiğinde iner.\n\n${loaders.join('\n')}`);
  files.set('files.d.ts', `${source}type Loaders = Readonly<Record<string, () => Promise<{ readonly default: string }>>>\n${families.filter((f) => !f.inline).map((f) => `export declare const ${camel(f.name)}Files: Loaders\n`).join('')}`);

  /** Komşunun eni bölü boyu. Çizimin kenarında saydam pay yoktur, oranı dosyasının oranıdır. */
  const ratioOf = (name: string): number => {
    const { width = 1, height = 1 } = native.find((file) => file.family === 'neighbour' && file.name === name)?.size ?? {};
    return Math.round((width / height) * 1e4) / 1e4;
  };
  const lists: Record<string, readonly string[]> = {
    cityNames: names(pictures.cities),
    firstCities: pictures.firstCities,
    sceneNames: names(pictures.scenes),
    wordNames: names(pictures.words),
    logoNames: names(logo.colors),
    lockupNames: logo.lockups,
    neighbourNames: names(pictures.neighbours),
    poseNames: names(character?.poses),
    patternNames: pictures.patterns ?? [],
    windowNames: pictures.windows ?? [],
    arrowNames: pictures.arrows ?? [],
    teachingNames: names(pictures.teaching),
  };
  const data: Record<string, unknown> = {
    cities: pictures.cities,
    dayTimes: pictures.dayTimes,
    scenes: pictures.scenes,
    sceneAspectRatio: pictures.sceneAspectRatio,
    stampOutline: pictures.stampOutline ?? stampOutline(radiusOf(brand)),
    words: pictures.words,
    neighbours: Object.fromEntries(Object.entries(pictures.neighbours ?? {}).map(([name, neighbour]) => [name, { ...neighbour, aspectRatio: ratioOf(name) }])),
    poses: Object.fromEntries(Object.entries(character?.poses ?? {}).map(([name, { file: _, passport: __, ...pose }]) => [name, pose])),
    poseRatios: Object.fromEntries(Object.entries(character?.poses ?? {}).map(([name, { aspectRatio }]) => [name, aspectRatio])),
    teachingPictures: pictures.teaching ?? {},
    teachingSeries: pictures.teachingSeries ?? {},
    logoColors: logo.colors,
    logoForSurface: logo.forSurface,
    arrows: inline['arrow'] ?? {},
  };
  files.set('index.js', source + [...Object.entries(lists), ...Object.entries(data)].map(([name, value]) => `export const ${name} = ${literal(value)}\n`).join(''));
  files.set(
    'index.d.ts',
    source +
      Object.entries(lists).map(([name, value]) => `export declare const ${name}: readonly [${value.map(quote).join(', ')}]\n`).join('') +
      Object.keys(data).map((name) => `export declare const ${name}: unknown\n`).join(''),
  );
  if (brand.has('LICENSE-THIRD-PARTY.md')) files.set('LICENSE-THIRD-PARTY.md', { copy: brand.path('LICENSE-THIRD-PARTY.md') });
  return files;
}

/** Uygulamanın ve sitelerin simge dosyaları. İlk ikisi her markada bulunur. */
export const appIcons = [
  'favicon.svg',
  'ios-1024.png',
  'ios-dark-1024.png',
  'ios-tinted-1024.png',
  'android-foreground-432.png',
  'android-background-432.png',
  'android-monochrome-432.png',
  'google-play-512.png',
  'favicon.ico',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-192.png',
  'icon-maskable-512.png',
] as const;
