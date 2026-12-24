import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { logoShape } from '../src/logos.ts'

const box = (name: string) => {
  const svg = readFileSync(new URL(`../assets/lockup/${name}.svg`, import.meta.url), 'utf8')
  const [, , width = 0, height = 0] = /viewBox="([^"]+)"/.exec(svg)![1]!.split(' ').map(Number)
  return { width, height, icon: Number(/<rect width="([\d.]+)"/.exec(svg)![1]) }
}
const near = (a: number, b: number, what: string) => assert.ok(Math.abs(a - b) < 0.01, `${what}: ${a} yerine ${b}`)

test('logonun ölçüleri marka dosyasındakiyle aynı', () => {
  const across = box('horizontal')
  near(logoShape.icon.horizontal, across.icon, 'yatay simge')
  near(logoShape.icon.horizontal + logoShape.gap + logoShape.width, across.width, 'yatay en')
  near(logoShape.height, across.height, 'yatay boy')
  const down = box('stacked')
  near(logoShape.icon.stacked, down.icon, 'dikey simge')
  near(logoShape.width, down.width, 'dikey en')
  near(logoShape.icon.stacked + logoShape.gap + logoShape.height, down.height, 'dikey boy')
})
