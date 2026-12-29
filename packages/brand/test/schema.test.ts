// Şemadaki her alan gerçekten sorulur: biri silinince derleme durur ve hangi dosyada hangi alanın eksik olduğunu söyler.
// eslint-disable-next-line @typescript-eslint/triple-slash-reference -- `subset-font` kendi türleriyle gelmez
/// <reference path="../build/subset-font.d.ts" />
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import subsetFont from 'subset-font';
import { checkBrand } from '../build/check.ts';
import { neededCharacters } from '../build/fonts.ts';
import { defaultBrand, readBrand, type Brand } from '../build/read.ts';
import { fieldsOf, shapes } from '../build/schema.ts';

/** Bütün parçaları olan marka: maskotu, amblemi, sesi, şehri ve kelimesi. */
const full = readBrand(defaultBrand);
type Json = Record<string, unknown>;
const copy = (): Brand => ({ ...full, ...(structuredClone({ fonts: full.fonts, logo: full.logo, emblem: full.emblem, character: full.character, pictures: full.pictures, sounds: full.sounds }) as Pick<Brand, 'fonts' | 'logo' | 'pictures'>) });
const errors = (brand: Brand): string[] => checkBrand(brand.id, brand).filter(({ level }) => level === 'error').map(({ where, message }) => `${where}: ${message}`);
const first = (group: object | undefined): Json => Object.values(group ?? {})[0] as Json;

const at: Record<keyof typeof shapes, (brand: Brand) => Json> = {
  face: ({ fonts }) => fonts.faces[0] as unknown as Json,
  logo: ({ logo }) => logo as unknown as Json,
  segment: ({ emblem }) => emblem!.segments[0] as unknown as Json,
  core: ({ emblem }) => emblem!.core as unknown as Json,
  motion: ({ character }) => character!.motions['correct'] as unknown as Json,
  stand: ({ character }) => character!.motions['stamp']!.stand as unknown as Json,
  pose: ({ character }) => character!.poses['empty'] as unknown as Json,
  passport: ({ character }) => character!.poses['welcome']!.passport as unknown as Json,
  sound: ({ sounds }) => sounds!['tap'] as unknown as Json,
  city: ({ pictures }) => first(pictures.cities),
  word: ({ pictures }) => first(pictures.words),
  picture: ({ pictures }) => first(pictures.scenes),
};

test('dokunulmamış markada eksik yok', () => assert.deepEqual(errors(copy()), []));

for (const [name, shape] of Object.entries(shapes) as [keyof typeof shapes, (typeof shapes)[keyof typeof shapes]][])
  test(`${name}: ${fieldsOf(shape).join(', ')} silinince söylenir`, () => {
    for (const field of fieldsOf(shape)) {
      const brand = copy();
      const path = field.split('.');
      const node = path.slice(0, -1).reduce<Json>((own, key) => own[key] as Json, at[name](brand));
      assert.ok(path.at(-1)! in node, `${name}.${field} zaten yok`);
      delete node[path.at(-1)!];
      const found = errors(brand);
      assert.ok(found.some((line) => line.includes(`${field}: `)), `${name}.${field} silindi, derleme susuyor:\n${found.join('\n')}`);
    }
  });

const folder = mkdtempSync(join(tmpdir(), 'sema-'));
after(() => rmSync(folder, { recursive: true, force: true }));
/** Tek bir dosyası değiştirilmiş marka. */
const swapped = (path: string, change: (json: Json) => void): string[] => {
  const json = structuredClone(JSON.parse(readFileSync(full.path(path), 'utf8')) as Json);
  change(json);
  writeFileSync(join(folder, 'dosya.json'), JSON.stringify(json));
  return errors({ ...copy(), path: (...parts) => (parts.join('/') === path ? join(folder, 'dosya.json') : full.path(...parts)) });
};

test('köşe eksi olmaz, basamaklar keskinden yumuşağa sıralanır', () => {
  type Shape = { ref: { radius: Record<string, { $value: { value: number } }> } };
  assert.match(swapped('tokens/shape.json', (json) => void ((json as Shape).ref.radius['3']!.$value.value = -6)).join(), /ref\.radius\.3: -6 px yazıyor\. Köşe sıfırdan küçük olmaz/);
  assert.match(swapped('tokens/shape.json', (json) => void ((json as Shape).ref.radius['9']!.$value.value = 2)).join(), /ref\.radius\.9: 2 px, bir önceki basamak/);
});

test('yalnızca `hex` değişince derleme susmaz: ekrana çıkan öbürüdür', () => {
  type Colors = { ref: { brand: Record<string, { $value: { hex: string } }> } };
  assert.match(swapped('tokens/color.json', (json) => void ((json as Colors).ref.brand['500']!.$value.hex = '#123456')).join(), /ref\.brand\.500: `hex` #123456 diyor, `components` #/);
});

test('fontta eksik Türkçe harf söylenir: ekranda başka fontun harfi durur, gözle zor görülür', async () => {
  const { file } = full.fonts.faces[0]!;
  const poor = join(folder, 'eksik.ttf');
  writeFileSync(poor, await subsetFont(readFileSync(full.path('fonts', `${file}.ttf`)), neededCharacters.replace(/[Şğ]/g, ''), { targetFormat: 'sfnt' }));
  const brand: Brand = { ...copy(), path: (...parts) => (parts.join('/') === `fonts/${file}.ttf` ? poor : full.path(...parts)) };
  assert.match(errors(brand).join('\n'), /fontta şu harfler yok: ğ Ş\./);
});
