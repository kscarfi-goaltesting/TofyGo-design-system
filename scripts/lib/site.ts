import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { brandsDir } from '../../packages/brand/build/read.ts';
import { brandedWith } from '../../packages/brand/src/branded.ts';

export const root = resolve(import.meta.dirname, '../..');

/** Yayının adresleri ve ortak sürüm. Depo taşınırsa yalnızca `docs/yayin.json` değişir. */
export const { repository, site, version } = JSON.parse(readFileSync(resolve(root, 'docs/yayin.json'), 'utf8')) as { repository: string; site: string; version: string };

/** Sitenin durduğu alt klasör: `/TofyGo-design-system`. */
export const basePath = new URL(site).pathname.replace(/\/$/, '');

const brandFile = (id: string, folder = brandsDir) => JSON.parse(readFileSync(resolve(folder, id, 'brand.json'), 'utf8')) as { id: string; name: string; prefix: string; scope: string };
/** Belgenin ve yayımlanan paketlerin markası. */
export const defaultBrand = brandFile((JSON.parse(readFileSync(resolve(root, 'brands/brands.json'), 'utf8')) as { default: string }).default, resolve(root, 'brands'));
export const brandOf = (id?: string) => (id === undefined || id === defaultBrand.id ? defaultBrand : brandFile(id));
/** Depodaki `@ds/react` ve `--ds-…` → yayımlanan paketteki ad. */
export const branded = brandedWith(defaultBrand);

/** Uygulamaya kurulan paketler. Sıra kurulum komutundaki sıradır. */
export const packageNames = ['react', 'react-native', 'icons', 'art', 'motion', 'player', 'tokens', 'core', 'brand', 'lint', 'mcp-server'] as const;
export type PackageName = (typeof packageNames)[number];

/** Dosyanın adı paketin kapsamından gelir: `@acme/react` → `acme-react-1.0.0.tgz`. */
export const tarball = (name: PackageName, brand = defaultBrand) => `${brand.scope.slice(1)}-${name}-${version}.tgz`;
/** Kayıt deposu yokken paketler GitHub sürüm sayfasından iner. */
export const release = `${repository}/releases/download/v${version}`;

/** Sürüm adları `pnpm-workspace.yaml` içindeki tek listeden okunur. */
export const catalog = Object.fromEntries(
  [...(readFileSync(resolve(root, 'pnpm-workspace.yaml'), 'utf8').split(/^catalog:\n/m)[1]?.split(/^\S/m)[0] ?? '').matchAll(/^ {2}'?([^':\s]+)'?: (\S+)$/gm)].map(([, name = '', range = '']) => [name, range]),
);
