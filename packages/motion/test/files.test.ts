/** Liste, dosyalar, kod modülleri ve native girişler birbirini tutuyor mu? Tarayıcı açmaz. */
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import type { SoundName, TofyMotion } from '@tofygo/core';
import { strFromU8, unzipSync } from 'fflate';
import { enMessages } from '../../core/src/messages/en.ts';
import { trMessages } from '../../core/src/messages/tr.ts';
import { soundNames } from '../../core/src/names/sounds.ts';
import { tofyMotionFiles } from '../../core/src/names/tofy.ts';
import { loadPawMotion, loadSound, loadTofyMotion, loadTofyStill, pawMotions, sounds, tofyMotions } from '../src/index.ts';
import type { MotionManifest, PawMotion } from '../src/types.ts';
import { LIFT, LIFTED, PRESS, PRESSED, SETTLE } from '../build/paw.ts';
import { getTokens } from '../../tokens/dist/native.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const bytes = (path: string): Buffer => readFileSync(join(root, path));
const text = (path: string): string => readFileSync(join(root, path), 'utf8');
const gzip = (content: Buffer | string): number => gzipSync(content, { level: 9 }).length;
const manifest = JSON.parse(text('manifest.json')) as MotionManifest;
const tofyNames = Object.keys(tofyMotions) as TofyMotion[];
const pawNames = Object.keys(pawMotions) as PawMotion[];

/** Görev sınırı 100 KB. En büyük dosya bugün 53 KB; sınır burada dar tutulur ki büyüme görülsün. */
const MOTION_LIMIT = 60 * 1024;
const TOFY_TOTAL_LIMIT = 420 * 1024;
/** Tarayıcının indirdiği canlı SVG. */
const SVG_LIMIT = 110 * 1024;
const STILL_LIMIT = 6 * 1024;

const TOFY_BROWN = '#CF8B5C';
const brandColors = [TOFY_BROWN, '#8350DA', '#7345C4', '#3A2462', '#FFD966', '#FFF4E0', '#F7F5FF', '#B596E9', '#57B269', '#F2695A', '#D7CBF7', '#FFFFFF'];
const hexOf = (rgb: number[]): string =>
  `#${rgb
    .slice(0, 3)
    .map((v) => Math.round(v * 255).toString(16).padStart(2, '0'))
    .join('')}`.toUpperCase();

interface Node {
  [key: string]: unknown;
}
const walk = function* (value: unknown): Generator<Node> {
  if (Array.isArray(value)) for (const item of value) yield* walk(item);
  else if (value !== null && typeof value === 'object') {
    yield value as Node;
    for (const item of Object.values(value)) yield* walk(item);
  }
};

test('liste, kod ve ortak çekirdek aynı adları taşır', () => {
  assert.deepEqual(manifest.motions.map((m) => m.name), [...tofyNames, ...pawNames]);
  assert.deepEqual(Object.fromEntries(tofyNames.map((n) => [n, tofyMotions[n].file])), tofyMotionFiles);
  assert.deepEqual(manifest.sounds.map((s) => s.name), [...soundNames]);
  assert.deepEqual(Object.keys(sounds), [...soundNames]);
});

