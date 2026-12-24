import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'
import {
  cityNames,
  lockupNames,
  logoNames,
  neighbourNames,
  poseNames,
  patternNames,
  sceneNames,
  teachingNames,
  windowNames,
  wordNames,
} from '../src/index.ts'
import { packageRoot } from '../build/brand.ts'

const expected: Readonly<Record<'index' | 'extra', Readonly<Record<string, readonly string[]>>>> = {
  index: {
    stampSources: cityNames,
    printedStampSources: cityNames,
    sceneSources: sceneNames,
    cityViewSources: cityNames,
    wordSources: wordNames,
    logoSources: logoNames,
    lockupSources: lockupNames,
    neighbourSources: neighbourNames,
    poseSources: poseNames,
    patternSources: patternNames,
    fontSources: ['Baloo2-Bold', 'AtkinsonNext-Regular', 'AtkinsonNext-Bold'],
  },
  extra: { pawWindowSources: windowNames, teachingSources: teachingNames },
}
const doors = ['index', 'extra'] as const
type Records = Record<string, Record<string, string>>

/** Modülü Metro'nun çalıştırdığı gibi çalıştırır; `require` dosya yolunu geri verir. */
function run(file: string): { records: Records; asked: string[] } {
  const asked: string[] = []
  const text = readFileSync(join(packageRoot, 'native', file), 'utf8')
  const code = text
    .replace(/^import (\w+) from ('[^']+')$/gm, 'const $1 = require($2)')
    .replace(/^export const (\w+) =/gm, 'exports.$1 =')
  const records: Records = {}
  const require = (path: string): string => {
    asked.push(path)
    return path.replace(/^\.\.\//, '')
  }
  runInNewContext(code, { exports: records, require })
  return { records, asked }
}

test('native adlar web ile aynı, her ad kendi dosyasına bağlı', () => {
  for (const door of doors) {
    const { records } = run(`${door}.js`)
    assert.deepEqual(Object.keys(records), Object.keys(expected[door]))
    for (const [record, names] of Object.entries(expected[door])) {
      const items = records[record] as Record<string, string>
      assert.deepEqual(Object.keys(items).sort(), [...names].sort(), record)
      for (const [name, file] of Object.entries(items)) {
        assert.match(file, new RegExp(`^assets/[a-z/-]+/${name}\\.(webp|ttf)$`), record)
        assert.ok(existsSync(join(packageRoot, file)), file)
      }
    }
  }
})

test('Metro ve Jest modülü, dosyayı ancak istendiğinde okur', () => {
  for (const door of doors) assert.deepEqual(run(`${door}.js`).asked, [])
  const { records, asked } = run('index.js')
  assert.equal(records['stampSources']?.['tokyo'], 'assets/native/stamp/tokyo.webp')
  assert.equal(asked.length, 1)
})

test('web modülü aynı dosyaları boylarıyla verir', () => {
  for (const door of doors) {
    const native = run(`${door}.js`).records
    const web = run(door === 'index' ? 'web.js' : 'extra.web.js').records as unknown as Record<
      string,
      Record<string, string | { uri: string; width: number; height: number }>
    >
    assert.deepEqual(Object.keys(web), Object.keys(native))
    for (const [record, items] of Object.entries(native)) {
      for (const [name, file] of Object.entries(items)) {
        const value = web[record]?.[name]
        assert.ok(value !== undefined, `${record}.${name}`)
        if (record === 'fontSources') assert.equal(value, file)
        else {
          assert.ok(typeof value === 'object')
          assert.equal(value.uri, file)
          assert.deepEqual({ width: value.width, height: value.height }, webpSize(readFileSync(join(packageRoot, file))), file)
        }
      }
    }
  }
})

test('tür dosyası bütün adları sayar', () => {
  for (const door of doors) {
    const types = readFileSync(join(packageRoot, 'native', `${door}.d.ts`), 'utf8')
    for (const [record, names] of Object.entries(expected[door])) {
      const body = new RegExp(`const ${record}: Readonly<([\\s\\S]*?)\\n>`).exec(types)?.[1]
      assert.ok(body, record)
      assert.deepEqual([...body.matchAll(/'([^']+)'/g)].map(([, name]) => name).sort(), [...names].sort(), record)
    }
  }
})

test('Android kaynak adları çakışmaz', () => {
  // React Native adı küçük harfe çevirir, harf ve rakam dışındaki işaretleri atar.
  const seen = new Map<string, string>()
  for (const door of doors) {
    for (const file of Object.values(run(`${door}.js`).records).flatMap((items) => Object.values(items))) {
      const id = file.replace(/\.\w+$/, '').toLowerCase().replaceAll('/', '_').replace(/[^a-z0-9_]/g, '')
      assert.equal(seen.get(id), undefined, `${file} ile ${seen.get(id)}`)
      seen.set(id, file)
    }
  }
})

test('uygulamaya eklenen yük bütçede', () => {
  const size = (file: string): number => statSync(join(packageRoot, file)).size
  const filesOf = (door: 'index' | 'extra'): string[] => Object.values(run(`${door}.js`).records).flatMap((items) => Object.values(items))
  const total = (files: readonly string[]): number => files.reduce((sum, file) => sum + size(file), 0)
  // Tofy'nin on bir pozu tam ekranda 384 px durur: hepsi 440 KB.
  assert.ok(total(filesOf('index')) <= 3_620_000, `@tofygo/art/native ${total(filesOf('index'))}`)
  assert.ok(total(filesOf('extra')) <= 800_000, `@tofygo/art/native/extra ${total(filesOf('extra'))}`)
  for (const file of [...filesOf('index'), ...filesOf('extra')]) assert.ok(size(file) <= 130_000, `${file} ${size(file)}`)
})

/** WebP başlığından piksel boyunu okur (kayıplı, kayıpsız ve genişletilmiş biçim). */
function webpSize(bytes: Buffer): { width: number; height: number } {
  assert.equal(bytes.toString('latin1', 0, 4) + bytes.toString('latin1', 8, 12), 'RIFFWEBP')
  const kind = bytes.toString('latin1', 12, 16)
  if (kind === 'VP8X') return { width: bytes.readUIntLE(24, 3) + 1, height: bytes.readUIntLE(27, 3) + 1 }
  if (kind === 'VP8L') {
    const bits = bytes.readUInt32LE(21)
    return { width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 }
  }
  return { width: bytes.readUInt16LE(26) & 0x3fff, height: bytes.readUInt16LE(28) & 0x3fff }
}
