// İkon listesini ve kaynak çizimleri okur, bir markanın paketine girecek veriyi kurar.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { optimize } from 'svgo';
import { defaultBrand, readBrand, type Brand } from '../../../brand/build/read.ts';
import { plainEmblem } from '../../../brand/build/runtime.ts';
import type { IconData, IconMotionName, IconPath } from '../../src/types.ts';
import { drawingOf, readSvg } from './base.ts';
import { emblemOf } from './emblem.ts';
import { subpaths, toPathData, type Segment } from './path.ts';
import { layerSegments, type Layer, type Recipe, type RecipeBrand, type RecipeSource } from './recipe.ts';

export const root = new URL('../../', import.meta.url);
const manifestFile = new URL('source/icons.json', root);

export type Tags = { tr: string[]; en: string[] };

export interface Entry {
  /** Küçük harfli, tireli ad */
  name: string;
  /** `brand`: çizimi markanın klasöründen gelir, marka çizmediyse `fallback` kullanılır */
  source: 'brand' | 'solar' | 'new';
  /** Aynı çizimi başka anlam ve hareketle kullanan ikon */
  sameAs?: string;
  solarId?: string;
  /** Marka çizmediğinde: `source/fallback/<ad>.svg` (Solar) ya da `recipes/fallback/<recipe>.ts` */
  fallback?: { solarId?: string; recipe?: string; parts?: string[] };
  /** Rengi sabit ikon: mürekkep damlası */
  tone?: IconPath['tone'];
  category: string;
  tags: Tags;
  motion?: IconMotionName;
  childAllowed: boolean;
}

/** `brands/<id>/icons/icons.json`: markanın çizdiği ikon. */
export interface OwnIcon {
  /** Marka kitindeki dosya adı ve özeti: çizim değişirse test düşer */
  file?: string;
  sha256?: string;
  /** Alt yolların sırasıyla parça adları */
  parts?: string[];
  /** Arama kelimelerinin yerine geçer */
  tags?: Tags;
}

export interface Manifest {
  categories: { id: string; label: { tr: string; en: string } }[];
  icons: Entry[];
}

export interface BuiltIcon {
  entry: Entry;
  data: IconData;
  /** Çizimin gerçek kaynağı: marka çizmediyse yedeğininki */
  source: Entry['source'];
  /** Solar'daki kimliği; yeni çizimde uyarlandığı ikon */
  solarId?: string;
  tags: Tags;
  /** Tarifli ikonda katmanlar; denetleyici çizimi bunlarla karşılaştırır */
  layers?: readonly Layer[];
}

/** Markanın ikonlara kattığı: kendi çizimleri ve amblemi. */
export interface IconKit extends RecipeBrand {
  brand: Brand;
  own: Readonly<Record<string, OwnIcon>>;
  /** Markanın çizdiği dosya; yoksa `undefined` */
  file: (name: string) => string | undefined;
}

export const readManifest = (): Manifest => JSON.parse(readFileSync(manifestFile, 'utf8')) as Manifest;

/** Her ikon tek satır yazılır; değişiklik farkta kolay okunur. */
export function writeManifest(manifest: Manifest): void {
  const lines = (list: readonly unknown[]) => list.map((x) => `    ${JSON.stringify(x)}`).join(',\n');
  const icons = [...manifest.icons].sort((a, b) => a.name.localeCompare(b.name, 'en'));
  writeFileSync(
    manifestFile,
    `{\n  "categories": [\n${lines(manifest.categories)}\n  ],\n  "icons": [\n${lines(icons)}\n  ]\n}\n`,
  );
}

const fallbackFile = (name: string): URL => new URL(`source/fallback/${name}.svg`, root);

export function iconKit(brand: Brand = readBrand(defaultBrand)): IconKit {
  const own = brand.has('icons/icons.json') ? (JSON.parse(readFileSync(brand.path('icons/icons.json'), 'utf8')) as { icons: Record<string, OwnIcon> }).icons : {};
  const file = (name: string) => (brand.has('icons', `${name}.svg`) ? brand.path('icons', `${name}.svg`) : undefined);
  return {
    brand,
    own,
    file,
    emblem: emblemOf(brand.emblem ?? plainEmblem),
    drawnPart: (icon, part) => {
      const drawn = file(icon);
      if (!drawn) return undefined;
      const { parts = [] } = own[icon] ?? {};
      const paths = drawingOf(drawn, icon);
      return (paths.length === parts.length ? paths : paths.flatMap((s) => subpaths(s)))[parts.indexOf(part)];
    },
  };
}

export const pascal = (name: string): string =>
  name
    .split('-')
    .map((w) => w[0]!.toUpperCase() + w.slice(1))
    .join('');

export const exportNameOf = (name: string): string => `${pascal(name)}Icon`;

