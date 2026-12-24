import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export const root = resolve(import.meta.dirname, '../..');

/** Yayının adresleri ve ortak sürüm. Depo taşınırsa yalnızca `docs/yayin.json` değişir. */
export const { repository, site, version } = JSON.parse(readFileSync(resolve(root, 'docs/yayin.json'), 'utf8')) as { repository: string; site: string; version: string };

/** Sitenin durduğu alt klasör: `/TofyGo-design-system`. */
export const basePath = new URL(site).pathname.replace(/\/$/, '');

/** Uygulamaya kurulan paketler. Sıra kurulum komutundaki sıradır. */
export const packageNames = ['react', 'react-native', 'icons', 'art', 'motion', 'tokens', 'core', 'lint', 'mcp-server'] as const;
export type PackageName = (typeof packageNames)[number];

export const tarball = (name: PackageName) => `tofygo-${name}-${version}.tgz`;
/** Kayıt deposu yokken paketler GitHub sürüm sayfasından iner. */
export const release = `${repository}/releases/download/v${version}`;

/** Sürüm adları `pnpm-workspace.yaml` içindeki tek listeden okunur. */
export const catalog = Object.fromEntries(
  [...(readFileSync(resolve(root, 'pnpm-workspace.yaml'), 'utf8').split(/^catalog:\n/m)[1]?.split(/^\S/m)[0] ?? '').matchAll(/^ {2}'?([^':\s]+)'?: (\S+)$/gm)].map(([, name = '', range = '']) => [name, range]),
);
