import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { extname, join } from 'node:path'
import { test } from 'node:test'
import subsetFont from 'subset-font'
import { brandAvailable, packageRoot, readKit } from '../build/brand.ts'
import { openBrowser } from '../build/browser.ts'
import { extendedCharacters, fallbackFamily, fontFaces } from '../build/fonts.ts'
import { readFont, type SfntFont } from '../build/sfnt.ts'

const folder = join(packageRoot, 'assets/font')
const css = readFileSync(join(folder, 'fonts.css'), 'utf8')
const open = async (file: string): Promise<SfntFont> =>
  readFont(await subsetFont(readFileSync(join(folder, file)), '', { targetFormat: 'sfnt', keepAllGlyphs: true }))

const required = 'İıŞşĞğÇçÖöÜüâîûéñß“”’…–×'
/** Fontun özgün dosyasında hiç bulunmayan işaretler. Ok yerine ikon kullanılır; ₺ sistem yazısıyla çıkar. */
const notInSource: Readonly<Record<string, string>> = {
  'Baloo 2': '↔✓',
  'Atkinson Hyperlegible Next': '→←↑↓↔✓₺′″',
}
const lacking = (font: SfntFont, text: string): string[] => [...text].filter((c) => !font.codepoints.has(c.codePointAt(0) as number))

test('ilk inen dosyada Türkçe, İngilizce ve Batı Avrupa harfleri tam', async () => {
  const keyboard = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('')
  for (const face of fontFaces) assert.deepEqual(lacking(await open(`${face.file}.woff2`), required + keyboard), [], face.file)
})

test('ek dosya öteki Latin harflerini taşır', async () => {
  for (const face of fontFaces) assert.deepEqual(lacking(await open(`${face.file}-ext.woff2`), 'ąćęłńśźżčěřšůžőűățșāēīūģķļņ'), [], face.file)
})

test('native dosyada bütün Latin harfleri var', () => {
  for (const face of fontFaces) {
    const bytes = readFileSync(join(folder, 'native', `${face.file}.ttf`))
    assert.equal(bytes.readUInt32BE(0), 0x00010000, `${face.file} TrueType değil`)
    assert.deepEqual(lacking(readFont(bytes), required + 'ąćęłńśźżčěřšůžőűățș'), [], face.file)
  }
})

test('özgün fontta olmayan işaretlerin listesi güncel', { skip: brandAvailable() ? false : 'Marka deposu bu makinede yok.' }, () => {
  for (const face of fontFaces) {
    const text = notInSource[face.family] as string
    assert.deepEqual(lacking(readFont(readKit(face.source)), text), [...text], `${face.family} güncellenmiş; belgeyi de güncelle.`)
  }
})

test('ağırlık bütçesi: ilk yükleme en çok 55 KB', () => {
  const size = (file: string): number => statSync(join(folder, file)).size
  const first = fontFaces.reduce((sum, face) => sum + size(`${face.file}.woff2`), 0)
  const extra = fontFaces.reduce((sum, face) => sum + size(`${face.file}-ext.woff2`), 0)
  const native = fontFaces.reduce((sum, face) => sum + size(`native/${face.file}.ttf`), 0)
  assert.ok(first <= 55_000, `ilk yükleme ${first}`)
  assert.ok(first + extra <= 65_000, `ek harflerle ${first + extra}`)
  assert.ok(native <= 200_000, `native ${native}`)
})

