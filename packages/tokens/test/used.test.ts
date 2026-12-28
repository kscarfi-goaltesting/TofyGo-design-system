import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { defaultBrand } from '../../brand/build/read.ts';
import { brandTokensDir, tokensDir } from '../build/load.ts';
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
  const used = new Set(web.match(/--ds-[\w-]+/g));
  const native = sources('react-native/src', /\.tsx?$/);
  // `default` boyunu derleme bu ikisinden üretir (`ds.default-size`).
  const defaults = new Set(meta.filter(({ id }) => id.endsWith('.default')).flatMap(({ id }) => ['md', 'lg'].map((size) => id.replace(/default$/, size))));
  const unused = meta.filter(({ id, layer, css }) => layer === 'component' && !(css && used.has(css)) && !defaults.has(id) && !readsNative(native, id.split('.').map(camel)));
  assert.deepEqual(unused.map(({ id }) => id), [], 'hiçbir bileşen okumuyor');
});

test('her ham ve anlamsal token’ı biri okur: bir token, bir bileşen ya da mantık', () => {
  const meta = JSON.parse(readFileSync(new URL('../dist/meta.json', import.meta.url), 'utf8')) as TokenMeta[];
  const files = [tokensDir, brandTokensDir(defaultBrand)].flatMap((folder) =>
    readdirSync(folder, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.json') && file !== 'contrast.json').map((file) => readFileSync(new URL(file, folder), 'utf8')),
  );
  const read = new Set(files.flatMap((text) => [...text.matchAll(/\{([a-z][\w.-]*)\}/g)].map((match) => match[1])));
  for (const text of files) for (const [, name] of text.matchAll(/"ds\.default-size": "([\w-]+)"/g)) read.add(`default-size.${name}`);
  // Mantığın sayıları token'dan üretilir, yanlarında kaynağın adı yazar.
  const logic = ['timing', 'default-size'].map((name) => readFileSync(new URL(`core/src/logic/${name}.ts`, packages), 'utf8')).join('\n');
  for (const [, names = ''] of logic.matchAll(/`([a-z][\w.+ -]*)`/g)) for (const name of names.split(' + ')) read.add(name.replace(/\.delay$/, ''));
  const react = [...sources('react/src', /\.(css|tsx?)$/), ...sources('core/src', /\.tsx?$/)].join('\n');
  const web = new Set(react.match(/--ds-[\w-]+/g));
  // Sesin vuruş anı da token'dan hesaplanır.
  for (const [, name] of readFileSync(new URL('brand/build/strike.ts', packages), 'utf8').matchAll(/ms\('([\w.-]+)'\)/g)) read.add(name);
  // Kırılım değişken olamaz: CSS'e derlenirken değeri yazılır.
  for (const [, name] of react.matchAll(/token\(([\w.-]+)\)/g)) read.add(name);
  const native = sources('react-native/src', /\.tsx?$/);
  const unused = meta.filter(
    ({ id, layer, css, description }) =>
      layer !== 'component' &&
      !read.has(id) &&
      !(css && web.has(css)) &&
      // Eğriyi, karakterin ve çizimlerin rengini dosyalar okur. Süre bütçesi bir kuraldır: onu hareketin testleri ve belge okur.
      !/^(ref\.(easing|character|drawing)|budget)\./.test(id) &&
      !/uygulamanın kendi/i.test(description ?? '') &&
      !(layer === 'semantic' && readsNative(native, id.split('.').map(camel))),
  );
  assert.deepEqual(unused.map(({ id }) => id), [], 'kimse okumuyor');
});
