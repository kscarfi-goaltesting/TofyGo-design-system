import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { brandAvailable, drawings, kitRoot, packageRoot, type Family } from '../build/brand.ts'

const files = drawings.map(({ family, name }) => ({
  family,
  name: `${family}/${name}`,
  svg: readFileSync(join(packageRoot, 'assets', family, `${name}.svg`), 'utf8'),
}))

/** Yalnızca düz biçimler. Gradyan, bulanıklık, gölge, resim, yazı ve betik burada yoktur. */
const shapes = ['svg', 'g', 'defs', 'clipPath', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon']
/** Baskı dokusu: yalnızca `printed-stamp` içinde. */
const texture = ['filter', 'feTurbulence', 'feDisplacementMap', 'feColorMatrix', 'feComposite']

/** Marka renkleri: `site/kit/degerler/TofyGo-degerler.json`. */
const brand = {
  passport: '#8350DA',
  nightTrain: '#3A2462',
  streetLight: '#FFD966',
  paper: '#FFF4E0',
  dusk: '#B596E9',
  reef: '#F2695A',
  tofy: '#CF8B5C',
  white: '#FFFFFF',
}
const calm = [brand.passport, brand.nightTrain, brand.streetLight, brand.paper, brand.dusk]
/** Komşuların ten tonları, simidin rengi ve öğretim okunun mavisi kitteki çizimlerden gelir. */
const simit = ['#DE9236']
const skin = ['#F3D3AE', '#DDA574', '#B97A4B', '#8A5433']

const allowed: Readonly<Record<Family, readonly string[]>> = {
  logo: [brand.passport, brand.nightTrain, brand.dusk, brand.white],
  lockup: [brand.passport, brand.nightTrain, brand.dusk, brand.white, brand.paper, brand.reef, brand.tofy],
  stamp: [brand.passport, brand.nightTrain, brand.streetLight, brand.paper],
  'printed-stamp': [brand.passport, brand.nightTrain, brand.streetLight, brand.paper],
  scene: [...calm, brand.reef],
  'city-view': [...calm, brand.reef],
  word: [...calm, brand.reef],
  neighbour: [...calm, brand.reef, ...skin],
  pose: [brand.passport, brand.nightTrain, brand.streetLight, brand.paper, brand.reef, brand.tofy, brand.white, ...simit],
  pattern: calm,
  arrow: [brand.paper, '#293F6D'],
}

const fullHex = (color: string): string =>
  (color.length === 4 ? `#${[...color.slice(1)].map((c) => c + c).join('')}` : color).toUpperCase()

test('SVG yalnızca düz biçimlerden oluşur', () => {
  for (const { family, name, svg } of files) {
    const ok = family === 'printed-stamp' ? [...shapes, ...texture] : shapes
    for (const [, element] of svg.matchAll(/<([a-zA-Z]+)/g)) assert.ok(ok.includes(element as string), `${name}: <${element}>`)
  }
})

test('dış bağlantı, betik ve satır içi biçim yok', () => {
  for (const { name, svg } of files) {
    assert.doesNotMatch(svg, /\b(?:xlink:)?href=/, name)
    assert.doesNotMatch(svg, /\s(?:style|class|on[a-z]+)=/, name)
    assert.doesNotMatch(svg, /url\((?!#)/, name)
    const addresses = [...svg.matchAll(/https?:\/\/[^"]+/g)].map(([address]) => address)
    assert.deepEqual(addresses, ['http://www.w3.org/2000/svg'], name)
  }
})

test('boy kaptan gelir: viewBox var, sabit genişlik ve yükseklik yok', () => {
  for (const { name, svg } of files) {
    const root = svg.slice(0, svg.indexOf('>'))
    assert.match(root, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="-?[\d.]+ -?[\d.]+ [\d.]+ [\d.]+"$/, name)
  }
})

test('kimlikler çizime özeldir ve her başvuru yerini bulur', () => {
  const seen = new Set<string>()
  for (const { name, svg } of files) {
    const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map(([, id]) => id as string)
    for (const id of ids) {
      assert.ok(id.startsWith('tg-'), `${name}: ${id}`)
      assert.ok(!seen.has(id), `${name}: ${id} başka bir çizimde de var`)
      seen.add(id)
    }
    for (const [, id] of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(id as string), `${name}: #${id}`)
  }
})

test('yalnızca marka renkleri var, Tofy’nin rengi yalnızca Tofy’de', () => {
  for (const { family, name, svg } of files) {
    for (const [, value] of svg.matchAll(/(?:fill|stroke|color)="([^"]+)"/g)) {
      if (value === 'none') continue
      assert.match(value as string, /^#/, `${name}: ${value}`)
      assert.ok(allowed[family].includes(fullHex(value as string)), `${name}: ${value} bu ailede yok`)
    }
  }
})

test('marka renkleri kitteki değerlerle aynı', { skip: brandAvailable() ? false : 'Marka deposu bu makinede yok.' }, () => {
  const values = JSON.parse(readFileSync(join(kitRoot, 'degerler/TofyGo-degerler.json'), 'utf8')) as {
    color: Record<string, { $value: string }>
  }
  const kit = Object.values(values.color).map((color) => color.$value.toUpperCase())
  for (const [name, value] of Object.entries(brand)) assert.ok(kit.includes(value), `${name} ${value}`)
})

test('ağırlık bütçesi', () => {
  // Bayt, sıkıştırılmamış. Ağ üzerinden bunun yarısından azı gider.
  const budget: Readonly<Record<Family, number>> = {
    logo: 3_500,
    lockup: 9_000,
    stamp: 18_000,
    'printed-stamp': 19_000,
    scene: 125_000,
    'city-view': 55_000,
    word: 6_000,
    neighbour: 13_000,
    // En ağırı İstanbul: simidin susamları tek tek çizilidir.
    pose: 22_000,
    pattern: 16_000,
    arrow: 600,
  }
  for (const { family, name, svg } of files) assert.ok(svg.length <= budget[family], `${name}: ${svg.length} bayt`)
})
