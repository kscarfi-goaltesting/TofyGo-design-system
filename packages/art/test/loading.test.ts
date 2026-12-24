import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import { test } from 'node:test'
import { gzipSync } from 'node:zlib'
import { packageRoot } from '../build/brand.ts'

/** Girişten başlayıp içe aktarmaları izler: hangileri hemen, hangileri istendiğinde iner. */
function follow(entry: string): { now: Set<string>; later: Set<string> } {
  const now = new Set<string>()
  const later = new Set<string>()
  const visit = (file: string): void => {
    if (now.has(file)) return
    const text = readFileSync(file, 'utf8')
    now.add(file)
    for (const [, path] of text.matchAll(/^(?:import|export)(?! type)[^'";]*? from '(\.[^']+)'/gm)) visit(resolve(dirname(file), path as string))
    for (const [, path] of text.matchAll(/import\('([^']+)'\)/g)) later.add(resolve(dirname(file), path as string))
  }
  visit(resolve(packageRoot, entry))
  return { now, later }
}

const { now, later } = follow('src/index.ts')

/**
 * Yorumlar ve girintiler derlemede atılır; kalan metin sıkıştırılıp tartılır. Türler ve uzun adlar
 * içinde kaldığı için sonuç gerçekten büyük çıkar: Vite'ın yayın derlemesinde aynı giriş 6,1 KB'tır.
 */
function shippedSize(files: Iterable<string>): number {
  const text = [...files].map((file) =>
    readFileSync(file, 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/^\s*\/\/.*$/gm, '')
      .replace(/^\s+/gm, ''),
  )
  return gzipSync(text.join(''), { level: 9 }).length
}

test('ilk yüklemeye çizim girmez', () => {
  const data = [...now].map((file) => relative(packageRoot, file)).filter((file) => file.startsWith('src/data/'))
  assert.deepEqual(data.sort(), ['src/data/arrow.ts', 'src/data/files.ts', 'src/data/logo.ts'])
  const size = shippedSize(now)
  assert.ok(size <= 9_000, `ilk yükleme ${size} bayt (gzip)`)
})

test('native girişi hiçbir çizim parçasına bağlı değil', () => {
  // Metro parça ayırmaz: buradan ulaşılan her dosya uygulamanın içine girer.
  const native = follow('src/index.native.ts')
  assert.equal(native.later.size, 0)
  assert.ok(![...native.now].some((file) => file.endsWith('/load.ts') || file.endsWith('/files.ts')))
  const names = (text: string): string[] => [...text.matchAll(/^export \* from '([^']+)'/gm)].map(([, path]) => path as string)
  const read = (file: string): string => readFileSync(resolve(packageRoot, file), 'utf8')
  assert.deepEqual(names(read('src/index.native.ts')), names(read('src/index.ts')))
})

test('her çizim kendi parçasıdır', () => {
  assert.equal(later.size, 8 * 3 + 10 + 24 + 5 + 8 + 11 + 2 + 3 + 9)
  for (const file of later) {
    assert.ok(!now.has(file), file)
    const text = readFileSync(file, 'utf8')
    assert.doesNotMatch(text, /^import (?!type)/m, file)
  }
})