/** Yol verisini kısaltır. 24'lük ızgarada iki basamak, 96 px'te bile 0,04 px sapma demektir. */
export function shorten(d: string, evenOdd = false): string {
  const rule = evenOdd ? ' fill-rule="evenodd"' : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path${rule} d="${d}"/></svg>`;
  const { data } = optimize(svg, {
    multipass: true,
    plugins: [{ name: 'convertPathData', params: { floatPrecision: 2 } }],
  });
  return / d="([^"]+)"/.exec(data)![1]!;
}

const toPath = (segments: Segment[], part?: string): IconPath => ({
  d: shorten(toPathData(segments, 4)),
  ...(part && { part }),
});

/** Adı olan katmanlar ayrı yol olur, adsızlar tek yolda birleşir. */
export function pathsOf(recipe: Recipe): IconPath[] {
  const plain = recipe.layers.filter((l) => !l.part);
  return [
    ...(plain.length ? [toPath(plain.flatMap(layerSegments))] : []),
    ...recipe.layers.filter((l) => l.part).map((l) => toPath(layerSegments(l), l.part)),
  ];
}

function fromSvg(file: URL | string, { name, tone }: Entry, parts?: readonly string[]): { grid: number; paths: IconPath[] } {
  const svg = readSvg(readFileSync(file, 'utf8'), name);
  let paths = svg.paths.map((p): IconPath => ({ d: p.d, ...(p.evenOdd && { evenOdd: true }) }));
  if (parts) {
    // Parçası olan çizim yalnızca mutlak komut kullanır; her "M" yeni bir alt yoldur ve veri aynen kalır.
    const pieces = paths.length === parts.length ? paths : paths.flatMap((p) => p.d.match(/M[^M]+/g) ?? []).map((d): IconPath => ({ d }));
    if (pieces.length !== parts.length) throw new Error(`${name}: ${parts.length} parça adı var, ${pieces.length} alt yol bulundu`);
    paths = pieces.map((piece, k) => ({ ...piece, part: parts[k]! }));
  }
  return { grid: svg.size, paths: tone ? paths.map((p) => ({ ...p, tone })) : paths };
}

const recipes = new Map<string, Promise<RecipeSource>>();
const recipeOf = (file: URL): Promise<RecipeSource> => {
  const known = recipes.get(file.href) ?? import(file.href).then((module: { default: RecipeSource }) => module.default);
  recipes.set(file.href, known);
  return known;
};

/** Markaya bakmayan ikon bir kez kurulur, bütün markalar aynısını alır. */
const shared = new Map<string, Promise<BuiltIcon>>();

export function buildIcon(entry: Entry, kit: IconKit = iconKit()): Promise<BuiltIcon> {
  const known = shared.get(entry.name);
  return known && !kit.file(entry.name) && !kit.own[entry.name]?.tags ? known : build(entry, kit);
}

async function build(entry: Entry, kit: IconKit): Promise<BuiltIcon> {
  const finish = (source: Entry['source'], grid: number, paths: IconPath[], extra: Partial<BuiltIcon> = {}): BuiltIcon => {
    if (grid !== 24 && grid !== 96) throw new Error(`${entry.name}: ızgara 24 ya da 96 olmalı, bulunan ${grid}`);
    return { entry, source, tags: kit.own[entry.name]?.tags ?? entry.tags, data: { name: entry.name, grid, paths, ...(entry.motion && { motion: entry.motion }) }, ...extra };
  };
  const drawn = async (file: URL): Promise<BuiltIcon> => {
    const source = await recipeOf(file);
    const recipe = typeof source === 'function' ? source(kit) : source;
    return finish('new', 24, pathsOf(recipe), { layers: recipe.layers, ...(recipe.basedOn && { solarId: recipe.basedOn }) });
  };
  if (entry.sameAs) {
    // Çizim ötekinindir, markadan da gelse yedek de olsa. Adı, anlamı ve hareketi kendisinindir.
    const { source, solarId, layers, data } = await buildIcon(readManifest().icons.find(({ name }) => name === entry.sameAs)!, kit);
    return finish(source, data.grid, [...data.paths], { ...(solarId && { solarId }), ...(layers && { layers }) });
  }
  const file = kit.file(entry.name);
  if (file) {
    const { grid, paths } = fromSvg(file, entry, kit.own[entry.name]?.parts);
    return finish('brand', grid, paths);
  }
  if (entry.source === 'brand') {
    const { solarId, recipe, parts } = entry.fallback ?? {};
    if (recipe) return drawn(new URL(`recipes/fallback/${recipe}.ts`, root));
    if (!solarId) throw new Error(`${entry.name}: ${kit.brand.id} çizmemiş, yedeği de yok (source/icons.json, fallback)`);
    const { grid, paths } = fromSvg(fallbackFile(entry.name), entry, parts);
    return finish('solar', grid, paths, { solarId });
  }
  const recipeFile = new URL(`recipes/${entry.name}.ts`, root);
  const built = async (): Promise<BuiltIcon> => {
    if (entry.source === 'new' && existsSync(recipeFile)) return drawn(recipeFile);
    const { grid, paths } = fromSvg(new URL(`source/${entry.source}/${entry.name}.svg`, root), entry);
    // Elde çizilmiş yeni ikon da kısaltılır; Solar dosyası olduğu gibi geçer.
    return finish(entry.source, grid, entry.source === 'new' ? paths.map((p) => ({ ...p, d: shorten(p.d, p.evenOdd) })) : paths, entry.solarId ? { solarId: entry.solarId } : {});
  };
  const forBrand = entry.source === 'new' && existsSync(recipeFile) && typeof (await recipeOf(recipeFile)) === 'function';
  if (forBrand || kit.own[entry.name]?.tags) return built();
  const promise = built();
  shared.set(entry.name, promise);
  return promise;
}

export const buildAll = (manifest = readManifest(), kit = iconKit()): Promise<BuiltIcon[]> => Promise.all(manifest.icons.map((entry) => buildIcon(entry, kit)));
