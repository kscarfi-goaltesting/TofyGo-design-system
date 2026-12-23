// İkon listesini ve kaynak çizimleri okur, pakete girecek veriyi kurar.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { optimize } from 'svgo';
import type { IconData, IconMotionName, IconPath } from '../../src/types.ts';
import { readSvg } from './base.ts';
import { toPathData, type Segment } from './path.ts';
import { layerSegments, type Layer, type Recipe } from './recipe.ts';

export const root = new URL('../../', import.meta.url);
const manifestFile = new URL('source/icons.json', root);

export interface Entry {
  /** Küçük harfli, tireli ad */
  name: string;
  source: 'tofygo' | 'solar' | 'new';
  /** Markanın dosya adı ve özeti: çizim değişirse test düşer */
  file?: string;
  sha256?: string;
  /** Aynı çizimi başka anlam ve hareketle kullanan ikon */
  sameAs?: string;
  solarId?: string;
  /** Alt yolların sırasıyla parça adları */
  parts?: string[];
  category: string;
  tags: { tr: string[]; en: string[] };
  motion?: IconMotionName;
  childAllowed: boolean;
}

export interface Manifest {
  categories: { id: string; label: { tr: string; en: string } }[];
  icons: Entry[];
}

export interface BuiltIcon {
  entry: Entry;
  data: IconData;
  /** Tarifli ikonda katmanlar; denetleyici çizimi bunlarla karşılaştırır */
  layers?: readonly Layer[];
  basedOn?: string;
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

function fromSvg(folder: string, entry: Entry): { grid: number; paths: IconPath[] } {
  const svg = readSvg(readFileSync(new URL(`source/${folder}/${entry.name}.svg`, root), 'utf8'), entry.name);
  let paths = svg.paths.map((p): IconPath => ({ d: p.d, ...(p.evenOdd && { evenOdd: true }) }));
  if (entry.parts) {
    // Marka çizimleri yalnızca mutlak komut kullanır; her "M" yeni bir alt yoldur ve veri aynen kalır.
    const pieces = paths.flatMap((p) => p.d.match(/M[^M]+/g) ?? []);
    if (pieces.length !== entry.parts.length)
      throw new Error(`${entry.name}: ${entry.parts.length} parça adı var, ${pieces.length} alt yol bulundu`);
    paths = pieces.map((d, k) => ({ d, part: entry.parts![k]! }));
  }
  if (entry.name === 'ink') paths = paths.map((p) => ({ ...p, tone: 'ink' }));
  return { grid: svg.size, paths };
}

export async function buildIcon(entry: Entry): Promise<BuiltIcon> {
  const finish = (grid: number, paths: IconPath[], extra: Partial<BuiltIcon> = {}): BuiltIcon => {
    if (grid !== 24 && grid !== 96) throw new Error(`${entry.name}: ızgara 24 ya da 96 olmalı, bulunan ${grid}`);
    return {
      entry,
      data: { name: entry.name, grid, paths, ...(entry.motion && { motion: entry.motion }) },
      ...extra,
    };
  };
  if (entry.sameAs) {
    const twin = fromSvg(entry.source, { ...entry, name: entry.sameAs });
    return finish(twin.grid, twin.paths);
  }
  const recipeFile = new URL(`recipes/${entry.name}.ts`, root);
  if (entry.source === 'new' && existsSync(recipeFile)) {
    const recipe = ((await import(recipeFile.href)) as { default: Recipe }).default;
    return finish(24, pathsOf(recipe), {
      layers: recipe.layers,
      ...(recipe.basedOn && { basedOn: recipe.basedOn }),
    });
  }
  const { grid, paths } = fromSvg(entry.source, entry);
  // Elde çizilmiş yeni ikon da kısaltılır; marka ve Solar dosyası olduğu gibi geçer.
  return finish(grid, entry.source === 'new' ? paths.map((p) => ({ ...p, d: shorten(p.d, p.evenOdd) })) : paths);
}

export const buildAll = (manifest = readManifest()): Promise<BuiltIcon[]> => Promise.all(manifest.icons.map(buildIcon));
