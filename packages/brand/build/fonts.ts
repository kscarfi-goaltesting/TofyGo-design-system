// Fontların web ve native sürümleri. Kaynağı `fonts/fonts.json` gösterir: `"source": "source/Font.ttf"`, değişken fontta `"axes": { "wght": 700 }`.
//   pnpm marka:font acme
//
// Web: önce yalnızca İngilizce, Türkçe ve Batı Avrupa harfleri iner; Lehçe, Çekçe, Rumence gibi dillerin harfleri ayrı
// dosyadadır ve sayfada geçerse iner. Native: Latin harflerinin tamamı. Yedek yüzler asıl fontla aynı yeri kaplar.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import subsetFont from 'subset-font';
import { readBrand, type FontFace } from './read.ts';
import { readFont, type SfntFont } from './sfnt.ts';

const between = (first: number, last: number): string => Array.from({ length: last - first + 1 }, (_, index) => String.fromCodePoint(first + index)).join('');

/** Her sayfada inen harfler. */
export const baseCharacters = [between(0x20, 0x7e), between(0xa0, 0xff), 'ĞğİıŞşŒœŸẞ', '‐–—‘’‚“”„†‡•…‰′″‹›€₺™←↑→↓↔−×÷≈≠≤≥', '\u2009\u200a\u202f'].join('');
/** Yalnızca sayfada geçerse inen harfler. */
export const extendedCharacters = [...between(0x100, 0x17f), ...'ȘșȚț'].filter((letter) => !baseCharacters.includes(letter)).join('');

/** Hizalı rakam, kesir, Türkçe i ve harf aralığı kalır; kullanılmayan süs biçimleri atılır. */
const features = ['kern', 'liga', 'ccmp', 'locl', 'mark', 'mkmk', 'tnum', 'pnum', 'frac', 'numr', 'dnom', 'case'];
/** Telif ve lisans satırları dosyanın içinde kalır. */
const licenceNames = [0, 13, 14];

export interface BuiltFont {
  face: FontFace;
  /** İlk inen dosya */
  base: Buffer;
  /** Sayfada geçerse inen dosya */
  extended: Buffer;
  native: Buffer;
  source: SfntFont;
  baseRange: string;
  extendedRange: string;
}

const present = (font: SfntFont, text: string): string => [...text].filter((letter) => font.codepoints.has(letter.codePointAt(0)!)).join('');

export async function buildFont(face: FontFace, bytes: Uint8Array): Promise<BuiltFont> {
  const common = { keepFeatures: features, preserveNameIds: licenceNames, ...(face.axes && { variationAxes: face.axes }) } as const;
  // Değişken fontun ölçüsü ağırlıkla değişir: önce istenen ağırlık çıkarılır, ölçü ondan okunur.
  const all = readFont(bytes);
  const latin = [...all.codepoints].filter((code) => code < 0x900 || (code >= 0x1e00 && code < 0xa000)).map((code) => String.fromCodePoint(code)).join('');
  const native = await subsetFont(bytes, latin, { targetFormat: 'sfnt', ...common });
  const source = face.axes ? readFont(native) : all;
  const [base, extended] = [present(all, baseCharacters), present(all, extendedCharacters)];
  const web = { targetFormat: 'woff2', ...common } as const;
  return { face, source, native, base: await subsetFont(bytes, base, web), extended: await subsetFont(bytes, extended, web), baseRange: unicodeRange(base), extendedRange: unicodeRange(extended) };
}

export function unicodeRange(text: string): string {
  const codes = [...new Set([...text].map((letter) => letter.codePointAt(0)!))].sort((a, b) => a - b);
  const hex = (value: number): string => value.toString(16).toUpperCase();
  const ranges: [first: number, last: number][] = [];
  for (const code of codes) {
    const open = ranges.at(-1);
    if (open && code === open[1] + 1) open[1] = code;
    else ranges.push([code, code]);
  }
  return ranges.map(([first, last]) => (first === last ? `U+${hex(first)}` : `U+${hex(first)}-${hex(last)}`)).join(', ');
}

/** Harf genişliğinin ortalaması bu cümlelerden alınır: arayüzdeki gibi kısa İngilizce ve Türkçe. */
const sampleText = [
  'Listen once more. Which one is the bus? Take your time. Not yet. New word! Good morning, Istanbul.',
  'Tap the word you hear. The girl is under the umbrella. Where is the dog? It is on the bridge.',
  'Çocuğun bugün okuduğu ve dinlediği kelimeler burada durur. Hesabını dilediğin zaman silebilirsin.',
  'Ders yaklaşık on dakika sürer. Yeni bir şehir açıldığında sana haber veririz. Ayarlar ve bildirimler.',
].join(' ');

