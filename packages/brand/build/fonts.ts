// Fontların web ve native sürümleri.
//   pnpm marka:font acme metin=Acme.ttf                                   değişken font: iki ağırlık tek dosyadan
//   pnpm marka:font acme metin=Acme-Regular.ttf,Acme-Bold.ttf baslik=Acme-Title.ttf
//   pnpm marka:font acme                                                  `fonts/fonts.json` değişince yeniden
//
// Dosya verilince aile, ağırlık ve lisans fontun kendisinden okunur: fonts.json, tokens/type.json ve lisans listesi yazılır.
// Web: önce yalnızca İngilizce, Türkçe ve Batı Avrupa harfleri iner; Lehçe, Çekçe, Rumence gibi dillerin harfleri ayrı
// dosyadadır ve sayfada geçerse iner. Native: iki dosyanın harfleri tek dosyada. Yedek yüzler asıl fontla aynı yeri kaplar.
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import subsetFont from 'subset-font';
import { readBrand, type FontFace } from './read.ts';
import { readFont, type SfntFont } from './sfnt.ts';

const between = (first: number, last: number): string => Array.from({ length: last - first + 1 }, (_, index) => String.fromCodePoint(first + index)).join('');

/** Her sayfada inen harfler. */
export const baseCharacters = [between(0x20, 0x7e), between(0xa0, 0xff), 'ĞğİıŞşŒœŸẞ', '‐–—‘’‚“”„†‡•…‰′″‹›€₺™←↑→↓↔−×÷≈≠≤≥', '\u2009\u200a\u202f'].join('');
/** Hazır metinlerin harfleri. Fontta biri bile eksikse o harf cümlenin ortasında başka bir fontla yazılır. */
export const neededCharacters = between(0x20, 0x7e) + 'ÇçĞğİıÖöŞşÜüÂâÎîÛûé’“”…–·×';
/** Lehçe, Çekçe, Slovakça, Macarca, Rumence ve Letonca adların harfleri. Eksikse yalnızca o dillerdeki adlar başka fonta geçer. */
export const europeanCharacters = 'ĄąĆćĘęŁłŃńŚśŹźŻżČčĎďĚěŇňŘřŠšŤťŮůŽžŐőŰűĂăȘșȚțĀāĒēĢģĪīĶķĻļŅņŪū';
/** Yalnızca sayfada geçerse inen harfler. */
export const extendedCharacters = [...between(0x100, 0x17f), ...'ȘșȚț'].filter((letter) => !baseCharacters.includes(letter)).join('');

/** Harfin üstüne ve altına ayrı yazılan işaretler. */
const marks = between(0x300, 0x36f);

/** Bileşenlerin kullandıkları kalır: hizalı rakam, Türkçe i, harf aralığı, ayrı yazılan işaretler. Geri kalan her biçim telefona boşuna iner. */
const features = ['kern', 'liga', 'ccmp', 'locl', 'mark', 'mkmk', 'tnum'];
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
/** Metnin fontta olmayan harfleri. */
export const lackingCharacters = (font: SfntFont, text: string): string[] => [...text].filter((letter) => !font.codepoints.has(letter.codePointAt(0)!));