test('native girişi hiçbir hareket ya da ses verisine bağlı değil', () => {
  // Metro parça ayırmaz: buradan ulaşılan her dosya uygulamanın içine girer.
  const reached = new Set<string>();
  const follow = (path: string): void => {
    if (reached.has(path)) return;
    reached.add(path);
    for (const [, next] of text(path).matchAll(/(?:from|import\()\s*'\.\/([^']+)'/g)) follow(join(dirname(path), next as string));
  };
  follow('src/index.native.ts');
  assert.deepEqual([...reached].sort(), ['src/index.native.ts', 'src/motions.ts', 'src/shared.ts', 'src/sounds.ts', 'src/types.ts']);
});

test('klasörlerde eksik ya da fazla dosya yok', () => {
  const names = manifest.motions.map((m) => m.name);
  const listing = (folder: string): string[] => readdirSync(join(root, 'assets', folder)).sort();
  const expected = (...ends: string[]): string[] => names.flatMap((n) => ends.map((end) => n + end)).sort();
  assert.deepEqual(listing('lottie'), expected('.json'));
  assert.deepEqual(listing('dotlottie'), expected('.lottie'));
  assert.deepEqual(listing('svg'), expected('.svg'));
  assert.deepEqual(listing('still'), expected('.svg', '.png'));
  assert.deepEqual(listing('sound').map((f) => `sound/${f}`), manifest.sounds.flatMap((s) => [...s.files]).sort());
});

for (const entry of manifest.motions) {
  test(`${entry.name}: süre, boyut ve dosyalar listeyle aynı`, () => {
    const info = entry.name in tofyMotions ? tofyMotions[entry.name as TofyMotion] : pawMotions[entry.name as PawMotion];
    for (const field of ['duration', 'loop', 'fps', 'frames', 'stillFrame', 'cues'] as const) assert.deepEqual(entry[field], info[field], field);

    const json = text(`assets/${entry.files.lottie}`);
    const data = JSON.parse(json) as { fr: number; ip: number; op: number; layers: Node[] };
    assert.deepEqual([data.ip, data.fr, data.op], [0, entry.fps, entry.frames]);
    assert.ok(Math.abs((data.op * 1000) / data.fr - entry.duration) < 1, 'kare sayısı süreyi vermiyor');
    assert.ok(Number.isInteger(entry.stillFrame) && entry.stillFrame >= 0 && entry.stillFrame <= entry.frames, 'en anlamlı kare aralık dışında');
    assert.ok(entry.cues.every((ms, i) => ms >= (entry.cues[i - 1] ?? 0) && ms < entry.duration), 'vuruş anı hareketin dışında');

    const live = text(`assets/${entry.files.svg}`);
    const still = text(`assets/${entry.files.still}`);
    assert.deepEqual(entry.size, {
      lottie: { raw: Buffer.byteLength(json), gzip: gzip(json) },
      dotLottie: bytes(`assets/${entry.files.dotLottie}`).length,
      svg: { raw: Buffer.byteLength(live), gzip: gzip(live) },
      still: { raw: Buffer.byteLength(still), gzip: gzip(still) },
      png: bytes(`assets/${entry.files.png}`).length,
    });
    assert.ok(entry.size.lottie.gzip <= MOTION_LIMIT, `Lottie ${entry.size.lottie.gzip} bayt`);
    assert.ok(entry.size.svg.gzip <= SVG_LIMIT, `canlı SVG ${entry.size.svg.gzip} bayt`);
    assert.ok(entry.size.still.gzip <= STILL_LIMIT, `duran SVG ${entry.size.still.gzip} bayt`);
    // Saydam 512 px PNG: genişlik, yükseklik, 8 bit, RGBA.
    const png = bytes(`assets/${entry.files.png}`);
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20), png[24], png[25]], [512, 512, 8, 6]);
  });

  test(`${entry.name}: .lottie açılıyor, içindeki JSON aynı`, () => {
    const files = unzipSync(bytes(`assets/${entry.files.dotLottie}`));
    assert.deepEqual(Object.keys(files), ['manifest.json', `animations/${entry.name}.json`]);
    assert.equal(strFromU8(files[`animations/${entry.name}.json`]!), text(`assets/${entry.files.lottie}`));
    const inner = JSON.parse(strFromU8(files['manifest.json']!)) as { version: string; animations: Node[] };
    assert.equal(inner.version, '1.0');
    assert.deepEqual(inner.animations, [{ id: entry.name, loop: entry.loop, autoplay: true, speed: 1, direction: 1 }]);
  });

  test(`${entry.name}: yalnızca marka rengi; gradyan, efekt, görsel ve kod yok`, () => {
    const data = JSON.parse(text(`assets/${entry.files.lottie}`)) as { ddd: number; assets?: unknown[]; layers: Node[] };
    assert.ok(!data.ddd && !data.assets?.length);
    const colors = new Set<string>();
    for (const layer of data.layers) assert.ok(layer['ty'] === 3 || layer['ty'] === 4, `katman türü ${String(layer['ty'])}`);
    for (const node of walk(data)) {
      assert.ok(!('ef' in node), 'efekt var');
      assert.ok(typeof node['x'] !== 'string', 'ifade (kod) var');
      assert.ok(node['ty'] !== 'gf' && node['ty'] !== 'gs', 'gradyan var');
      if (node['ty'] === 'fl' || node['ty'] === 'st') {
        const color = node['c'] as { a: number; k: number[] };
        assert.equal(color.a, 0, 'renk canlanıyor');
        colors.add(hexOf(color.k));
      }
    }
    for (const path of [entry.files.svg, entry.files.still]) {
      const svg = text(`assets/${path}`);
      assert.doesNotMatch(svg, /<(script|image|filter|linearGradient|radialGradient|foreignObject|use)\b|\son\w+=|https?:\/\/(?!www\.w3\.org\/2000\/svg)/);
      for (const [color] of svg.matchAll(/#[0-9A-Fa-f]{6}\b/g)) colors.add(color.toUpperCase());
      assert.match(svg, new RegExp(`role="img"><title>${entry.alt.en}</title>`));
    }
    assert.deepEqual([...colors].filter((c) => !brandColors.includes(c)), []);
    assert.equal(colors.has(TOFY_BROWN), entry.name in tofyMotions, 'Tofy kahvesi yalnızca Tofy dosyasında olur');
  });

  test(`${entry.name}: canlı SVG azaltılmış harekette duran kareyi taşır`, () => {
    const live = text(`assets/${entry.files.svg}`);
    assert.match(live, /@media\(prefers-reduced-motion:reduce\)\{\.tg-[a-z-]+-live\{display:none\}\.tg-[a-z-]+-still\{display:inline\}\}/);
    const drawing = text(`assets/${entry.files.still}`).replace(/^.*?<\/title>/, '').replace(/<\/svg>$/, '');
    assert.ok(drawing.length > 100 && live.includes(drawing), 'duran kare canlı dosyanın içinde değil');
  });
}

test('pati dosyaları bileşenlerle aynı hızda ve aynı boyda basar', () => {
  const { motion, scale } = getTokens();
  assert.deepEqual([LIFT, PRESS, SETTLE], [motion.pawLift.duration, motion.pawPress.duration, motion.pawSettle.duration]);
  assert.deepEqual([LIFTED, PRESSED], [scale.lifted * 100, scale.pressed * 100].map(Math.round));
});

test('Tofy hareketlerinin toplamı sınırın altında', () => {
  const total = manifest.motions.filter((m) => m.name in tofyMotions).reduce((sum, m) => sum + m.size.lottie.gzip, 0);
  assert.ok(total <= TOFY_TOTAL_LIMIT, `${total} bayt`);
});

test('alt metinler bileşenlerin sözlüğüyle aynı', () => {
  for (const name of tofyNames) assert.deepEqual(tofyMotions[name].alt, { en: enMessages.TofyStage[name], tr: trMessages.TofyStage[name] }, name);
});

test('çocuğa söylenen cümle kısa, belge cümlesi 22 kelimeyi geçmiyor', () => {
  const words = (s: string): number => s.trim().split(/\s+/).length;
  for (const { name, alt, use, avoid } of manifest.motions) {
    assert.ok(words(alt.en) <= 8 && words(alt.tr) <= 8, `${name}: alt metin uzun`);
    for (const sentence of `${use} ${avoid}`.split(/(?<=[.!?])\s+/)) assert.ok(words(sentence) <= 22, `${name}: ${sentence}`);
  }
});

test('modüller dosyalarla aynı veriyi verir', async () => {
  for (const name of tofyNames) {
    assert.deepEqual(await loadTofyMotion(name), JSON.parse(text(`assets/lottie/${name}.json`)), name);
    const still = await loadTofyStill(name);
    assert.equal(still, text(`assets/still/${name}.svg`).replace(/ role="img"><title>.*?<\/title>/, '>'), name);
  }
  for (const name of pawNames) assert.deepEqual(await loadPawMotion(name), JSON.parse(text(`assets/lottie/${name}.json`)), name);
});

test('sesler: her çeşit sırayla gelir, veri dosyayla aynı', async () => {
  for (const name of Object.keys(sounds) as SoundName[]) {
    const { files } = sounds[name];
    for (const file of [...files, files[0]!]) {
      const url = await loadSound(name);
      const content = bytes(`assets/sound/${file}.m4a`);
      assert.equal(url, `data:audio/mp4;base64,${content.toString('base64')}`, `${name} → ${file}`);
      assert.equal(content.toString('latin1', 4, 8), 'ftyp', file);
    }
  }
});

test('giriş dosyası hiçbir hareketi ve sesi baştan yüklemez', () => {
  for (const file of ['index', 'loaders', 'motions', 'sounds', 'types']) assert.doesNotMatch(text(`src/${file}.ts`), /from\s+['"][^'"]*data\//, file);
});

test('native ve web girişleri: her ad var, her yol duruyor', async () => {
  const lists: Record<string, Record<string, readonly string[]>> = {
    motions: { tofyMotionSources: tofyNames, pawMotionSources: pawNames },
    stills: { tofyStillSources: tofyNames },
    sounds: { soundSources: soundNames },
  };
  for (const [file, exported] of Object.entries(lists)) {
    const native = text(`native/${file}.js`);
    const web = (await import(join(root, `native/${file}.web.js`))) as Record<string, Record<string, { uri: string } | { uri: string }[]>>;
    for (const [list, names] of Object.entries(exported)) {
      const body = native.slice(native.indexOf(`export const ${list} = {`)).split('\n};')[0]!;
      assert.deepEqual([...body.matchAll(/get '?([a-z-]+)'?\(\)/g)].map((m) => m[1]), [...names], `${file}.js ${list}`);
      assert.deepEqual(Object.keys(web[list]!), [...names], `${file}.web.js ${list}`);
      for (const name of names) for (const { uri } of [web[list]![name]!].flat()) assert.ok(existsSync(fileURLToPath(uri)), uri);
    }
    const required = [...native.matchAll(/require\('([^']+)'\)/g)].map((m) => m[1]!);
    assert.ok(required.length > 0);
    for (const path of required) assert.ok(existsSync(join(root, 'native', path)), path);
  }
});
