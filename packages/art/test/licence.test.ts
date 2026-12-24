import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { brandAvailable, brandRoot, packageRoot, readKit } from '../build/brand.ts'
import { fontFaces } from '../build/fonts.ts'

const licence = readFileSync(join(packageRoot, 'LICENSE-THIRD-PARTY.md'), 'utf8')

test('iki fontun telif satırı ve lisans metni pakette', () => {
  assert.match(licence, /Copyright 2019 The Baloo 2 Project Authors/)
  assert.match(licence, /Copyright 2020-2024 The Atkinson Hyperlegible Next Project Authors/)
  assert.equal(licence.match(/SIL OPEN FONT LICENSE Version 1\.1 - 26 February 2007/g)?.length, 2)
  const { files } = JSON.parse(readFileSync(join(packageRoot, 'package.json'), 'utf8')) as { files: string[] }
  assert.ok(files.includes('LICENSE-THIRD-PARTY.md'))
})

test('font dosyasının içindeki telif ve lisans satırı duruyor', () => {
  for (const face of fontFaces) {
    const bytes = readFileSync(join(packageRoot, 'assets/font/native', `${face.file}.ttf`))
    for (const text of ['Copyright', 'Open Font License']) {
      const wide = Buffer.from(text, 'utf16le').swap16()
      assert.ok(bytes.includes(wide) || bytes.includes(text), `${face.file}: ${text}`)
    }
  }
})

test('metinler marka deposuyla aynı', { skip: brandAvailable() ? false : 'Marka deposu bu makinede yok.' }, () => {
  for (const file of ['font/OFL-Baloo2.txt', 'font/OFL-AtkinsonHyperlegibleNext.txt']) {
    const text = readKit(file).toString('utf8').replace(/^\uFEFF/, '').replaceAll('\r\n', '\n').trim()
    assert.ok(licence.includes(text), file)
  }
  const brand = readFileSync(join(brandRoot, 'LISANSLAR.md'), 'utf8')
  for (const line of brand.split('\n').filter((item) => /^(Bu depoda|Openly)/.test(item))) assert.ok(licence.includes(line), line)
})
