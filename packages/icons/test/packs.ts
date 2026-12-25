// Denenen ikon paketleri: depodaki her markanınki ve hiç ikon çizmemiş, amblemsiz bir uydurmanınki. Üretildikleri klasörden okunur.
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { brandIds, defaultBrand, readBrand, type Brand } from '../../brand/build/read.ts';
import { outputOf, writeFiles } from '../../brand/build/write.ts';
import { loadTokens } from '../../tokens/build/load.ts';
import { iconFiles } from '../build/generate.ts';
import type { IconData } from '../src/types.ts';

export interface Pack {
  /** Test adında geçer */
  name: string;
  brand: Brand;
  /** `generated`: `index.js`, `meta.js`, `icons/` ve `svg/` burada durur */
  dir: string;
  /** Dışa aktarılan ad ve ikon */
  icons: [string, IconData][];
  meta: typeof import('../generated/meta.js');
}

async function packOf(name: string, brand: Brand, dir: string): Promise<Pack> {
  const load = (file: string) => import(pathToFileURL(join(dir, file)).href) as Promise<unknown>;
  return { name, brand, dir, icons: Object.entries((await load('index.js')) as Record<string, IconData>), meta: (await load('meta.js')) as Pack['meta'] };
}

const known = readBrand(defaultBrand);
/** Renkleri ve eğrileri varsayılan markanındır, çizimi yoktur. */
const undrawn: Brand = { ...known, emblem: undefined, has: (...parts) => !parts.join('/').startsWith('icons') && known.has(...parts) };
const folder = mkdtempSync(join(tmpdir(), 'ds-icons-undrawn-'));
// `after` değil: paket okunamazsa test hiç başlamaz, klasör yine silinmeli.
process.on('exit', () => rmSync(folder, { recursive: true, force: true }));
writeFiles(folder, await iconFiles(undrawn, await loadTokens({ brand: undrawn.id })));

export const packs: readonly Pack[] = await Promise.all([...brandIds().map((id) => packOf(id, readBrand(id), outputOf(id, 'icons'))), packOf('çizimi olmayan marka', undrawn, folder)]);
