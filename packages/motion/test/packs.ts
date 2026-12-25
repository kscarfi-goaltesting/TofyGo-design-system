// Denenen hareket paketleri: depodaki her markanınki ve karakteri, amblemi, sesi olmayan bir uydurmanınki.
// Yayımlanan pakette olduğu gibi kod aynıdır, yalnızca `generated` klasörü değişir.
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { after } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { motionFiles } from '../../brand/build/motion.ts';
import { brandIds, defaultBrand, readBrand, type Brand } from '../../brand/build/read.ts';
import { runtimeFiles } from '../../brand/build/runtime.ts';
import { outputOf, writeFiles } from '../../brand/build/write.ts';
import type { MotionManifest } from '../src/types.ts';

type Words = Readonly<Record<string, string>>;

export interface Pack {
  /** Test adında geçer */
  name: string;
  brand: Brand;
  /** `generated`: `manifest.json`, `files.js`, `assets/`, `data/` ve `native/` burada durur */
  dir: string;
  manifest: MotionManifest;
  /** Web girişi, bu paketin dosyalarıyla açılmış */
  motion: typeof import('../src/index.ts');
  /** Web ve native girişi açılınca hemen okunan dosyalar */
  read: { web: string[]; native: string[] };
  /** Karakterin duruş cümleleri, bileşenin okuduğu sözlükten */
  said: { en: Words; tr: Words } | undefined;
}

const root = join(import.meta.dirname, '..');
const own = `${pathToFileURL(outputOf(defaultBrand, 'motion')).href}/`;
/** `?pack=…` ile açılan kaynak `generated` klasörünü o paketten okur, içe aktardığı her dosya da bu listeye yazılır. */
const opened: { dir: string; read: string[] }[] = [];
registerHooks({
  resolve(specifier, context, next) {
    const found = next(specifier, context);
    const key = new URL(context.parentURL ?? 'file:///').searchParams.get('pack');
    if (key === null) return found;
    const { dir, read } = opened[Number(key)]!;
    read.push(relative(root, fileURLToPath(found.url)));
    return { ...found, url: `${found.url.startsWith(own) ? `${pathToFileURL(dir).href}/${found.url.slice(own.length)}` : found.url}?pack=${key}` };
  },
});

async function packOf(name: string, brand: Brand, dir: string, brandDir: string): Promise<Pack> {
  const open = async (entry: string) => {
    const read = [`src/${entry}`];
    const motion = (await import(`../src/${entry}?pack=${opened.push({ dir, read }) - 1}`)) as Pack['motion'];
    return { motion, read: [...read].sort() };
  };
  const [web, native] = [await open('index.ts'), await open('index.native.ts')];
  const { CharacterStage: said } = (await import(pathToFileURL(join(brandDir, 'messages.js')).href)) as { CharacterStage: Pack['said'] };
  return { name, brand, dir, manifest: JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8')) as MotionManifest, motion: web.motion, read: { web: web.read, native: native.read }, said };
}

/** Adı ve renkleri varsayılan markanındır; karakteri, amblemi, sesi ve kendi sözü yoktur. */
const mute: Brand = { ...readBrand(defaultBrand), character: undefined, emblem: undefined, sounds: undefined, messages: { en: {}, tr: {} } };
const folder = mkdtempSync(join(tmpdir(), 'ds-motion-mute-'));
after(() => rmSync(folder, { recursive: true, force: true }));
writeFiles(join(folder, 'motion'), motionFiles(mute));
writeFiles(join(folder, 'brand'), runtimeFiles(mute));

export const packs: readonly Pack[] = await Promise.all([
  ...brandIds().map((id) => packOf(id, readBrand(id), outputOf(id, 'motion'), outputOf(id, 'brand'))),
  packOf('hareketsiz ve sessiz marka', mute, join(folder, 'motion'), join(folder, 'brand')),
]);
