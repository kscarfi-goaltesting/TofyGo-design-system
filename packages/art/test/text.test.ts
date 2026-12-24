import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  cities,
  cityNames,
  neighbourNames,
  neighbours,
  poseNames,
  poses,
  sceneNames,
  scenes,
  teachingNames,
  teachingPictures,
  wordNames,
  words,
} from '../src/index.ts'

/** Çocuğun duyacağı ya da okuyacağı İngilizce cümleler. */
const childTexts: [string, string][] = [
  ...cityNames.map((name): [string, string] => [`cities.${name}`, cities[name].alt]),
  ...sceneNames.map((name): [string, string] => [`scenes.${name}`, scenes[name].alt]),
  ...wordNames.map((name): [string, string] => [`words.${name}`, words[name].alt]),
  ...neighbourNames.map((name): [string, string] => [`neighbours.${name}`, neighbours[name].alt]),
  ...poseNames.map((name): [string, string] => [`poses.${name}`, poses[name].alt]),
  ...teachingNames.flatMap((name): [string, string][] => {
    const { alt, caption } = teachingPictures[name]
    return [[`teaching.${name}`, alt], ...(caption === undefined ? [] : [[`teaching.${name}.caption`, caption] as [string, string]])]
  }),
]

const turkishTexts: [string, string][] = [
  ...cityNames.map((name): [string, string] => [`cities.${name}`, cities[name].altTr]),
  ...sceneNames.map((name): [string, string] => [`scenes.${name}`, scenes[name].altTr]),
  ...neighbourNames.map((name): [string, string] => [`neighbours.${name}`, neighbours[name].altTr]),
  ...poseNames.map((name): [string, string] => [`poses.${name}`, poses[name].altTr]),
  ...teachingNames.map((name): [string, string] => [`teaching.${name}`, teachingPictures[name].altTr]),
]

const sentences = (text: string): string[] => text.split(/(?<=[.!?])\s+/).filter((sentence) => sentence !== '')

test('çocuk cümlesi en çok sekiz kelime, büyük harfle başlar, noktayla biter', () => {
  for (const [where, text] of childTexts) {
    for (const sentence of sentences(text)) {
      assert.ok(sentence.split(/\s+/).length <= 8, `${where}: "${sentence}"`)
      assert.match(sentence, /^[A-Z].*[.]$/, `${where}: "${sentence}"`)
    }
  }
})

test('alt metin "resim" diye başlamaz, kaçınılan söz ve sınav adı içermez', () => {
  const avoided = /\b(wrong|lost|fail|hurry|last chance|miss you|genius|perfect|toefl)\b/i
  for (const [where, text] of [...childTexts, ...turkishTexts]) {
    assert.doesNotMatch(text, avoided, where)
    assert.doesNotMatch(text, /^(a |an |the )?(picture|image|photo|drawing|illustration)\b/i, where)
    assert.doesNotMatch(text, /(resmi|görseli|fotoğrafı|çizimi)\.?$/i, where)
  }
})

test('Türkçe metin boş değil, yetişkin sınırında kalır', () => {
  for (const [where, text] of turkishTexts) {
    assert.ok(text.length > 0, where)
    for (const sentence of sentences(text)) assert.ok(sentence.split(/\s+/).length <= 18, `${where}: "${sentence}"`)
  }
  for (const name of wordNames) assert.ok(words[name].tr.length > 0, name)
})

test('kelimenin İngilizcesi adıyla aynıdır', () => {
  for (const name of wordNames) assert.equal(words[name].en, name.replace('-', ' '))
})
