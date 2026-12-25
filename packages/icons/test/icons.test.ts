// Pakete giren her ikonun kuralları: ad, renk, sınır, boyut, marka çizimi, çocuk ekranı. Her markanın paketi ayrı denetlenir.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { gzipSync } from 'node:zlib';
import { transformSync } from 'esbuild';
import { hexOf, type Color } from '../../tokens/build/css.ts';
import { loadTokens } from '../../tokens/build/load.ts';
import { readSvg } from '../build/lib/base.ts';
import { buildAll, buildIcon, exportNameOf, iconKit, pascal, readManifest, root, type BuiltIcon } from '../build/lib/icons.ts';
import { boundsOf, flatten, parsePath } from '../build/lib/path.ts';
import { inspect } from '../build/lib/rules.ts';
import { packs } from './packs.ts';

const { icons: entries } = readManifest();
const gzip = (s: string) => gzipSync(s, { level: 9 }).length;
/** Markaya bakmayan ikon bütün paketlerde aynı nesnedir, denetleyiciden bir kez geçer. */
const inspected = new Set<BuiltIcon>();

for (const { name: pack, brand, dir, icons, meta: { iconCategories, iconMeta } } of packs) {
  const text = (path: string) => readFileSync(join(dir, path), 'utf8');

  test(`${pack}: dışa aktarılan ad, ikonun adı, dosyası ve meta kaydı birbirini tutar`, () => {
    const listed = entries.map(({ name }) => name).sort();
    assert.deepEqual(icons.map(([, i]) => i.name).sort(), listed, 'listedeki her adın bir çizimi olmalı');
    assert.deepEqual(iconMeta.map((m) => m.name).sort(), listed);
    assert.equal(new Set(listed).size, listed.length);
    const svg = new Set(readdirSync(join(dir, 'svg')));
    const categories = new Set(iconCategories.map((c) => c.id));
    for (const [exported, icon] of icons) {
      assert.equal(exported, exportNameOf(icon.name));
      const meta = iconMeta.find((m) => m.name === icon.name)!;
      assert.equal(meta.exportName, exported);
      assert.equal(meta.motion, icon.motion, icon.name);
      assert.ok(categories.has(meta.category), icon.name);
      assert.ok(meta.tags.tr.length && meta.tags.en.length, `${icon.name}: arama kelimesi yok`);
      assert.ok(svg.has(`${icon.name}.svg`), `${icon.name}: svg dosyası yok`);
    }
  });

  test(`${pack}: her ikon tek renktir; sabit renk yalnızca mürekkeptedir ve markanın ana rengidir`, async () => {
    const { byId } = await loadTokens({ brand: brand.id });
    const color = (id: string) => hexOf(byId.get(id)!.values['light|child'] as Color).toUpperCase();
    for (const [, icon] of icons) {
      const file = text(`svg/${icon.name}.svg`);
      const inked = icon.name === 'ink';
      assert.deepEqual(file.match(/<style>.*?<\/style>/g), [`<style>svg:root{color:${color('icon.default')}}</style>`], icon.name);
      const colors = [...file.matchAll(/\s(fill|stroke|style|class|opacity|filter|mask|clip-path)="([^"]*)"/g)];
      assert.deepEqual([...new Set(colors.map((c) => c[2]))], ['currentColor', ...(inked ? [color('ref.brand.500')] : [])], icon.name);
      assert.ok(colors.every((c) => c[1] === 'fill'), icon.name);
      assert.equal(icon.paths.some((p) => p.tone), inked, icon.name);
    }
  });

  test(`${pack}: hiçbir çizim ızgaranın dışına taşmaz`, () => {
    for (const [, icon] of icons) {
      const box = boundsOf(icon.paths.flatMap((p) => flatten(parsePath(p.d), 0.02)));
      const pad = Math.min(box.x0, box.y0, icon.grid - box.x1, icon.grid - box.y1) * (24 / icon.grid);
      assert.ok(pad >= 0.98, `${icon.name}: kenar payı ${pad.toFixed(2)}`);
    }
  });

  test(`${pack}: tek ikon sıkıştırılmış hâlde 1 KB altındadır: svg dosyası ve kodu`, () => {
    for (const [, icon] of icons) {
      assert.ok(gzip(text(`svg/${icon.name}.svg`)) < 1024, `${icon.name}: svg büyük`);
      const { code } = transformSync(text(`icons/${pascal(icon.name)}.js`), { minify: true });
      assert.ok(gzip(code) < 1024, `${icon.name}: kod büyük`);
    }
  });

  test(`${pack}: markanın çizimleri değişmeden pakettedir, çizmediği ikon ortak çizimdir`, () => {
    const { own } = iconKit(brand);
    const drawn = brand.has('icons') ? readdirSync(brand.path('icons')).flatMap((file) => /^(.+)\.svg$/.exec(file)?.[1] ?? []) : [];
    for (const [name, { sha256, parts, tags }] of Object.entries(own)) {
      if (sha256) assert.equal(createHash('sha256').update(readFileSync(brand.path('icons', `${name}.svg`))).digest('hex'), sha256, name);
      if (parts) assert.deepEqual(icons.find(([, i]) => i.name === name)![1].paths.map((p) => p.part), parts, name);
      if (tags) assert.deepEqual(iconMeta.find((m) => m.name === name)!.tags, tags, name);
    }
    for (const name of drawn) {
      const source = readSvg(readFileSync(brand.path('icons', `${name}.svg`), 'utf8'), name);
      const icon = icons.find(([, i]) => i.name === name)![1];
      assert.equal(icon.grid, source.size, name);
      assert.equal(icon.paths.map((p) => p.d).join(''), source.paths.map((p) => p.d).join(''), `${name}: yol verisi markanınkiyle aynı değil`);
    }
    // Aynı çizimi kullanan iki ad (`sameAs`) kaynağını da paylaşır.
    assert.deepEqual(
      iconMeta.filter((m) => m.source === 'brand').map((m) => m.name),
      entries.filter((e) => drawn.includes(e.sameAs ?? e.name)).map((e) => e.name),
    );
  });

  test(`${pack}: amblem ikonu markanın amblemini, ses kapalı ikonu markanın hoparlörünü taşır`, () => {
    const paths = (name: string) => icons.find(([, i]) => i.name === name)![1].paths;
    assert.deepEqual(
      paths('emblem').map((p) => p.part),
      ['segment-reading', 'segment-listening', 'segment-speaking', 'segment-writing', ...(brand.emblem?.base ? ['base'] : [])],
      brand.emblem ? 'amblemin her parçası bir yoldur' : 'amblemi olmayan markada dört parçalı ortak çizim gelir',
    );
    const speaker = (name: string) => {
      const { grid } = icons.find(([, i]) => i.name === name)![1];
      const { x0, y0, x1, y1 } = boundsOf(flatten(parsePath(paths(name).find((p) => p.part === 'body')!.d), 0.02));
      return [x0, y0, x1, y1].map((n) => (n * 24) / grid);
    };
    const [listen, off] = [speaker('listen'), speaker('sound-off')];
    assert.ok(listen.every((n, k) => Math.abs(n - off[k]!) < 0.05), `gövde yan yana durunca oynar: ${listen} ve ${off}`);
  });

  test(`${pack}: kilit ve anahtar yalnızca yetişkindedir; can, kupa ve kuyruklu alev yoktur`, () => {
    for (const m of iconMeta) {
      const names = [m.name, m.solarId ?? ''];
      if (names.some((n) => /^(lock|key)(-|$)/.test(n))) assert.equal(m.childAllowed, false, m.name);
      assert.ok(!names.some((n) => /^(heart|hearts|fire|flame|medal|cup-star|cup-first|ranking|crown|trophy|hourglass)(-|$)/.test(n)), m.name);
    }
  });

  test(`${pack}: denetleyicide hata yoktur`, async () => {
    const built = (await buildAll(readManifest(), iconKit(brand))).filter((icon) => !inspected.has(icon));
    const errors = built.flatMap((icon) => {
      inspected.add(icon);
      return inspect(icon)
        .findings.filter((f) => f.level === 'error')
        .map((f) => `${icon.entry.name}: ${f.message}`);
    });
    assert.deepEqual(errors, []);
  });

  test(`${pack}: Solar'dan uyarlanan her çizim lisans dosyasında kaynağıyla durur`, () => {
    const license = readFileSync(new URL('LICENSE-THIRD-PARTY.md', root), 'utf8');
    assert.match(license, /480 Design/);
    assert.match(license, /CC BY 4\.0/);
    for (const m of iconMeta) if (m.source === 'new' && m.solarId) assert.ok(license.includes(m.name), `${m.name} anılmamış`);
  });
}

test('markanın arama kelimesi ortak ikonda da geçer, öbür markalara bulaşmaz', async () => {
  const kit = iconKit();
  const entry = entries.find((e) => e.source === 'solar' && !kit.own[e.name])!;
  const plain = await buildIcon(entry, kit);
  const tags = { tr: ['deneme'], en: ['test'] };
  const own = await buildIcon(entry, { ...kit, own: { ...kit.own, [entry.name]: { tags } } });
  assert.deepEqual([own.tags, own.data], [tags, plain.data]);
  assert.deepEqual((await buildIcon(entry, kit)).tags, entry.tags);
});
