// `@ds/brand` paketinin üretilen yarısı: kimlik, amblem, karakter, logo ve markanın kendi cümleleri.
import { byLetter } from './glyphs.ts';
import * as en from '../../core/src/messages/en.ts';
import { existsSync, readFileSync } from 'node:fs';
import type { LetterShape } from '../src/types.ts';
import { BrandError, type Brand, type MessagesFile, type Segment } from './read.ts';
import { letterWidths } from './sfnt.ts';
import { settleTouchOf } from './strike.ts';
import { header, literal, type Files } from './write.ts';

/** Amblemi olmayan markanın işareti: ikişer ikişer dört kare. İşini görür, markaya ait bir şey söylemez. */
const tile = (cx: number, cy: number, half = 78, r = 20): Segment => ({
  cx,
  cy,
  rx: half,
  ry: half,
  rotate: 0,
  d: `M${cx - half + r} ${cy - half}H${cx + half - r}Q${cx + half} ${cy - half} ${cx + half} ${cy - half + r}V${cy + half - r}Q${cx + half} ${cy + half} ${cx + half - r} ${cy + half}H${cx - half + r}Q${cx - half} ${cy + half} ${cx - half} ${cy + half - r}V${cy - half + r}Q${cx - half} ${cy - half} ${cx - half + r} ${cy - half}Z`,
});
export const plainEmblem = { viewBox: '0 0 480 384', segments: [tile(142, 94), tile(338, 94), tile(142, 290), tile(338, 290)] };
const plainWindow = { segmentScale: 1, frame: 5.76, minWidth: 480 };
const plainView = { width: 1600, height: 1880 };

/** `visited: (day) => …` → `['day']`. Cümledeki `{day}` adını sırasına çevirmek için. */
const parametersOf = (fn: (...args: never[]) => unknown): string[] => {
  const text = /^\(([^)]*)\)|^(\w+)\s*=>/.exec(fn.toString());
  return (text?.[1] ?? text?.[2] ?? '')
    .split(',')
    .map((name) => name.trim().split(/[\s=:?]/)[0]!)
    .filter(Boolean);
};

function numbered(where: string, text: string, names: string[]): string {
  return text.replace(/\{([\w-]+)\}/g, (_, name: string) => {
    const at = names.indexOf(name);
    if (at < 0) throw new BrandError(`${where}: "{${name}}" diye bir değer yok. ${names.length ? `Olanlar: ${names.join(', ')}` : 'Bu cümle değer almaz'}.`);
    return `{${at}}`;
  });
}

/** Kelimenin eni için: kalın metin yüzüyle başlık yüzünün harfleri. Boylar yukarı yuvarlanır, hesap gerçek enden küçük çıkmaz. */
function lettersOf(brand: Brand): LetterShape {
  // Yazı dosyası eksikse hatayı `check.ts` söyler; burada sıradan bir yüzün ölçüsü durur.
  const plain = { narrow: 0.32, slim: 0.45, small: 0.6, digit: 0.66, capital: 0.8, wide: 1 };
  const at = brand.path('tokens/type.json');
  const { ref } = (existsSync(at) ? JSON.parse(readFileSync(at, 'utf8')) : {}) as { ref?: Record<'font-family' | 'font-weight', Record<string, { $value: string[] & number }>> };
  const bold = ref?.['font-weight']['bold']?.$value ?? 700;
  const widthsOf = (kind: 'text' | 'title') => {
    const family = ref?.['font-family'][kind]?.$value[0];
    const faces = brand.fonts.faces.filter((face) => face.family === family).sort((a, b) => Math.abs(a.weight - bold) - Math.abs(b.weight - bold));
    const file = faces[0] && `fonts/${faces[0].file}.ttf`;
    return file && brand.has(file) ? letterWidths(readFileSync(brand.path(file))) : plain;
  };
  const [text, title] = [widthsOf('text'), widthsOf('title')];
  const up = (value: number) => Math.ceil(Math.round(value * 1e4) / 100) / 100;
  const group = (name: keyof typeof text) => up(Math.max(text[name] / text.small, title[name] / title.small));
  return { strong: up(text.small * 1.01), title: up(title.small * 1.01), narrow: group('narrow'), slim: group('slim'), small: 1, digit: group('digit'), capital: group('capital'), wide: group('wide') };
}

const groups = en as unknown as Record<string, Record<string, unknown>>;
/** Metni olan her öbeğin adı. */
const names = Object.keys(groups).filter((name) => name !== 'english' && typeof groups[name] === 'object');