export async function buildFont(face: FontFace, bytes: Uint8Array): Promise<BuiltFont> {
  const common = { keepFeatures: features, preserveNameIds: licenceNames, ...(face.axes && { variationAxes: face.axes }) } as const;
  // Değişken fontun ölçüsü ağırlıkla değişir: önce istenen ağırlık çıkarılır, ölçü ondan okunur.
  const all = readFont(bytes);
  const [base, extended] = [present(all, baseCharacters), present(all, extendedCharacters)];
  const native = await subsetFont(bytes, base + extended + present(all, marks), { targetFormat: 'sfnt', ...common });
  const source = face.axes ? readFont(native) : all;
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

type Role = 'title' | 'text';
interface Given {
  face: FontFace;
  path: string;
  font: SfntFont;
}

/** Verilen dosyalardan istenen ağırlıklar. Değişken font ikisini de tek başına verir. */
function facesOf(paths: readonly string[], weights: readonly (400 | 700)[]): Given[] {
  const fonts = paths.map((path) => {
    if (!existsSync(path)) throw new Error(`${path} yok.`);
    if (!/\.(?:ttf|otf)$/i.test(path)) throw new Error(`${basename(path)}: TTF ya da OTF ver. Web dosyasını komut kendisi çıkarır.`);
    return { path, font: readFont(readFileSync(path)) };
  });
  return weights.map((weight) => {
    const [found] = fonts.filter(({ font }) => font.weight === weight || (font.axes.has('wght') && weight >= font.axes.get('wght')![0] && weight <= font.axes.get('wght')![2]));
    if (!found) throw new Error(`${paths.map((path) => basename(path)).join(', ')}: ${weight} ağırlığı yok. ${weight === 400 ? 'Normal' : 'Kalın'} kesimi virgülle ekle.`);
    const { font, path } = found;
    const lacking = lackingCharacters(font, neededCharacters);
    if (lacking.length) throw new Error(`${basename(path)}: fontta şu harfler yok: ${lacking.join(' ')}. Metinler bu harflerde başka bir fonta geçer. Türkçe harfleri tam bir font ver.`);
    const family = font.about.family.trim();
    if (!family) throw new Error(`${basename(path)} ailesinin adını taşımıyor. fonts/fonts.json dosyasını elle yaz.`);
    // Genişlik gibi öbür eksenler tasarımcının varsayılan duruşunda sabitlenir.
    const axes = Object.fromEntries([...font.axes].map(([name, [, usual]]) => [name, name === 'wght' ? weight : usual]));
    return { path, font, face: { file: `${family.replaceAll(/[^\p{L}\p{N}]/gu, '')}-${weight === 700 ? 'Bold' : 'Regular'}`, family, weight, source: `source/${basename(path)}`, ...(font.axes.size > 0 && { axes }) } };
  });
}

const licenceMark = (family: string) => `## ${family}`;

/** Fontu markaya koyar: dosyayı kopyalar, aileyi ve ağırlığı ondan okur, lisansını listeye ekler. */
export function takeFonts(id: string, paths: { text: readonly string[]; title?: readonly string[] | undefined }): FontFace[] {
  const brand = readBrand(id);
  const given: Record<Role, Given[]> = { text: facesOf(paths.text, [400, 700]), title: paths.title ? facesOf(paths.title, [700]) : [] };
  const all = [...new Map([...given.title, ...given.text].map((each) => [each.face.file, each])).values()];
  const folder = brand.path('fonts/source');
  mkdirSync(folder, { recursive: true });
  for (const path of new Set(all.map((each) => each.path))) if (dirname(join(path)) !== dirname(join(folder, 'x'))) copyFileSync(path, join(folder, basename(path)));

  const families = [...new Map(all.map((each) => [each.face.family, each])).values()];
  writeFileSync(brand.path('fonts/fonts.json'), `${JSON.stringify({ ...brand.fonts, faces: all.map(({ face }) => face), licence: families.map(({ face, font }) => `${face.family}: ${font.about.licence || 'fontun içinde lisans yazmıyor, elle ekle'}`).join('\n') }, null, 2)}\n`);

  const types = JSON.parse(readFileSync(brand.path('tokens/type.json'), 'utf8')) as { ref: Record<'font-family' | 'font-weight', Record<string, object>> };
  const stack = (family: string) => [family, fallbackFamily(family), 'system-ui', 'sans-serif'];
  const put = (group: 'font-family' | 'font-weight', name: string, value: unknown) => {
    const { $value: _, ...rest } = (types.ref[group][name] ?? {}) as { $value?: unknown };
    types.ref[group][name] = { $value: value, ...rest };
  };
  put('font-family', 'text', stack(given.text[0]!.face.family));
  put('font-family', 'title', stack((given.title[0] ?? given.text[0]!).face.family));
  put('font-weight', 'regular', 400);
  put('font-weight', 'bold', 700);
  writeFileSync(brand.path('tokens/type.json'), `${JSON.stringify(types, null, 2)}\n`);

  const list = brand.path('LICENSE-THIRD-PARTY.md');
  let text = existsSync(list) ? readFileSync(list, 'utf8').trimEnd() : `# Üçüncü taraf lisansları`;
  for (const { face, font, path } of families) {
    if (text.includes(licenceMark(face.family))) continue;
    // Lisans metni çoğu zaman fontun yanındadır; paketle birlikte dağıtılması gerekir.
    const beside = readdirSync(dirname(path)).find((name) => /^(?:ofl|licen[cs]e)(?:\.txt|\.md)?$/i.test(name));
    text += `\n\n${licenceMark(face.family)}\n\n${[font.about.copyright, font.about.licence, font.about.licenceUrl].filter(Boolean).join('\n\n')}${beside ? `\n\n\`\`\`text\n${readFileSync(join(dirname(path), beside), 'utf8').trim()}\n\`\`\`` : ''}`;
  }
  writeFileSync(list, `${text}\n`);
  return all.map(({ face }) => face);
}

if (import.meta.main) {
  const [id, ...given] = process.argv.slice(2);
  const kb = (bytes: number) => `${(bytes / 1024).toFixed(1)} KB`;
  try {
    const value = (name: string) => given.find((pair) => pair.startsWith(`${name}=`))?.slice(name.length + 1).split(',').filter(Boolean);
    const [text, title] = [value('metin'), value('baslik')];
    if (!id || given.some((pair) => !/^(?:metin|baslik)=./.test(pair)) || (title && !text)) throw new Error('Kullanım: pnpm marka:font <marka> [metin=<normal.ttf>,<kalın.ttf>] [baslik=<kalın.ttf>]. Değişken fontta tek dosya yeter.');
    if (text) for (const face of takeFonts(id, { text, title })) console.log(`${face.family} ${face.weight} alındı: ${face.source}`);
    for (const { face, base, extended, native } of await writeFonts(id)) console.log(`${face.file}: web ${kb(base.length)}, ek harfler ${kb(extended.length)}, native ${kb(native.length)}`);
  } catch (error) {
    console.error((error as Error).message);
    process.exitCode = 1;
  }
}
