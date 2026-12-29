// Token bağı: bir ham değer değişince yalnızca onu okuyanlar değişir. Renk, boşluk, ölçü, köşe, yazı, süre ve eğri burada denenir; ses ile titreşimin eşi packages/brand/test/feel-reach.test.ts.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { defaultBrand } from '../../brand/build/read.ts';
import { brandTokensDir, loadTokens, tokensDir, type ModeKey, type TokenTable } from '../build/load.ts';
import { cssName, jsPath } from '../build/names.ts';
import { cssOf, figmaOf, nativeOf } from './outputs-of.ts';

type Json = Record<string, unknown>;
const read = (file: string) => JSON.parse(readFileSync(file.startsWith('brand/') ? new URL(file.slice(6), brandTokensDir(defaultBrand)) : new URL(file, tokensDir), 'utf8')) as Json;

/** Ham token'ı doğrudan ya da başka bir token'ın içinden okuyanlar. Bağ kaynağın kendisinden çıkar, derleyiciden değil. */
async function readersOf(raw: string, table: TokenTable): Promise<Set<string>> {
  const files = ['dimension', 'type', 'motion', 'other', 'color.light', 'color.dark', 'color.light-high', 'color.dark-high', 'audience.child', 'audience.adult'];
  const links = new Map<string, Set<string>>();
  const walk = (node: Json, path: string[]): void => {
    if ('$value' in node) {
      const own = links.get(path.join('.')) ?? new Set<string>();
      for (const [, id = ''] of JSON.stringify(node.$value).matchAll(/\{([^{}"]+)\}/g)) own.add(id);
      links.set(path.join('.'), own);
    } else for (const [name, child] of Object.entries(node)) if (!name.startsWith('$') && typeof child === 'object' && child !== null) walk(child as Json, [...path, name]);
  };
  const component = [...new Set(table.tokens.map(({ file }) => file))].filter((file) => file.startsWith('component/'));
  for (const file of [...files.flatMap((name) => { try { read(`semantic/${name}.json`); return [`semantic/${name}.json`]; } catch { return []; } }), ...component]) walk(read(file), []);
  // `default` boyunu derleme kitleye göre `md` ya da `lg`den üretir.
  for (const { id, alias } of table.tokens) if (id.endsWith('.default') && !links.has(id)) links.set(id, new Set(Object.values(alias).filter((name) => name !== undefined)));
  const found = new Set([raw]);
  for (let before = 0; before !== found.size; ) {
    before = found.size;
    for (const [id, from] of links) if ([...from].some((name) => found.has(name))) found.add(id);
  }
  return found;
}

const changedIn = (before: TokenTable, after: TokenTable) =>
  new Set(before.tokens.filter(({ id, values }) => (Object.keys(values) as ModeKey[]).some((mode) => JSON.stringify(values[mode]) !== JSON.stringify(after.byId.get(id)!.values[mode]))).map(({ id }) => id));

/** CSS'te yazısı değişen değişkenler. */
const changedVariables = (before: string, after: string) => {
  const list = (css: string) => [...css.matchAll(/(--[\w-]+):([^;}]*)/g)].map(([, name, value]) => `${name}:${value}`);
  const [a, b] = [new Set(list(before)), new Set(list(after))];
  return new Set([...a].filter((line) => !b.has(line)).concat([...b].filter((line) => !a.has(line))).map((line) => line.split(':')[0]!));
};
const nativeTokens = async (code: string) => (await import(`data:text/javascript,${encodeURIComponent(code)}`)) as { getTokens: (modes: object) => Json };
const leaves = (node: unknown, path: string[] = []): [string, string][] =>
  typeof node === 'object' && node !== null && !Array.isArray(node) && !('fontFamily' in node) && !('easing' in node) ? Object.entries(node).flatMap(([name, child]) => leaves(child, [...path, name])) : [[path.join('.'), JSON.stringify(node)]];

const cases: [what: string, file: string, raw: string, value: unknown][] = [
  ['renk', 'brand/color.json', 'ref.green.500', { colorSpace: 'srgb', hex: '#0a6b2e', components: [10 / 255, 107 / 255, 46 / 255] }],
  ['köşe', 'brand/shape.json', 'ref.radius.4', { value: 3, unit: 'px' }],
  ['yazı ağırlığı', 'brand/type.json', 'ref.font-weight.regular', 700],
  ['eğri', 'brand/motion.json', 'ref.easing.lift', [0, 0, 1, 1]],
  ['boşluk', 'ref/dimension.json', 'ref.space.4', { value: 17, unit: 'px' }],
  ['ölçü', 'ref/dimension.json', 'ref.size.48', { value: 50, unit: 'px' }],
  ['süre', 'ref/motion.json', 'ref.duration.280', { value: 281, unit: 'ms' }],
  ['yazı boyu', 'ref/type.json', 'ref.font-size.18', { value: 19, unit: 'px' }],
];
for (const [what, file, raw, value] of cases)
  test(`${what}: ${raw} değişince yalnızca okuyanı değişir`, async () => {
    const json = read(file);
    const node = raw.split('.').reduce((at, name) => (at as Json)[name], json as unknown) as Json | undefined;
    assert.ok(node && '$value' in node, `${raw} ${file} içinde yok`);
    node.$value = value;
    const [before, after] = [await loadTokens(), await loadTokens({ overrides: { [file]: JSON.stringify(json) } })];
    const readers = await readersOf(raw, before);
    const changed = changedIn(before, after);
    assert.ok(changed.size > 1, 'hiçbir token değişmedi');
    assert.deepEqual([...changed].filter((id) => !readers.has(id)), [], 'okumadığı hâlde değişti');
    assert.deepEqual([...readers].filter((id) => !changed.has(id)), [], 'okuduğu hâlde değişmedi');

    const names = new Set([...readers].map(cssName));
    const variables = changedVariables(cssOf(before), cssOf(after));
    assert.ok(variables.size > 0, 'CSS değişmedi');
    assert.deepEqual([...variables].filter((name) => !names.has(name)), [], 'CSS: okumayan değişken değişti');

    const paths = new Set([...readers].map((id) => jsPath(id).join('.')));
    const [from, to] = await Promise.all([nativeTokens(nativeOf(before)), nativeTokens(nativeOf(after))]);
    const native = new Set<string>();
    for (const theme of ['light', 'dark']) for (const audience of ['child', 'adult']) {
      const now = new Map(leaves(to.getTokens({ theme, audience })));
      for (const [path, was] of leaves(from.getTokens({ theme, audience }))) if (now.get(path) !== was) native.add(path);
    }
    assert.ok(native.size > 0, 'native değişmedi');
    assert.deepEqual([...native].filter((path) => !paths.has(path)), [], 'native: okumayan token değişti');

    const rows = (table: TokenTable) => new Map((JSON.stringify(figmaOf(table)).match(/\{"name":"[^"]+","type":"[^"]*".*?\}\}/g) ?? []).map((row) => [/"name":"([^"]+)"/.exec(row)![1]!, row.replace(/"description":"(?:[^"\\]|\\.)*",?/, '')]));
    const [old, now] = [rows(before), rows(after)];
    const figma = [...old].filter(([name, row]) => now.get(name) !== row).map(([name]) => name.replaceAll('/', '.')).map((id) => (readers.has(id) ? id : id.replace(/(?:\.(?:child|adult))?\.[^.]+$/, '')));
    assert.ok(figma.length > 0, 'Figma değişmedi');
    assert.deepEqual(figma.filter((id) => !readers.has(id)), [], 'Figma: okumayan değişken değişti');
  });
