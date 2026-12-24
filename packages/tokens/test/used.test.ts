import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import type { TokenMeta } from '../build/meta.ts';

const packages = new URL('../../', import.meta.url);
const sources = (folder: string, kind: RegExp) =>
  readdirSync(new URL(folder, packages), { recursive: true, encoding: 'utf8' }).filter((file) => kind.test(file) && !/\.test\./.test(file)).map((file) => readFileSync(new URL(`${folder}/${file}`, packages), 'utf8'));
const camel = (name: string) => name.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());

/**
 * Native kodu token'ı adıyla (`t.accordion.icon.default`), adı değişkenle (`token.height[size]`) ya da grubu bütün olarak (`token.icon`) okur.
 * Dosyanın gruba verdiği kısa ad (`const token = t.accordion`) ve ayırıp aldığı parçalar da sayılır.
 */
function readsNative(files: string[], [top = '', first = '', ...rest]: string[]): boolean {
  const leaf = rest.at(-1);
  const group = `(?:\\bt|\\btokens|useTokens\\(\\)|outerTokens)\\.${top}\\b`;
  return files.some((file) => {
    if (!new RegExp(`\\b${top}\\b`).test(file)) return false;
    const names = [...file.matchAll(new RegExp(`const (\\w+)(?::[^=;]+)? = ${group}(?![.\\[])|\\b${top}: (\\w+)[ ,}][^;]*= useTokens\\(\\)`, 'g'))].map((match) => match[1] ?? match[2]);
    const from = `(?:${[group, ...names.map((name) => `\\b${name}`)].join('|')})`;
    if (new RegExp(`${from}\\??\\.?\\[|\\w\\[(?:name|key|kind|id)\\]`).test(file) && new RegExp(`${from}\\??\\.?\\[`).test(file)) return true;
    const picked = [...file.matchAll(new RegExp(`const \\{([^}]*)\\} = ${from}(?![.\\[])`, 'g'))].some(([, inner = '']) => new RegExp(`\\b${first}\\b`).test(inner));
    if (picked) return true;
    const path = `${from}\\.${first}`;
    return leaf === undefined ? new RegExp(`${path}\\b`).test(file) : new RegExp(`${path}(?:\\.\\w+)*\\.${leaf}\\b|${path}(?:\\.\\w+)*\\??\\.?\\[|${path}\\b(?!\\??[.\\[])`).test(file);
  });
}

test('her bileşen token’ını bir bileşen okur: değişince bir şey değişir', () => {
  const meta = JSON.parse(readFileSync(new URL('../dist/meta.json', import.meta.url), 'utf8')) as TokenMeta[];
  const web = [...sources('react/src', /\.(css|tsx?)$/), ...sources('core/src', /\.tsx?$/)].join('\n');
  const used = new Set(web.match(/--tg-[\w-]+/g));
  const native = sources('react-native/src', /\.tsx?$/);
  // `default` boyunu derleme bu ikisinden üretir (`com.tofygo.default-size`).
  const defaults = new Set(meta.filter(({ id }) => id.endsWith('.default')).flatMap(({ id }) => ['md', 'lg'].map((size) => id.replace(/default$/, size))));
  const unused = meta.filter(({ id, layer, css }) => layer === 'component' && !(css && used.has(css)) && !defaults.has(id) && !readsNative(native, id.split('.').map(camel)));
  assert.deepEqual(unused.map(({ id }) => id), [], 'hiçbir bileşen okumuyor');
});
