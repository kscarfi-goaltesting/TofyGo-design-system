// Denenen çizim paketleri: depodaki her markanınki ve hiç çizimi olmayan bir uydurmanınki.
// Yayımlanan pakette olduğu gibi kod aynıdır, yalnızca `generated` klasörü değişir.
import { mkdtempSync, rmSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { artFiles } from '../../brand/build/art.ts';
import { brandIds, defaultBrand, readBrand, type Brand } from '../../brand/build/read.ts';
import { outputOf, writeFiles } from '../../brand/build/write.ts';

type Art = typeof import('../src/index.ts');

interface Entry {
  art: Art;
  /** Giriş açılınca okunan dosyalar. Sonradan istenen çizim listenin sonuna eklenir. */
  files: Set<string>;
}

export interface Pack {
  /** Test adında geçer */
  name: string;
  brand: Brand;
  /** `generated`: `index.js`, `files.js`, `assets/`, `data/` ve `native/` burada durur */
  dir: string;
  web: Entry;
  native: Entry;
}

/** Adresinde `?pack=…` olan modül, `generated` klasörünü o paketten okur. */
const opened = new Map<string, { folders: [own: string, instead: string][]; files: Set<string> }>();
registerHooks({
  resolve(specifier, context, next) {
    const found = next(specifier, context);
    const key = new URL(context.parentURL ?? 'file:///').searchParams.get('pack');
    if (key === null || !found.url.startsWith('file:')) return found;
    const { folders, files } = opened.get(key)!;
    const [own, instead] = folders.find(([folder]) => found.url.startsWith(folder)) ?? ['', ''];
    const url = instead + found.url.slice(own.length);
    files.add(fileURLToPath(url));
    return { ...found, url: `${url}?pack=${key}` };
  },
});

async function packOf(name: string, brand: Brand, dir = outputOf(brand.id, 'art')): Promise<Pack> {
  const address = (folder: string): string => `${pathToFileURL(folder).href}/`;
  const folders: [string, string][] = [
    [address(outputOf(defaultBrand, 'art')), address(dir)],
    [address(outputOf(defaultBrand, 'brand')), address(outputOf(brand.id, 'brand'))],
  ];
  const open = async (entry: string): Promise<Entry> => {
    const files = new Set([join(import.meta.dirname, '../src', entry)]);
    const key = String(opened.size);
    opened.set(key, { folders, files });
    return { art: (await import(`../src/${entry}?pack=${key}`)) as Art, files };
  };
  return { name, brand, dir, web: await open('index.ts'), native: await open('index.native.ts') };
}

const known = readBrand(brandIds()[0]!);
/** Adı, logosu ve fontu ilk markanındır; karakteri, amblemi ve çizimi yoktur. */
const undrawn: Brand = { ...known, character: undefined, emblem: undefined, pictures: { cities: {}, firstCities: [], dayTimes: [], scenes: {}, sceneAspectRatio: known.pictures.sceneAspectRatio, words: {} } };
const folder = mkdtempSync(join(tmpdir(), 'ds-art-undrawn-'));
// Test dosyası yarıda düşse de klasör kalmaz.
process.on('exit', () => rmSync(folder, { recursive: true, force: true }));
writeFiles(folder, artFiles(undrawn));

export const packs: readonly Pack[] = await Promise.all([...brandIds().map((id) => packOf(id, readBrand(id))), packOf('çizimi olmayan marka', undrawn, folder)]);

/** İstendiğinde inen her ailenin işlevi. */
export const loadersOf = (art: Art) =>
  ({
    stamp: art.loadStamp,
    'printed-stamp': art.loadPrintedStamp,
    scene: art.loadScene,
    'city-view': art.loadCityView,
    word: art.loadWord,
    lockup: art.loadLockup,
    neighbour: art.loadNeighbour,
    pose: art.loadPose,
    pattern: art.loadPattern,
    'emblem-window': art.loadEmblemWindow,
    teaching: art.loadTeachingPicture,
  }) as unknown as Record<string, (name: string) => Promise<string>>;