function messagesModule(brand: Brand): string {
  const own: Record<string, Record<string, MessagesFile[string]>> = {};
  const { motions = {}, poses = {} } = brand.character ?? {};
  // Adı ve duruş cümleleri tek yerde yazılıdır: brand.json ve character.json.
  const from = (locale: 'en' | 'tr'): MessagesFile => ({
    Logo: { alt: brand.json.name },
    ...(brand.character && {
      SpeechBubble: { says: locale === 'en' ? `${brand.character.name} says:` : `${brand.character.name} diyor ki:` },
      CharacterStage: {
        ...Object.fromEntries(Object.entries(motions).map(([name, { alt }]) => [name, alt[locale]])),
        ...Object.fromEntries(Object.entries(poses).map(([name, { alt, altTr }]) => [name, locale === 'en' ? alt : altTr])),
      },
    }),
  });
  for (const locale of ['en', 'tr'] as const) {
    const ready = from(locale);
    const written = brand.messages[locale];
    const all = Object.fromEntries([...new Set([...Object.keys(ready), ...Object.keys(written)])].map((group) => [group, group.startsWith('$') ? {} : { ...ready[group], ...written[group] }]));
    for (const [group, entries] of Object.entries(all)) {
      if (group.startsWith('$')) continue;
      const known = groups[group];
      const where = `brands/${brand.id}/messages/${locale}.json, ${group}`;
      if (!known || !names.includes(group)) throw new BrandError(`${where}: böyle bir metin öbeği yok.`);
      for (const [name, text] of Object.entries(entries)) {
        // Markanın kendi pozu hazır listede olmaz, cümlesi `character.json`'dan gelir.
        if (!(name in known) && !(group === 'CharacterStage' && name in poses)) throw new BrandError(`${where}: "${name}" diye bir metin yok. Olanlar: ${Object.keys(known).join(', ')}.`);
        const parameters = typeof known[name] === 'function' ? parametersOf(known[name] as never) : [];
        const line = typeof text === 'string' ? numbered(`${where}.${name}`, text, parameters) : { one: numbered(`${where}.${name}`, text.one, parameters), other: numbered(`${where}.${name}`, text.other, parameters) };
        ((own[group] ??= {})[locale] ??= {})[name] = line;
      }
    }
  }
  // Her öbek ayrı bir ad taşır: bileşen yalnızca kendi öbeğini alır. Markanın dokunmadığı öbekler tek değeri paylaşır, pakette yer tutmaz.
  const untouched = names.filter((name) => !own[name]).map((name) => `none as ${name}`);
  return `${header(`brands/${brand.id}/messages`)}const none = undefined;\nexport { ${untouched.join(', ')} };\n${names.flatMap((name) => (own[name] ? [`export const ${name} = ${literal(own[name])};\n`] : [])).join('')}`;
}

export function runtimeFiles(brand: Brand): Files {
  const { json, logo, emblem, character } = brand;
  const { segments, window, view, viewBox, base, core } = { ...plainEmblem, window: plainWindow, view: plainView, base: undefined, core: undefined, ...emblem };
  const first = segments[0];
  const { aspectRatio, passport } = character?.poses['welcome'] ?? {};
  const own = {
    brand: { id: json.id, name: json.name, prefix: json.prefix, scope: json.scope, shape: json.shape },
    // Eğik duran parçada elipsin dar yarısı her yöne sığar.
    emblem: { own: emblem !== undefined, viewBox, base, segments, core: core ?? (first && { cx: first.cx, cy: first.cy, rx: Math.min(first.rx, first.ry), ry: Math.min(first.rx, first.ry) }) },
    emblemWindow: { ...(window ?? plainWindow), view: view ?? plainView },
    logo: { viewBox: logo.viewBox, letters: Object.fromEntries(Object.entries(logo.letters).map(([part, d]) => [part, byLetter(d)])), width: logo.width, height: logo.height, gap: logo.gap, icon: logo.icon, ...(logo.fillRule && { fillRule: logo.fillRule }) },
    letters: lettersOf(brand),
    settleTouch: settleTouchOf(brand),
  };
  const source = header(`brands/${brand.id}`);
  const messages = messagesModule(brand);
  return new Map([
    ['index.js', `${source}${Object.entries(own).map(([name, value]) => `export const ${name} = ${literal(value)};\n`).join('')}export const character = ${character ? literal({ name: character.name, ...(passport && { passport: { aspectRatio, ...passport } }) }) : 'null'};\n`],
    ['index.d.ts', `${source}${[...Object.keys(own), 'character'].map((name) => `export declare const ${name}: unknown;\n`).join('')}`],
    ['language.json', `${JSON.stringify({ name: json.name, about: json.about, ...(character && { character: character.name }), ...Object.fromEntries(Object.entries(brand.language).filter(([name]) => !name.startsWith('$'))) }, null, 2)}\n`],
    ['messages.js', messages],
    ['messages.d.ts', `${source}import type { BrandTexts } from '@ds/brand/messages';\n\n${names.map((name) => `export declare const ${name}: BrandTexts;\n`).join('')}`],
  ]);
}
