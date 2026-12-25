// `@ds/brand` paketinin üretilen yarısı: kimlik, amblem, karakter, logo ve markanın kendi cümleleri.
import * as en from '../../core/src/messages/en.ts';
import { BrandError, type Brand, type MessagesFile, type Segment } from './read.ts';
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

function messagesModule(brand: Brand): string {
  const groups = en as unknown as Record<string, Record<string, unknown>>;
  const names = Object.keys(groups).filter((name) => name !== 'english' && typeof groups[name] === 'object');
  const own: Record<string, Record<string, MessagesFile[string]>> = {};
  const { motions = {}, poses = {} } = brand.character ?? {};
  // Adı ve duruş cümleleri tek yerde yazılıdır: brand.json ve character.json.
  const from = (locale: 'en' | 'tr'): MessagesFile => ({
    Logo: { alt: brand.json.name },
    ...(brand.character && {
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
        if (!(name in known)) throw new BrandError(`${where}: "${name}" diye bir metin yok. Olanlar: ${Object.keys(known).join(', ')}.`);
        const parameters = typeof known[name] === 'function' ? parametersOf(known[name] as never) : [];
        const line = typeof text === 'string' ? numbered(`${where}.${name}`, text, parameters) : { one: numbered(`${where}.${name}`, text.one, parameters), other: numbered(`${where}.${name}`, text.other, parameters) };
        ((own[group] ??= {})[locale] ??= {})[name] = line;
      }
    }
  }
  // Her öbek ayrı bir ad taşır: bileşen yalnızca kendi öbeğini alır.
  return `${header(`brands/${brand.id}/messages`)}${names.map((name) => `export const ${name} = ${own[name] ? literal(own[name]) : 'undefined'};\n`).join('')}`;
}

export function runtimeFiles(brand: Brand): Files {
  const { json, logo, emblem, character } = brand;
  const { segments, window, view, viewBox, base } = { ...plainEmblem, window: plainWindow, view: plainView, base: undefined, ...emblem };
  const own = {
    brand: { id: json.id, name: json.name, prefix: json.prefix, scope: json.scope },
    emblem: { own: emblem !== undefined, viewBox, base, segments },
    emblemWindow: { ...(window ?? plainWindow), view: view ?? plainView },
    logo: { viewBox: logo.viewBox, letters: logo.letters, width: logo.width, height: logo.height, gap: logo.gap, icon: logo.icon, ...(logo.fillRule && { fillRule: logo.fillRule }) },
  };
  const source = header(`brands/${brand.id}`);
  const messages = messagesModule(brand);
  return new Map([
    ['index.js', `${source}${Object.entries(own).map(([name, value]) => `export const ${name} = ${literal(value)};\n`).join('')}export const character = ${character ? literal({ name: character.name }) : 'null'};\n`],
    ['index.d.ts', `${source}${[...Object.keys(own), 'character'].map((name) => `export declare const ${name}: unknown;\n`).join('')}`],
    ['language.json', `${JSON.stringify({ name: json.name, about: json.about, ...(character && { character: character.name }), ...Object.fromEntries(Object.entries(brand.language).filter(([name]) => !name.startsWith('$'))) }, null, 2)}\n`],
    ['messages.js', messages],
    ['messages.d.ts', `${source}import type { BrandTexts } from '@ds/brand/messages';\n\n${[...messages.matchAll(/^export const (\w+)/gm)].map(([, name]) => `export declare const ${name}: BrandTexts;\n`).join('')}`],
  ]);
}