const averageAdvance = (font: SfntFont): number => {
  const widths = [...sampleText].map((letter) => font.advance(letter.codePointAt(0)!)).filter((width) => width !== null);
  return widths.reduce((sum, width) => sum + width, 0) / widths.length;
};

/** Liberation Sans, Arial ile aynı harf genişliklerine sahiptir ve Linux'ta hazır gelir. */
const arialLike = { 400: '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf', 700: '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf' } as const;
const localNames = {
  400: ['Arial', 'ArialMT', 'Liberation Sans', 'Roboto', 'Helvetica Neue'],
  700: ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'Roboto Bold', 'Roboto-Bold', 'Helvetica Neue Bold'],
} as const;

export const fallbackFamily = (family: string): string => `${family} Fallback`;

function fallbackFace({ face, source }: BuiltFont): string {
  const path = arialLike[face.weight];
  if (!existsSync(path)) throw new Error(`Yedek font ölçüsü için ${path} gerekiyor (fonts-liberation paketi).`);
  const adjust = averageAdvance(source) / averageAdvance(readFont(readFileSync(path)));
  const { ascent, descent, lineGap, unitsPerEm } = source.metrics;
  const percent = (value: number): string => `${(value * 100).toFixed(2)}%`;
  const override = (value: number): string => percent(value / unitsPerEm / adjust);
  return `@font-face {
  font-family: "${fallbackFamily(face.family)}";
  font-style: normal;
  font-weight: ${face.weight};
  src: ${localNames[face.weight].map((name) => `local("${name}")`).join(', ')};
  size-adjust: ${percent(adjust)};
  ascent-override: ${override(ascent)};
  descent-override: ${override(-descent)};
  line-gap-override: ${override(lineGap)};
}`;
}

const webFace = (face: FontFace, file: string, range: string): string => `@font-face {
  font-family: "${face.family}";
  font-style: normal;
  font-weight: ${face.weight};
  font-display: swap;
  src: url("./${file}.woff2") format("woff2");
  unicode-range: ${range};
}`;

export function fontCss(fonts: readonly BuiltFont[]): string {
  const blocks = fonts.flatMap((font) => [webFace(font.face, font.face.file, font.baseRange), webFace(font.face, `${font.face.file}-ext`, font.extendedRange)]);
  const families = [...new Set(fonts.map(({ face }) => face.family))].map((family) => `   "${family}", "${fallbackFamily(family)}"`);
  return `/* Elle değiştirilmez, yazan: pnpm marka:font. Yazı ailesi sırası:
${families.join('\n')}
   Yedek yüzler asıl fontla aynı yeri kaplar; font inince satırlar kaymaz. */
${[...blocks, ...fonts.map(fallbackFace)].join('\n\n')}
`;
}

/** Fontları marka klasörüne yazar. Kaynağı marka klasöründe durmayan font, içeriğiyle verilir. */
export async function writeFonts(id: string, bytesOf?: (face: FontFace) => Uint8Array): Promise<BuiltFont[]> {
  const brand = readBrand(id);
  const read = bytesOf ?? ((face: FontFace) => {
    if (!face.source) throw new Error(`fonts/fonts.json → ${face.file}: \`source\` yok. Özgün dosyanın yolunu yaz, örneğin "source/${face.file}.ttf".`);
    return readFileSync(brand.path('fonts', face.source));
  });
  const fonts = await Promise.all(brand.fonts.faces.map((face) => buildFont(face, read(face))));
  for (const { face, base, extended, native } of fonts) {
    writeFileSync(brand.path('fonts', `${face.file}.woff2`), base);
    writeFileSync(brand.path('fonts', `${face.file}-ext.woff2`), extended);
    writeFileSync(brand.path('fonts', `${face.file}.ttf`), native);
  }
  writeFileSync(brand.path('fonts/fonts.css'), fontCss(fonts));
  return fonts;
}

if (import.meta.main) {
  const [id] = process.argv.slice(2);
  if (!id) throw new Error('Marka adı yok. Kullanım: pnpm marka:font <ad>');
  const kb = (bytes: number) => `${(bytes / 1024).toFixed(1)} KB`;
  for (const { face, base, extended, native } of await writeFonts(id)) console.log(`${face.file}: web ${kb(base.length)}, ek harfler ${kb(extended.length)}, native ${kb(native.length)}`);
}
