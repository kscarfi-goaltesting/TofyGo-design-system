// Çizimlerin yazım kuralları: düz biçimlerden oluşur, dışarıya bağlanmaz, boyunu kaptan alır. Her marka ayrı denetlenir.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { brandIds, readBrand } from '../../brand/build/read.ts';
import { drawingsOf } from './drawings.ts';

/** Gradyan, bulanıklık, gölge, resim, yazı ve betik burada yoktur. */
const shapes = ['svg', 'g', 'defs', 'clipPath', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon'];
/** Baskı dokusu: yalnızca `printed-stamp` içinde. */
const texture = ['filter', 'feTurbulence', 'feDisplacementMap', 'feColorMatrix', 'feComposite'];

const fullHex = (color: string): string => (color.length === 4 ? `#${[...color.slice(1)].map((digit) => digit + digit).join('')}` : color).toUpperCase();
const colorsOf = (svg: string): string[] => [...svg.matchAll(/(?:fill|stroke|color)="([^"]+)"/g)].map(([, value]) => value!).filter((value) => value !== 'none');

for (const id of brandIds()) {
  const brand = readBrand(id);
  const drawings = drawingsOf(brand);

  test(`${id}: SVG yalnızca düz biçimlerden oluşur`, () => {
    for (const { family, name, svg } of drawings) {
      const allowed = family === 'printed-stamp' ? [...shapes, ...texture] : shapes;
      for (const [, element] of svg.matchAll(/<([a-zA-Z]+)/g)) assert.ok(allowed.includes(element!), `${name}: <${element}>`);
    }
  });

  test(`${id}: dış bağlantı, betik ve satır içi biçim yok`, () => {
    for (const { name, svg } of drawings) {
      assert.doesNotMatch(svg, /\b(?:xlink:)?href=/, name);
      assert.doesNotMatch(svg, /\s(?:style|class|on[a-z]+)=/, name);
      assert.doesNotMatch(svg, /url\((?!#)/, name);
      assert.deepEqual([...svg.matchAll(/https?:\/\/[^"]+/g)].map(([address]) => address), ['http://www.w3.org/2000/svg'], name);
    }
  });

  test(`${id}: boy kaptan gelir: viewBox var, sabit genişlik ve yükseklik yok`, () => {
    for (const { name, svg } of drawings) assert.match(svg.slice(0, svg.indexOf('>')), /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="-?[\d.]+ -?[\d.]+ [\d.]+ [\d.]+"$/, name);
  });

  test(`${id}: kimlikler markanın önekiyle başlar, çizime özeldir ve her başvuru yerini bulur`, () => {
    const seen = new Set<string>();
    for (const { name, svg } of drawings) {
      const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map(([, value]) => value!);
      for (const own of ids) {
        assert.ok(own.startsWith(`${brand.json.prefix}-`), `${name}: ${own}`);
        assert.ok(!seen.has(own), `${name}: ${own} başka bir çizimde de var`);
        seen.add(own);
      }
      for (const [, target] of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(target!), `${name}: #${target}`);
    }
  });

  // Çizim `<img>` içinde durur: sayfanın rengini (`currentColor`) ve değişkenini okuyamaz.
  test(`${id}: renkler çizimin içinde yazılıdır`, () => {
    for (const { name, svg } of drawings) for (const color of colorsOf(svg)) assert.match(color, /^#(?:[\da-f]{3}|[\da-f]{6})$/i, `${name}: ${color}`);
  });

  test(`${id}: karakterin rengi yalnızca pozlarda ve simgeli logodadır`, () => {
    const { ref } = JSON.parse(readFileSync(brand.path('tokens/color.json'), 'utf8')) as { ref: { character?: Record<string, { $value?: { hex: string } }> } };
    const own = Object.values(ref.character ?? {}).flatMap(({ $value }) => ($value ? [$value.hex.toUpperCase()] : []));
    if (!brand.character) assert.deepEqual(own, [], 'karakteri olmayan markada ref.character yazılmaz');
    for (const color of own) {
      const drawn = drawings.filter(({ svg }) => colorsOf(svg).map(fullHex).includes(color));
      assert.ok(drawn.some(({ family }) => family === 'pose'), `${color} hiçbir pozda yok; tokens/color.json eskimiş`);
      assert.deepEqual(drawn.filter(({ family }) => family !== 'pose' && family !== 'lockup').map(({ name }) => name), [], color);
    }
  });
}
