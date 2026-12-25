// Çizimlerin metinleri: çocuğun duyduğu İngilizce cümle ve Türkçe karşılığı. Her marka ayrı denetlenir.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { brandIds, readBrand } from '../../brand/build/read.ts';

type Line = [where: string, text: string | undefined];
const sentences = (text: string): string[] => text.split(/(?<=[.!?])\s+/).filter(Boolean);
const words = (sentence: string): number => sentence.split(/\s+/).length;

for (const id of brandIds()) {
  const { pictures, character, language } = readBrand(id);
  const { cities, scenes, neighbours = {}, teaching = {} } = pictures;
  const drawn = Object.entries({ cities, scenes, neighbours, teaching, poses: character?.poses ?? {} }).flatMap(([group, entries]) =>
    Object.entries(entries as Record<string, Record<string, string | undefined>>).map(([name, texts]) => ({ where: `${group}.${name}`, texts })),
  );
  /** Çocuğun duyacağı ya da okuyacağı İngilizce cümleler. */
  const child: Line[] = [
    ...drawn.flatMap(({ where, texts }): Line[] => [[where, texts['alt']], ...('caption' in texts ? [[`${where}.caption`, texts['caption']] as Line] : [])]),
    ...Object.entries(pictures.words).map(([name, word]): Line => [`words.${name}`, word.alt]),
  ];
  const turkish: Line[] = [
    ...drawn.flatMap(({ where, texts }): Line[] => [[where, texts['altTr']], ...('caption' in texts ? [[`${where}.caption`, texts['captionTr']] as Line] : [])]),
    ...Object.entries(pictures.words).map(([name, word]): Line => [`words.${name}`, word.tr]),
  ];

  test(`${id}: çocuk cümlesi en çok sekiz kelime, büyük harfle başlar, noktayla biter`, () => {
    for (const [where, text] of child) {
      assert.ok(text, `${where}: İngilizce cümle yok`);
      for (const sentence of sentences(text)) {
        assert.ok(words(sentence) <= 8, `${where}: "${sentence}"`);
        assert.match(sentence, /^[A-Z].*[.]$/, `${where}: "${sentence}"`);
      }
    }
  });

  test(`${id}: her metnin Türkçesi var ve yetişkin sınırında kalır`, () => {
    for (const [where, text] of turkish) {
      assert.ok(text, `${where}: Türkçe karşılığı yok`);
      for (const sentence of sentences(text)) assert.ok(words(sentence) <= 18, `${where}: "${sentence}"`);
    }
  });

  test(`${id}: alt metin "resim" diye başlamaz, kaçınılan söz içermez`, () => {
    const avoided = new RegExp(`\\b(${['wrong', 'lost', 'fail', 'hurry', 'last chance', 'miss you', 'genius', 'perfect', ...Object.keys(language.child ?? {})].join('|')})\\b`, 'i');
    for (const [where, text = ''] of [...child, ...turkish]) {
      assert.doesNotMatch(text, avoided, where);
      assert.doesNotMatch(text, /^(a |an |the )?(picture|image|photo|drawing|illustration)\b/i, where);
      assert.doesNotMatch(text, /(resmi|görseli|fotoğrafı|çizimi)\.?$/i, where);
    }
  });

  test(`${id}: kelimenin İngilizcesi adıyla aynıdır`, () => {
    for (const [name, { en }] of Object.entries(pictures.words)) assert.equal(en, name.replaceAll('-', ' '));
  });
}
