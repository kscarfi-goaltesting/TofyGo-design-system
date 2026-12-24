import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { packageRoot } from '../build/brand.ts'

export interface SourceEntry {
  readonly file: string
  readonly source: string
  readonly sourceSha256: string
  readonly sha256: string
  readonly bytes: number
  readonly gzip?: number
  readonly work: string
  readonly difference?: {
    readonly width: number
    readonly height: number
    readonly changed: number
    readonly lost: number
    readonly mean: number
  }
}

/** Üreticinin yazdığı liste: hangi dosya nereden geldi, ne yapıldı, ne kadar fark kaldı. */
export const sources = JSON.parse(readFileSync(join(packageRoot, 'sources.json'), 'utf8')) as {
  readonly repository: string
  readonly branch: string
  readonly commit: string
  readonly files: readonly SourceEntry[]
}
