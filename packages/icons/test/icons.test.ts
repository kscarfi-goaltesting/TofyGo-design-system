// Pakete giren her ikonun kuralları: ad, renk, sınır, boyut, marka çizimi, çocuk ekranı.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { gzipSync } from 'node:zlib';
import { transformSync } from 'esbuild';
import { buildAll, exportNameOf, pascal, readManifest, root } from '../build/lib/icons.ts';
import { boundsOf, flatten, parsePath } from '../build/lib/path.ts';
import { inspect } from '../build/lib/rules.ts';
import * as pack from '../src/index.ts';
import { iconCategories, iconMeta } from '../src/meta.ts';
import type { IconData } from '../src/types.ts';

const icons = Object.entries(pack).filter((e): e is [string, IconData] => e[0].endsWith('Icon'));
const text = (path: string) => readFileSync(new URL(path, root), 'utf8');
const gzip = (s: string) => gzipSync(s, { level: 9 }).length;

test('dışa aktarılan ad, ikonun adı, dosyası ve meta kaydı birbirini tutar', () => {
  assert.deepEqual(icons.map(([, i]) => i.name).sort(), iconMeta.map((m) => m.name).sort());
  assert.equal(new Set(iconMeta.map((m) => m.name)).size, iconMeta.length);
  const svg = new Set(readdirSync(new URL('svg/', root)));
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

test('her ikon tek renktir; sabit renk yalnızca mürekkeptedir', () => {
  for (const [, icon] of icons) {
    const file = text(`svg/${icon.name}.svg`);
    assert.deepEqual(file.match(/<style>.*?<\/style>/g), ['<style>svg:root{color:#3A2462}</style>'], icon.name);
    const colors = [...file.matchAll(/\s(fill|stroke|style|class|opacity|filter|mask|clip-path)="([^"]*)"/g)];
    const expected = icon.name === 'ink' ? ['currentColor', '#8350DA'] : ['currentColor'];
    assert.deepEqual([...new Set(colors.map((c) => c[2]))], expected, icon.name);
    assert.ok(colors.every((c) => c[1] === 'fill'), icon.name);
    assert.equal(icon.paths.some((p) => p.tone), icon.name === 'ink', icon.name);
  }
});

test('hiçbir çizim ızgaranın dışına taşmaz', () => {
  for (const [, icon] of icons) {
    const box = boundsOf(icon.paths.flatMap((p) => flatten(parsePath(p.d), 0.02)));
    const pad = Math.min(box.x0, box.y0, icon.grid - box.x1, icon.grid - box.y1) * (24 / icon.grid);
    assert.ok(pad >= 0.98, `${icon.name}: kenar payı ${pad.toFixed(2)}`);
  }
});

test('tek ikon sıkıştırılmış hâlde 1 KB altındadır: svg dosyası ve kodu', () => {
  for (const [, icon] of icons) {
    assert.ok(gzip(text(`svg/${icon.name}.svg`)) < 1024, `${icon.name}: svg büyük`);
    const code = transformSync(text(`src/icons/${pascal(icon.name)}.ts`), { loader: 'ts', minify: true }).code;
    assert.ok(gzip(code) < 1024, `${icon.name}: kod büyük`);
  }
});

test('markanın 19 çizimi değişmemiştir', () => {
  const brand = readManifest().icons.filter((i) => i.source === 'tofygo' && !i.sameAs);
  assert.equal(brand.length, 19);
  for (const entry of brand) {
    const source = text(`source/tofygo/${entry.name}.svg`);
    assert.equal(createHash('sha256').update(source).digest('hex'), entry.sha256, entry.name);
    const drawn = [...source.matchAll(/\sd="([^"]+)"/g)].map((m) => m[1]).join('');
    const icon = icons.find(([, i]) => i.name === entry.name)![1];
    assert.equal(icon.grid, 96);
    assert.equal(icon.paths.map((p) => p.d).join(''), drawn, `${entry.name}: yol verisi markanınkiyle aynı değil`);
  }
});

test('kilit ve anahtar yalnızca yetişkindedir; can, kupa ve kuyruklu alev yoktur', () => {
  for (const m of iconMeta) {
    const names = [m.name, m.solarId ?? ''];
    if (names.some((n) => /^(lock|key)(-|$)/.test(n))) assert.equal(m.childAllowed, false, m.name);
    assert.ok(!names.some((n) => /^(heart|hearts|fire|flame|medal|cup-star|cup-first|ranking|crown|trophy|hourglass)(-|$)/.test(n)), m.name);
  }
});

test('denetleyicide hata yoktur', async () => {
  const errors = (await buildAll()).flatMap((i) =>
    inspect(i)
      .findings.filter((f) => f.level === 'error')
      .map((f) => `${i.entry.name}: ${f.message}`),
  );
  assert.deepEqual(errors, []);
});

test('Solar ve markadan uyarlanan her çizim lisans dosyasında kaynağıyla durur', () => {
  const license = text('LICENSE-THIRD-PARTY.md');
  assert.match(license, /480 Design/);
  assert.match(license, /CC BY 4\.0/);
  for (const m of iconMeta) if (m.source === 'new' && m.solarId) assert.ok(license.includes(m.name), `${m.name} anılmamış`);
});
