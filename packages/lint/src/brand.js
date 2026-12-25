// Markanın lint'e söyledikleri: adı, adının yazımı, çocuğa ve koda girmeyen kendi sözleri. Marka klasöründen üretilir.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

/** @typedef {{ word: string, say: string, name: string, route: string, file: string }} CodeWord */
/** @typedef {{ name: string, about: string, character?: string, spelling?: { wrong: string, right: string }, child?: Record<string, string>, code?: CodeWord[] }} Language */

/** @type {Language} */
export const language = JSON.parse(readFileSync(createRequire(import.meta.url).resolve('@ds/brand/language.json'), 'utf8'));
