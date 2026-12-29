// Ses sayfasındaki dalgalar: dosya sesleriyle aynıdır, ses değişince eskidiği anlaşılır, vuruşlar dalganın yükseldiği yere düşer.
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, describe, test } from 'node:test';
import { cutOf, freshPeaks, markOf, packPeaks, peakFile, peaksText, readPeaks, stalePeaks, wavesOf, waveSpan, waveSteps, waveTop, type Peaks } from '../build/peaks.ts';
import { brandIds, readBrand, type Brand, type SoundEntry } from '../build/read.ts';

const brands = brandIds().map((id) => readBrand(id));
const voiced = brands.filter(({ sounds }) => sounds);
const levelsOf = (peaks: string) => [...peaks].map((letter) => Number.parseInt(letter, 36));

describe('depodaki markalar', () => {
  test('dalga dosyası sesleriyle aynıdır, sesi olmayan markada durmaz', () => {
    for (const brand of brands) {
      assert.ok(freshPeaks(brand), `${brand.id}: pnpm marka ${brand.id}`);
      assert.equal(brand.has(peakFile), Boolean(brand.sounds), brand.id);
    }
  });
  test('her tepe bir harftir, sayısı sesin süresi kadardır', () => {
    for (const brand of voiced)
      for (const [name, { peaks }] of Object.entries(readPeaks(brand))) {
        assert.match(peaks, /^[0-9a-z]+$/, `${brand.id}, ${name}`);
        assert.equal(peaks.length, cutOf(brand.sounds![name]!).count, `${brand.id}, ${name}`);
      }
  });
  // Dalga ile vuruş ayrı eksende dursaydı yükselişler tutmazdı. Daha yüksek bir sesin altında kalan vuruşta dalga yükselmez.
  test('vuruşların en az onda dokuzunda dalga yükselir', () => {
    for (const brand of voiced) {
      const rises = Object.entries(readPeaks(brand)).flatMap(([name, { peaks }]) => {
        const { beats = [], from = 0 } = brand.sounds![name]!;
        const levels = levelsOf(peaks);
        return beats.flatMap((beat) => {
          const at = Math.round(((beat - from) / waveSpan) * waveSteps);
          return at < 1 || at >= levels.length ? [] : [Math.max(...levels.slice(at, at + 5)) > Math.max(...levels.slice(Math.max(0, at - 4), Math.max(1, at - 1)))];
        });
      });
      assert.ok(rises.length > 0 && rises.filter(Boolean).length / rises.length >= 0.9, `${brand.id}: ${rises.filter(Boolean).length}/${rises.length}`);
    }
  });
});

describe('dosyanın tazeliği', () => {
  const folder = mkdtempSync(join(tmpdir(), 'dalga-'));
  after(() => rmSync(folder, { recursive: true, force: true }));
  mkdirSync(join(folder, 'sounds'));
  for (const name of ['kapi', 'zil']) writeFileSync(join(folder, `sounds/${name}.m4a`), name);

  const sound = (file: string, change: Partial<SoundEntry> = {}): SoundEntry => ({ files: [file], kind: 'wood', level: -20, gain: 1, duration: 500, audible: 400, when: 'Deneme', ...change });
  const brandOf = (sounds?: Record<string, SoundEntry>) => ({ sounds, path: (...parts: string[]) => join(folder, ...parts), has: (file: string) => existsSync(join(folder, file)) }) as unknown as Brand;
  const whole = { back: sound('kapi'), hint: sound('zil') };
  const known = (brand: Brand): Peaks => Object.fromEntries(Object.entries(brand.sounds!).map(([name, own]) => [name, { of: markOf(brand, own), peaks: 'z' }]));
  const stale = (sounds: Record<string, SoundEntry>) => stalePeaks(brandOf(sounds), known(brandOf(whole))).map(([name]) => name);

  test('değişmeyen ses yeniden okunmaz', () => assert.deepEqual(stale(whole), []));
  test('kazancı ya da kesildiği yer değişen ses eskir, yanındaki eskimez', () => {
    for (const change of [{ gain: 0.5 }, { from: 40 }, { audible: 300 }]) assert.deepEqual(stale({ ...whole, hint: sound('zil', change) }), ['hint'], JSON.stringify(change));
  });
  test('yalnızca sözü değişen ses eskimez', () => assert.deepEqual(stale({ ...whole, hint: sound('zil', { when: 'Başka', level: -30 }) }), []));
  test('dosyanın içi değişince eskir', () => {
    const before = known(brandOf(whole));
    writeFileSync(join(folder, 'sounds/zil.m4a'), 'yeni zil');
    assert.deepEqual(stalePeaks(brandOf(whole), before).map(([name]) => name), ['hint']);
  });
  test('sesi kalkan dalga dosyadan da kalkar', () => {
    const { back } = whole;
    const text = peaksText(brandOf({ back }), known(brandOf(whole)))!;
    assert.deepEqual(Object.keys(JSON.parse(text) as Peaks), ['back']);
    writeFileSync(join(folder, peakFile), peaksText(brandOf(whole), known(brandOf(whole)))!);
    assert.ok(freshPeaks(brandOf(whole)));
    assert.ok(!freshPeaks(brandOf({ back })), 'kalkan sesin satırı fark edilmedi');
  });
  test('sesi olmayan markada dosya yazılmaz, duranı eski sayılır', () => {
    assert.equal(peaksText(brandOf(), {}), undefined);
    assert.ok(!freshPeaks(brandOf()));
    rmSync(join(folder, peakFile));
    assert.ok(freshPeaks(brandOf()));
  });
});

test('kısık ses de okunur: tepe sesle birlikte yükselir, en yüksek ses satırı doldurur', () => {
  const levels = levelsOf(packPeaks([0, 0.001, 0.01, 0.1, 0.5, 1, 1.4]));
  assert.deepEqual(levels, [...levels].sort((a, b) => a - b));
  assert.equal(levels[0], 0);
  assert.ok(levels[2]! >= 2, 'yüzde birlik ses görünmüyor');
  assert.deepEqual(levels.slice(-2), [waveTop, waveTop]);
});

test('uzun sesin yalnızca çizgiye sığan yeri okunur', () => {
  assert.equal(cutOf({ audible: waveSpan * 2 }).count, waveSteps);
  assert.deepEqual(cutOf({ audible: waveSpan / 2, from: 80 }), { from: 80, count: waveSteps / 2 });
});

test('sayfaya yalnızca çizimin istediği iner', () => {
  for (const brand of brands) {
    const { peaks, ...line } = wavesOf(brand);
    assert.deepEqual(line, { span: waveSpan, steps: waveSteps, top: waveTop });
    assert.deepEqual(Object.keys(peaks), Object.keys(brand.sounds ?? {}).filter((name) => brand.sounds![name]!.files.length), brand.id);
    assert.ok(!JSON.stringify(peaks).includes('"of"'));
  }
});
