/** `sources.json`: hangi dosya kitin neresinden geldi, ne yapıldı, ne kadar fark kaldı. Üretici yazar, testler okur. */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import type { Difference } from '../../../../packages/brand/build/canvas.ts';
import { brand } from './kit.ts';

export interface SourceEntry {
  /** Marka klasöründeki yol. */
  file: string;
  /** Kitin deposundaki yol. */
  source: string;
  sourceSha256: string;
  sha256: string;
  bytes: number;
  gzip?: number;
  work: string;
  /** Özgünle karşılaştırma ve yapıldığı boy (piksel). Yalnızca SVG'de bulunur. */
  difference?: Difference & { width: number; height: number };
}

export interface Sources {
  repository: string;
  branch: string;
  commit: string;
  files: SourceEntry[];
}

export const readSources = (): Sources => JSON.parse(readFileSync(brand.path('sources.json'), 'utf8')) as Sources;

export const sha256 = (bytes: Uint8Array | string): string => createHash('sha256').update(bytes).digest('hex');
