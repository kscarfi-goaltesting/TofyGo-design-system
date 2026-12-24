import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { pawShape } from '../src/index.ts'
import { packageRoot } from '../build/brand.ts'

const svg = readFileSync(join(packageRoot, 'assets/paw/paw.svg'), 'utf8')

test('pati izi kitteki çizimle aynı sayılardır', () => {
  // Kitteki dosyada bütün pati 8 birim yukarı kaydırılmıştır; veri bu kaymayı içerir.
  assert.match(svg, /translate\(0 -8\)/)
  assert.equal(pawShape.viewBox, /viewBox="([^"]+)"/.exec(svg)?.[1])
  const toes = [...svg.matchAll(/<ellipse cx="(\d+)" cy="(\d+)" rx="(\d+)" ry="(\d+)" transform="rotate\((-?\d+) \d+ \d+\)"/g)].map(
    ([, cx, cy, rx, ry, rotate]) => ({
      cx: Number(cx),
      cy: Number(cy) - 8,
      rx: Number(rx),
      ry: Number(ry),
      rotate: Number(rotate),
    }),
  )
  assert.deepEqual([...pawShape.toes], toes)
  const pad = / d="M(\d+) (\d+)([^"]+)"/.exec(svg)
  assert.ok(pad)
  assert.equal(pawShape.pad, `M${pad[1]} ${Number(pad[2]) - 8}${pad[3]}`)
})

test('dört parmak soldan sağa sıralıdır: reading, listening, speaking, writing', () => {
  assert.equal(pawShape.toes.length, 4)
  const xs = pawShape.toes.map((toe) => toe.cx)
  assert.deepEqual(xs, [...xs].sort((a, b) => a - b))
})
