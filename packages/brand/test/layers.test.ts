// Katmanlar aşağı doğru okur: ürün → birleşik → temel → temel parça → core → marka paketleri. Ters yönde içe aktarma burada düşer.
import { deepEqual, ok } from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, dirname, extname, join, relative, resolve } from 'node:path';
import { test } from 'node:test';
import { root } from '../build/read.ts';

const { components } = JSON.parse(readFileSync(join(root, 'docs/bilesen-matrisi.json'), 'utf8')) as { components: { name: string; layer: 'base' | 'composite' | 'product' }[] };
const order = ['part', 'base', 'composite', 'product'] as const;
const layerOf = new Map(components.map(({ name, layer }) => [name, order.indexOf(layer)]));

const sources = (folder: string): string[] =>
  readdirSync(folder, { recursive: true, encoding: 'utf8' })
    .map((file) => join(folder, file))
    .filter((file) => /\.tsx?$/.test(file) && !/\.test\.tsx?$/.test(file) && statSync(file).isFile());
const importsOf = (file: string): string[] => [...readFileSync(file, 'utf8').matchAll(/(?:from|import)\s*\(?\s*'([^']+)'/g)].map((match) => match[1]!);

/** Temel bileşenden üstünü kullanan parçalar: hepsini yalnızca o katmanın bileşenleri okur. */
const raisedParts: Record<string, (typeof order)[number]> = {
  /** Dar şeritte adı `Tooltip` söyler. */
  navigation: 'composite',
  /** Pasaportun kâğıdında damgalar durur. */
  passport: 'product',
  /** Kelimenin sesini `AudioButton` çalar. */
  'word-audio': 'product',
};

for (const library of ['react', 'react-native']) {
  const src = join(root, 'packages', library, 'src');
  const files = sources(src);
  const near = new Map(files.map((file) => [file, importsOf(file).filter((path) => path.startsWith('.')).map((path) => resolve(dirname(file), path))]));
  const componentOf = (file: string): string | undefined => {
    const [folder = ''] = relative(src, file).split('/');
    return layerOf.has(folder) ? folder : undefined;
  };
  /** Ortak parçanın katmanı, kullandığı en üst bileşeninkidir. */
  const rank = (file: string, seen = new Set<string>()): number => {
    const own = componentOf(file);
    if (own) return layerOf.get(own)!;
    if (seen.has(file)) return 0;
    seen.add(file);
    return Math.max(0, ...(near.get(file) ?? []).map((next) => rank(next, seen)));
  };

  test(`${library}: hiçbir bileşen kendinden üstteki katmanı içe aktarmaz`, () => {
    const wrong = files.flatMap((file) => {
      const own = componentOf(file);
      if (!own) return [];
      return (near.get(file) ?? []).filter((next) => rank(next) > layerOf.get(own)!).map((next) => `${relative(src, file)} (${order[layerOf.get(own)!]}) → ${relative(src, next)} (${order[rank(next)]})`);
    });
    deepEqual(wrong, []);
  });

  test(`${library}: ortak parça en çok temel bileşen kullanır, daha üstünü kullanan burada yazılıdır`, () => {
    const wrong = files.flatMap((file) => {
      const path = relative(src, file);
      if (!path.startsWith('internal/')) return [];
      const highest = order.indexOf(raisedParts[basename(file, extname(file))] ?? 'base');
      return (near.get(file) ?? []).filter((next) => (layerOf.get(componentOf(next) ?? '') ?? 0) > highest).map((next) => `${path} → ${relative(src, next)} (${order[layerOf.get(componentOf(next)!)!]})`);
    });
    deepEqual(wrong, []);
  });

  test(`${library}: her bileşen klasörünün matriste bir katmanı var`, () => {
    const folders = readdirSync(src, { withFileTypes: true }).filter((entry) => entry.isDirectory() && /^[A-Z]/.test(entry.name) && !['AppProvider', 'OverlayPreview'].includes(entry.name));
    deepEqual(folders.map(({ name }) => name).filter((name) => !layerOf.has(name)), []);
  });
}

/** Paketin kullanabildiği öbür paketler: en altta marka, en üstte iki kütüphane. Buradaki sıra mimarinin kendisidir. */
const below: Record<string, string[]> = {
  brand: [],
  tokens: [],
  icons: [],
  art: ['brand'],
  motion: ['brand'],
  core: ['brand', 'art', 'icons'],
  // Bileşenler oynatıcıyı tanımaz: anı isterler, oynatıcıyı uygulama verir.
  player: ['brand', 'core'],
  react: ['brand', 'tokens', 'icons', 'art', 'motion', 'core'],
  'react-native': ['brand', 'tokens', 'icons', 'art', 'motion', 'core'],
  lint: [],
  'mcp-server': ['icons', 'lint'],
};

for (const [name, allowed] of Object.entries(below))
  test(`${name}: yalnızca altındaki paketleri kullanır`, () => {
    // `tokens` paketinin kaynağı JSON'dur, kodu yalnızca üreticidir.
    const wrong = sources(join(root, 'packages', name, name === 'tokens' ? 'build' : 'src')).flatMap((file) =>
      importsOf(file).flatMap((path) => {
        const other = /^@ds\/([\w-]+)/.exec(path)?.[1];
        if (path.includes('/apps/') || path.includes('/brands/')) return [`${relative(root, file)} → ${path}`];
        return other && other !== name && !allowed.includes(other) ? [`${relative(root, file)} → ${path}`] : [];
      }),
    );
    deepEqual(wrong, []);
  });

test('bileşen token’ı kendinden üstteki bileşenin token’ını okumaz', () => {
  type Node = { [key: string]: Node | string };
  const folder = join(root, 'packages/tokens/tokens/component');
  const groups = new Map(readdirSync(folder).flatMap((file) => Object.entries(JSON.parse(readFileSync(join(folder, file), 'utf8')) as Node).filter(([key]) => !key.startsWith('$')) as [string, Node][]));
  const kebab = (name: string) => name.replace(/([a-z\d])([A-Z])/g, '$1-$2').toLowerCase();
  const layer = new Map([...layerOf].map(([name, at]) => [kebab(name), at]));
  /** Bileşeni olmayan grup (`overlay`, `choice`) ortak parçanındır, en alttadır. */
  const at = (group: string): number => layer.get(group) ?? 0;
  /** `surface.raised` anlamsaldır, `surface.padding.md` bileşenindir: adı değil, yazıldığı yer belirler. */
  const written = (path: string): boolean => path.split('.').reduce<Node | string | undefined>((node, key) => (typeof node === 'object' ? node[key] : undefined), Object.fromEntries(groups)) !== undefined;
  const links = [...groups].flatMap(([own, node]) => [...JSON.stringify(node).matchAll(/\{([\w.-]+)\}/g)].map((match) => match[1]!).filter(written).map((path) => path.split('.')[0]!).filter((target) => target !== own).map((target) => [own, target] as const));
  ok(links.length > 0);
  deepEqual(links.filter(([own, target]) => at(target) > at(own)).map((link) => link.join(' → ')), []);
});

test('taranan dosya var', () => ok(sources(join(root, 'packages/react/src')).length > 150));