test('fonts.css: her yüz swap ile iner, dosyası yerindedir, harf aralıkları çakışmaz', () => {
  const blocks = [...css.matchAll(/@font-face \{([^}]+)\}/g)].map(([, body]) => body as string)
  const web = blocks.filter((block) => block.includes('url('))
  assert.equal(web.length, 6)
  for (const block of web) {
    assert.match(block, /font-display: swap;/)
    const file = /url\("\.\/([^"]+)"\)/.exec(block)?.[1] as string
    assert.equal(extname(file), '.woff2')
    assert.ok(existsSync(join(folder, file)), file)
  }
  const codes = (block: string): Set<number> => {
    const set = new Set<number>()
    for (const [, first, last] of block.matchAll(/U\+([0-9A-F]+)(?:-([0-9A-F]+))?/g)) {
      for (let code = parseInt(first as string, 16); code <= parseInt((last ?? first) as string, 16); code += 1) set.add(code)
    }
    return set
  }
  for (const face of fontFaces) {
    const [base, extended] = web.filter((block) => block.includes(`./${face.file}`)).map(codes) as [Set<number>, Set<number>]
    assert.ok([...required].every((c) => base.has(c.codePointAt(0) as number)), face.file)
    assert.deepEqual([...extended].filter((code) => base.has(code)), [], face.file)
    assert.ok(extended.size > 60 && extended.size <= [...extendedCharacters].length)
  }
  for (const family of new Set(fontFaces.map((face) => face.family))) {
    assert.ok(css.includes(`font-family: "${family}";`))
    assert.ok(css.includes(`font-family: "${fallbackFamily(family)}";`))
  }
})

test('font inince yazının genişliği en çok %4 değişir, satırlar yerinde kalır', async (t) => {
  const { browser, page } = await openBrowser()
  t.after(() => browser.close())
  const sentences = [
    'Listen once more. Which one is the bus?',
    'Çocuğun bugün okuduğu ve dinlediği kelimeler burada durur. Hesabını dilediğin zaman silebilirsin.',
    'New word! Tap the picture and say it. Take your time.',
    'Ders yaklaşık on dakika sürer. Yeni bir şehir açıldığında sana haber veririz.',
  ]
  await page.route('http://art.test/**', async (route) => {
    const path = new URL(route.request().url()).pathname
    if (path === '/') return route.fulfill({ contentType: 'text/html', body: '<!doctype html><link rel="stylesheet" href="/fonts.css"><body></body>' })
    return route.fulfill({ body: readFileSync(join(folder, path)), contentType: path.endsWith('.css') ? 'text/css' : 'font/woff2' })
  })
  await page.goto('http://art.test/')
  const rows = await page.evaluate(
    async ([faces, texts]) => {
      const available = await Promise.all(
        faces.map((face) => document.fonts.load(`${face.weight} 18px "${face.family} Fallback"`).then((list) => list.length > 0, () => false)),
      )
      const box = (family: string, weight: number, text: string): { width: number; height: number; line: number } => {
        const span = document.createElement('span')
        span.style.cssText = `font:${weight} 18px/normal ${family};white-space:nowrap;display:inline-block`
        span.textContent = text
        const block = document.createElement('p')
        block.style.cssText = `font:${weight} 18px/normal ${family};width:326px;margin:0`
        block.textContent = text
        document.body.append(span, block)
        const result = { width: span.getBoundingClientRect().width, height: block.getBoundingClientRect().height, line: span.getBoundingClientRect().height }
        span.remove()
        block.remove()
        return result
      }
      const found = []
      for (const [i, face] of faces.entries()) {
        await document.fonts.load(`${face.weight} 18px "${face.family}"`, texts.join(''))
        for (const text of texts) {
          found.push({
            face: face.file,
            available: available[i] as boolean,
            text,
            real: box(`"${face.family}"`, face.weight, text),
            fallback: box(`"${face.family} Fallback"`, face.weight, text),
          })
        }
      }
      return found
    },
    [fontFaces.map(({ file, family, weight }) => ({ file, family, weight })), sentences] as const,
  )
  if (rows.some((row) => !row.available)) return t.skip('Bu makinede Arial ya da eş ölçülü bir font yok.')
  for (const { face, text, real, fallback } of rows) {
    assert.ok(Math.abs(real.line - fallback.line) <= 1, `${face}: satır ${real.line} / ${fallback.line}`)
    assert.ok(Math.abs(real.width / fallback.width - 1) <= 0.04, `${face}: "${text}" ${real.width} / ${fallback.width}`)
  }
  const moved = rows.filter((row) => Math.abs(row.real.height - row.fallback.height) > 2)
  // Yedek font makineden makineye değişir (Arial, Liberation Sans, Roboto). Satır sonuna tam denk gelen
  // bir cümle birinde kayabilir; ikincisi kayıyorsa ölçek yanlıştır.
  assert.ok(moved.length <= 1, moved.map((row) => `${row.face}: ${row.text}`).join('\n'))
})
