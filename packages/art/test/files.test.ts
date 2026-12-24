import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { test } from 'node:test'
import { arrows, cityNames, firstCities, lakeVanFrames, logos, sceneNames, svgToUrl, wordNames } from '../src/index.ts'
import {
  brandAvailable,
  brandCommit,
  brandRepository,
  brandRoot,
  drawings,
  iconFiles,
  packageRoot,
  pictures,
} from '../build/brand.ts'
import { sources } from './sources.ts'

const sha256 = (bytes: Uint8Array): string => createHash('sha256').update(bytes).digest('hex')
const read = (path: string): Buffer => readFileSync(join(packageRoot, path))

const filesIn = (folder: string): string[] =>
  readdirSync(join(packageRoot, folder), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(packageRoot, join(entry.parentPath, entry.name)))
    .sort()

test('adlar sözleşmedeki gibi', () => {
  assert.deepEqual([...cityNames], ['cairo', 'istanbul', 'lisbon', 'london', 'new-york', 'rio', 'seoul', 'tokyo'])
  assert.deepEqual([...firstCities], ['istanbul', 'london', 'new-york', 'tokyo'])
  assert.deepEqual([...sceneNames], [...cityNames, 'night-train', 'world-map'])
  assert.equal(wordNames.length, 24)
  assert.deepEqual([...wordNames], [...wordNames].sort())
  assert.equal(lakeVanFrames.length, 4)
})

test('her adın bir çizimi var, adı olmayan çizim yok', () => {
  for (const family of new Set([...drawings, ...pictures].map((item) => item.family))) {
    const names = [...drawings, ...pictures].filter((item) => item.family === family).map((item) => item.name)
    const extension = family === 'paw-window' || family === 'teaching' ? 'webp' : 'svg'
    assert.deepEqual(
      readdirSync(join(packageRoot, 'assets', family)).sort(),
      names.map((name) => `${name}.${extension}`).sort(),
      `assets/${family}`,
    )
    if (family === 'logo' || family === 'arrow') continue
    assert.deepEqual(readdirSync(join(packageRoot, 'src/data', family)).sort(), names.map((name) => `${name}.ts`).sort())
  }
  assert.deepEqual(readdirSync(join(packageRoot, 'assets/app-icon')).sort(), iconFiles.map(({ file }) => file).sort())
})

test('liste dosyası paketteki dosyalarla aynı', () => {
  assert.equal(sources.repository, brandRepository)
  assert.ok(sources.commit.startsWith(brandCommit))
  const listed = sources.files.map((entry) => entry.file).sort()
  // fonts.css üç fontun ortak dosyasıdır; tek bir kaynağı yoktur.
  assert.deepEqual(filesIn('assets').filter((file) => file !== 'assets/font/fonts.css'), listed)
  for (const entry of sources.files) {
    const bytes = read(entry.file)
    assert.equal(sha256(bytes), entry.sha256, `${entry.file} elle değişmiş; "pnpm --filter @tofygo/art generate" çalıştır.`)
    assert.equal(bytes.length, entry.bytes, entry.file)
  }
})

test('kaynak dosyalar marka deposunda değişmemiş', { skip: brandAvailable() ? false : 'Marka deposu bu makinede yok.' }, () => {
  for (const entry of sources.files) {
    const path = join(brandRoot, entry.source)
    assert.ok(existsSync(path), entry.source)
    assert.equal(sha256(readFileSync(path)), entry.sourceSha256, `${entry.source} marka deposunda değişmiş.`)
  }
})

test('yüklenen çizim, klasördeki dosyanın aynısı', async () => {
  for (const { family, name } of [...drawings, ...pictures]) {
    if (family === 'logo' || family === 'arrow') continue
    const { default: value } = (await import(`../src/data/${family}/${name}.ts`)) as { default: string }
    if (value.startsWith('data:')) {
      assert.deepEqual(Buffer.from(value.slice(value.indexOf(',') + 1), 'base64'), read(`assets/${family}/${name}.webp`))
    } else assert.equal(value, read(`assets/${family}/${name}.svg`).toString('utf8'), `${family}/${name}`)
  }
  for (const [name, svg] of Object.entries(arrows)) assert.equal(svg, read(`assets/arrow/${name}.svg`).toString('utf8'))
})

test('logolar klasördeki dosyayla aynı harfler ve renklerdir', () => {
  const parts = (svg: string): unknown => ({
    viewBox: /viewBox="([^"]+)"/.exec(svg)?.[1],
    paths: [...svg.matchAll(/<path ([^>]+)\/>/g)].map((match) => ({
      d: / d="([^"]+)"/.exec(` ${match[1]}`)?.[1],
      fill: /fill="([^"]+)"/.exec(match[1] as string)?.[1],
      rule: /fill-rule="([^"]+)"/.exec(match[1] as string)?.[1],
    })),
  })
  for (const [name, svg] of Object.entries(logos)) {
    assert.deepEqual(parts(svg), parts(read(`assets/logo/${name}.svg`).toString('utf8')), name)
  }
})

test('svgToUrl metni kayıpsız taşır', () => {
  for (const svg of [...Object.values(logos), ...Object.values(arrows)]) {
    const url = svgToUrl(svg)
    assert.doesNotMatch(url, /["#<>\n]/)
    assert.equal(decodeURIComponent(url.slice(url.indexOf(',') + 1)), svg)
  }
})
