/** Liste, dosyalar, kod ve native girişler birbirini tutuyor mu? Her markanın paketi ayrı denenir. Tarayıcı açmaz. */
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { crc32, gzipSync, inflateRawSync } from 'node:zlib';
import type { Brand } from '../../brand/build/read.ts';
import { outputOf } from '../../brand/build/write.ts';
import { characterMotionNames, soundNames, type CharacterMotion, type SoundName } from '../../brand/src/names.ts';
import type { EmblemMotion } from '../src/types.ts';
import { packs } from './packs.ts';

/** Gzip ile. Görev sınırı 100 KB'tır; burada dar tutulur ki büyüme görülsün. */
const MOTION_LIMIT = 60 * 1024;
const CHARACTER_TOTAL_LIMIT = 420 * 1024;
/** Tarayıcının indirdiği canlı SVG. */
const SVG_LIMIT = 110 * 1024;
const STILL_LIMIT = 6 * 1024;

const size = (content: string) => ({ raw: Buffer.byteLength(content), gzip: gzipSync(content, { level: 9 }).length });

interface Node {
  [key: string]: unknown;
}
interface Lottie extends Node {
  fr: number;
  ip: number;
  op: number;
  w: number;
  h: number;
  layers: Node[];
}
const walk = function* (value: unknown): Generator<Node> {
  if (Array.isArray(value)) for (const item of value) yield* walk(item);
  else if (value !== null && typeof value === 'object') {
    yield value as Node;
    for (const item of Object.values(value)) yield* walk(item);
  }
};

const hexOf = (rgb: number[]): string => `#${rgb.slice(0, 3).map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('')}`;

/** Markanın ham renkleri: adı ve hex değeri. */
function rawColors(brand: Brand): [name: string, hex: string][] {
  const found: [string, string][] = [];
  const visit = (node: object, path: string): void => {
    for (const [key, child] of Object.entries(node) as [string, { hex?: string }][])
      if (key === '$value') found.push([path, (child.hex ?? '').toLowerCase()]);
      else if (typeof child === 'object') visit(child, `${path}.${key}`);
  };
  const { ref } = JSON.parse(readFileSync(brand.path('tokens/color.json'), 'utf8')) as { ref: object };
  visit(ref, 'ref');
  return found;
}

/** Zip'in içindekiler, listesindeki sırayla: ad → metin. İki başlığı ya da sağlaması tutmayan dosya hata verir. */
function unzip(zip: Buffer): Map<string, string> {
  const files = new Map<string, string>();
  const end = zip.lastIndexOf('PK\x05\x06', undefined, 'latin1');
  let at = zip.readUInt32LE(end + 16);
  for (let left = zip.readUInt16LE(end + 10); left > 0; left--) {
    const [method, sum, length, name, extra, comment] = [zip.readUInt16LE(at + 10), zip.readUInt32LE(at + 16), zip.readUInt32LE(at + 20), zip.readUInt16LE(at + 28), zip.readUInt16LE(at + 30), zip.readUInt16LE(at + 32)];
    const path = zip.toString('utf8', at + 46, at + 46 + name);
    const local = zip.readUInt32LE(at + 42);
    assert.deepEqual([zip.toString('latin1', at, at + 4), zip.toString('latin1', local, local + 4)], ['PK\x01\x02', 'PK\x03\x04'], path);
    assert.deepEqual(zip.subarray(local + 4, local + 28), zip.subarray(at + 6, at + 30), `${path}: iki başlık farklı`);
    const start = local + 30 + name + zip.readUInt16LE(local + 28);
    const data = zip.subarray(start, start + length);
    const content = method === 8 ? inflateRawSync(data) : data;
    assert.equal(crc32(content), sum, `${path}: sağlama tutmuyor`);
    files.set(path, content.toString());
    at += 46 + name + extra + comment;
  }
  return files;
}

/** Boyun bir adımı: kaç ms sürer, süre yuvarlamayla kaç ms kaymış olabilir, yüzde kaç boyda biter. */
interface Step {
  ms: number;
  slack: number;
  to: number;
}
/** Boyu canlanan her parçanın adımları, sırayla. */
function steps(lottie: Lottie): Step[][] {
  const found: Step[][] = [];
  for (const node of walk(lottie)) {
    const scale = ((node['ty'] === 'tr' ? node : node['ks']) as { s?: { a: number; k: { t: number; s?: number[] }[] } } | undefined)?.s;
    if (!scale?.a) continue;
    found.push(
      scale.k.slice(1).map(({ t, s }, i) => {
        const from = scale.k[i]!.t;
        // İki ucu da tam karede duran adım yuvarlanmış olabilir: her uç yarım kare kayar. Kesirli kare sürenin kendisidir.
        return { ms: ((t - from) * 1000) / lottie.fr, slack: Number.isInteger(from) && Number.isInteger(t) ? 1000 / lottie.fr : 0.1, to: s?.[0] ?? NaN };
      }),
    );
  }
  return found;
}

const everyEmblemName = new Set(packs.flatMap(({ brand }) => Object.keys(brand.emblem?.motions ?? {}) as EmblemMotion[]));

for (const { name: pack, brand, dir, manifest, motion, read, said } of packs) {
  const bytes = (path: string): Buffer => readFileSync(join(dir, path));
  const text = (path: string): string => bytes(path).toString();
  const lottieOf = (name: string): Lottie => JSON.parse(text(`assets/lottie/${clipOf((characterNames as string[]).includes(name) ? 'character' : 'emblem', name)}.json`)) as Lottie;
  // Karakteri, amblemi ya da sesi olmayan markada bu listeler boştur; aşağıda paketteki karşılıklarının da boş olduğu denetlenir.
  const characterNames: CharacterMotion[] = brand.character ? [...characterMotionNames] : [];
  const emblemNames = Object.keys(brand.emblem?.motions ?? {}) as EmblemMotion[];
  const recordingsOf = (name: SoundName): string[] => brand.sounds?.[name]?.files ?? [];
  /** Adın markanın klasöründeki klibi: kendi dosyası yoksa `file` ile gösterilen. Birkaç ad aynı klibi paylaşabilir. */
  const clipOf = (folder: 'character' | 'emblem', name: string): string => {
    const { file } = brand[folder]!.motions![name]!;
    return !file || brand.has(folder, 'lottie', `${name}.json`) ? name : file;
  };

  test(`${pack}: liste, kod ve ortak çekirdek aynı adları taşır`, () => {
    assert.deepEqual(manifest.motions.map((m) => m.name), [...characterNames, ...emblemNames]);
    assert.deepEqual(Object.keys(motion.characterMotions), characterNames);
    assert.deepEqual(Object.keys(motion.emblemMotions), emblemNames);
    assert.deepEqual(manifest.sounds.map((s) => s.name), [...soundNames]);
    assert.deepEqual(Object.keys(motion.sounds), [...soundNames]);
    for (const { name, sound } of manifest.motions) assert.ok(sound === undefined || (soundNames as readonly string[]).includes(sound), `${name}: "${sound}" diye bir ses adı yok`);
  });

  test(`${pack}: native girişi hiçbir hareket ya da ses verisine bağlı değil`, () => {
    // Metro parça ayırmaz: buradan ulaşılan her dosya uygulamanın içine girer.
    assert.deepEqual(read.native, ['generated/index.js', 'src/index.native.ts', 'src/shared.ts']);
    for (const path of read.native) assert.doesNotMatch(readFileSync(join(import.meta.dirname, '..', path), 'utf8'), /\bimport\(|\brequire\(/, path);
  });

  test(`${pack}: giriş dosyası hiçbir hareketi ve sesi baştan yüklemez`, () => {
    assert.deepEqual(read.web, ['generated/files.js', 'generated/index.js', 'src/index.ts', 'src/shared.ts']);
  });

  test(`${pack}: klasörlerde eksik ya da fazla dosya yok`, () => {
    const listing = (folder: string): string[] => (existsSync(join(dir, folder)) ? readdirSync(join(dir, folder)).sort() : []);
    const expected = (names: readonly string[], ...ends: string[]): string[] => names.flatMap((name) => ends.map((end) => name + end)).sort();
    // Birkaç adın paylaştığı klip pakete bir kez girer.
    const characterClips = [...new Set(characterNames.map((name) => clipOf('character', name)))];
    const clips = [...characterClips, ...new Set(emblemNames.map((name) => clipOf('emblem', name)))];
    const recordings = [...new Set(soundNames.flatMap(recordingsOf))];
    assert.deepEqual(listing('assets/lottie'), expected(clips, '.json'));
    assert.deepEqual(listing('assets/dotlottie'), expected(clips, '.lottie'));
    assert.deepEqual(listing('assets/svg'), expected(clips, '.svg'));
    assert.deepEqual(listing('assets/still'), expected(clips, '.svg', '.png'));
    assert.deepEqual(listing('assets/sound'), expected(recordings, '.m4a'));
    assert.deepEqual(listing('data/lottie'), expected(clips, '.js'));
    assert.deepEqual(listing('data/still'), expected(characterClips, '.js'));
    assert.deepEqual(listing('data/sound'), expected(recordings, '.js'));
  });

  for (const { name, files, size: listed, ...entry } of manifest.motions) {
    const isCharacter = (characterNames as string[]).includes(name);
    const folder = isCharacter ? 'character' : 'emblem';

    test(`${pack}, ${name}: süre, boyut ve dosyalar listeyle aynı`, () => {
      const { file, use, avoid, ...info } = brand[folder]!.motions![name]!;
      assert.deepEqual(entry, { ...info, use, avoid, ...(file && { brandFile: file }) });
      assert.deepEqual((isCharacter ? motion.characterMotions : motion.emblemMotions)[name as never], { ...info, file: file ?? name });
      const clip = clipOf(folder, name);
      assert.deepEqual(files, { lottie: `lottie/${clip}.json`, dotLottie: `dotlottie/${clip}.lottie`, svg: `svg/${clip}.svg`, still: `still/${clip}.svg`, png: `still/${clip}.png` });
      for (const [path, source] of [[files.lottie, `lottie/${clip}.json`], [files.svg, `svg/${clip}.svg`], [files.still, `still/${clip}.svg`], [files.png, `still/${clip}.png`]] as const)
        assert.ok(bytes(`assets/${path}`).equals(readFileSync(brand.path(folder, source))), `${path} markanın dosyası değil`);

      const lottie = lottieOf(name);
      assert.deepEqual([lottie.ip, lottie.fr, lottie.op], [0, info.fps, info.frames]);
      assert.ok(Math.abs((lottie.op * 1000) / lottie.fr - info.duration) < 1, 'kare sayısı süreyi vermiyor');
      assert.ok(Number.isInteger(info.stillFrame) && info.stillFrame >= 0 && info.stillFrame <= info.frames, 'en anlamlı kare aralık dışında');
      assert.ok(info.cues.every((ms, i) => ms >= (info.cues[i - 1] ?? 0) && ms < info.duration), 'vuruş anı hareketin dışında');

      const [live, still] = [text(`assets/${files.svg}`), text(`assets/${files.still}`)];
      for (const svg of [live, still]) assert.ok(svg.includes(`viewBox="0 0 ${lottie.w} ${lottie.h}"`), 'hareket gelince çizim yerinden oynar: alan Lottie ile aynı değil');
      assert.deepEqual(listed, { lottie: size(text(`assets/${files.lottie}`)), dotLottie: bytes(`assets/${files.dotLottie}`).length, svg: size(live), still: size(still), png: bytes(`assets/${files.png}`).length });
      assert.ok(listed.lottie.gzip <= MOTION_LIMIT, `Lottie ${listed.lottie.gzip} bayt`);
      assert.ok(listed.svg.gzip <= SVG_LIMIT, `canlı SVG ${listed.svg.gzip} bayt`);
      assert.ok(listed.still.gzip <= STILL_LIMIT, `duran SVG ${listed.still.gzip} bayt`);
      // Saydam 512 px PNG: genişlik, yükseklik, 8 bit, RGBA.
      const png = bytes(`assets/${files.png}`);
      assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20), png[24], png[25]], [512, 512, 8, 6]);
    });

    test(`${pack}, ${name}: .lottie açılıyor, içindeki JSON aynı`, () => {
      const inside = unzip(bytes(`assets/${files.dotLottie}`));
      const clip = clipOf(folder, name);
      assert.deepEqual([...inside.keys()], ['manifest.json', `animations/${clip}.json`]);
      assert.equal(inside.get(`animations/${clip}.json`), text(`assets/${files.lottie}`));
      // Klibi paylaşan adların ilki dönüp dönmediğini de yazar. Bileşen bunu okumaz, kendisi söyler.
      const { loop } = manifest.motions.find((motion) => motion.files.dotLottie === files.dotLottie)!;
      const animations = [{ id: clip, loop, autoplay: true, speed: 1, direction: 1 }];
      assert.deepEqual(JSON.parse(inside.get('manifest.json')!), { version: '1.0', generator: `${brand.json.scope}/motion`, author: brand.json.name, animations });
    });

    test(`${pack}, ${name}: yalnızca marka rengi; gradyan, efekt, görsel ve kod yok`, () => {
      const lottie = lottieOf(name);
      assert.ok(!lottie['ddd'] && !(lottie['assets'] as unknown[] | undefined)?.length, 'üç boyut ya da gömülü dosya var');
      const colors = new Set<string>();
      for (const layer of lottie.layers) assert.ok(layer['ty'] === 3 || layer['ty'] === 4, `katman türü ${String(layer['ty'])}`);
      for (const node of walk(lottie)) {
        assert.ok(!('ef' in node), 'efekt var');
        assert.ok(typeof node['x'] !== 'string', 'ifade (kod) var');
        assert.ok(node['ty'] !== 'gf' && node['ty'] !== 'gs', 'gradyan var');
        if (node['ty'] === 'fl' || node['ty'] === 'st') {
          const color = node['c'] as { a: number; k: number[] };
          assert.equal(color.a, 0, 'renk canlanıyor');
          colors.add(hexOf(color.k));
        }
      }
      const titles = Object.entries(brand[folder]!.motions!).flatMap(([other, { alt }]) => (clipOf(folder, other) === clipOf(folder, name) ? [alt.en] : []));
      for (const path of [files.svg, files.still]) {
        const svg = text(`assets/${path}`);
        assert.doesNotMatch(svg, /<(script|image|filter|linearGradient|radialGradient|foreignObject|use)\b|\son\w+=|https?:\/\/(?!www\.w3\.org\/2000\/svg)/);
        // `freeze` boya değildir: hareketin son karede kalmasıdır.
        for (const [, paint = ''] of svg.matchAll(/\b(?:fill|stroke)\s*[=:]\s*"?([^";}]+)/g)) if (paint !== 'none' && paint !== 'freeze') colors.add(paint.toLowerCase());
        const title = /^<svg [^>]*role="img"[^>]*><title>([^<]*)<\/title>/.exec(svg)?.[1];
        assert.ok(title && titles.includes(title.replace(/&lt;/g, '<').replace(/&amp;/g, '&')), `${path}: başlığı hareketin cümlesi değil: ${title}`);
      }
      const raw = rawColors(brand);
      assert.deepEqual([...colors].filter((color) => !raw.some(([, hex]) => hex === color)), [], 'markanın ham renklerinde yok: tokens/color.json');
      const shared = raw.filter(([color]) => !color.startsWith('ref.character.')).map(([, hex]) => hex);
      const own = raw.filter(([color, hex]) => color.startsWith('ref.character.') && !shared.includes(hex)).map(([, hex]) => hex);
      assert.equal(own.some((hex) => colors.has(hex)), isCharacter && own.length > 0, 'karakterin rengi yalnızca karakter dosyasında olur');
    });

    test(`${pack}, ${name}: canlı SVG azaltılmış harekette duran kareyi taşır`, () => {
      const live = text(`assets/${files.svg}`);
      const [, id] = /@media\(prefers-reduced-motion:reduce\)\{\.(ds-[a-z0-9-]+)-live\{display:none\}\.\1-still\{display:inline\}\}/.exec(live) ?? [];
      assert.ok(id, 'azaltılmış hareket kuralı yok ya da sınıfın adı ds- ile başlamıyor');
      const drawing = text(`assets/${files.still}`).replace(/^.*?<\/title>/s, '').replace(/<\/svg>\s*$/, '');
      assert.ok(drawing.length > 100 && live.includes(`<g class="${id}-still">${drawing}</g>`), 'duran kare canlı dosyanın içinde değil');
      assert.ok(live.includes(`<g class="${id}-live">`), 'hareketli çizimin sınıfı yok');
    });
  }

  test(`${pack}: amblem bileşenlerle aynı hızda ve aynı boyda basar`, async () => {
    const { getTokens } = (await import(pathToFileURL(join(outputOf(brand.id, 'tokens'), 'native.js')).href)) as typeof import('../../tokens/dist/native.js');
    const { motion: speed, scale } = getTokens();
    const [lift, press, settle] = [speed.emblemLift.duration, speed.emblemPress.duration, speed.emblemSettle.duration];
    const [lifted, pressed] = [scale.lifted * 100, scale.pressed * 100];
    const lasts = (step: Step | undefined, ms: number): boolean => step !== undefined && Math.abs(step.ms - ms) < step.slack;
    const is = (step: Step | undefined, ms: number, to: number): boolean => lasts(step, ms) && Math.abs(step!.to - to) < 0.5;
    for (const name of emblemNames) {
      const tracks = steps(lottieOf(name));
      if (name === 'stamp-press') assert.ok(tracks.some((track) => track.some((step) => lasts(step, lift)) && track.some((step) => is(step, press, pressed))), `${name}: damga ${lift} ms kalkmıyor ya da ${press} ms'de %${pressed} boya basmıyor`);
      else {
        const beats = tracks.filter((track) => track.some((step, i) => is(step, lift, lifted) && is(track[i + 1], press, pressed) && is(track[i + 2], settle, 100)));
        assert.ok(beats.length >= 4, `${name}: ${lift} ms kalkıp ${press} ms basan ve ${settle} ms oturan ${beats.length} parça var, dört olmalı`);
      }
    }
  });

  test(`${pack}: karakter hareketlerinin toplamı sınırın altında`, () => {
    const total = manifest.motions.filter(({ name }) => (characterNames as string[]).includes(name)).reduce((sum, m) => sum + m.size.lottie.gzip, 0);
    assert.ok(total <= CHARACTER_TOTAL_LIMIT, `${total} bayt. Aynı klibi paylaşan adların her biri pakette ayrı kopyadır`);
  });

  test(`${pack}: alt metinler bileşenin sözlüğüyle aynı`, () => {
    assert.equal(said === undefined, brand.character === undefined, 'karakteri olmayan markanın duruş cümlesi de olmaz');
    for (const name of characterNames) assert.deepEqual(motion.characterMotions[name].alt, { en: said!.en[name], tr: said!.tr[name] }, name);
  });

  test(`${pack}: çocuğa söylenen cümle kısa, belge cümlesi 22 kelimeyi geçmiyor`, () => {
    const words = (sentence: string): number => sentence.trim().split(/\s+/).length;
    for (const { name, alt, use, avoid } of manifest.motions) {
      assert.ok(alt.en && alt.tr && use && avoid, `${name}: cümlesi eksik`);
      assert.ok(words(alt.en) <= 8 && words(alt.tr) <= 8, `${name}: alt metin uzun`);
      for (const sentence of `${use} ${avoid}`.split(/(?<=[.!?])\s+/)) assert.ok(words(sentence) <= 22, `${name}: ${sentence}`);
    }
  });

  test(`${pack}: modüller dosyalarla aynı veriyi verir, olmayan ad açıkça söylenir`, async () => {
    const missing = /bu markada yok/;
    for (const name of characterMotionNames)
      if (brand.character) {
        assert.deepEqual(await motion.loadCharacterMotion(name), lottieOf(name), name);
        assert.equal(await motion.loadCharacterStill(name), text(`assets/still/${clipOf('character', name)}.svg`).replace(' role="img"', '').replace(/<title>.*?<\/title>/, ''), name);
      } else {
        await assert.rejects(motion.loadCharacterMotion(name), missing, name);
        await assert.rejects(motion.loadCharacterStill(name), missing, name);
      }
    for (const name of everyEmblemName)
      if (emblemNames.includes(name)) assert.deepEqual(await motion.loadEmblemMotion(name), lottieOf(name), name);
      else await assert.rejects(motion.loadEmblemMotion(name), missing, name);
  });

  test(`${pack}: sesler çeşitleri sırayla verir, dosyası olmayan ad sessizdir`, async () => {
    for (const [at, name] of soundNames.entries()) {
      const files = recordingsOf(name);
      const { name: _, size: total, ...listed } = manifest.sounds[at]!;
      const info = motion.sounds[name];
      assert.deepEqual(info, files.length ? brand.sounds![name] : { ...info, files: [], duration: 0, audible: 0 }, name);
      assert.deepEqual(listed, { ...info, files: files.map((file) => `sound/${file}.m4a`) }, name);
      assert.equal(total, files.reduce((sum, file) => sum + bytes(`assets/sound/${file}.m4a`).length, 0), name);
      if (files.length === 0) assert.equal(await motion.loadSound(name), undefined, name);
      else assert.ok(info.kind !== '' && info.gain > 0 && info.gain <= 1 && info.audible > 0 && info.audible <= info.duration, `${name}: türü, kazancı ya da süresi yanlış`);
      for (const file of files.length ? [...files, files[0]!] : []) {
        const url = await motion.loadSound(name);
        const content = bytes(`assets/sound/${file}.m4a`);
        assert.equal(url, `data:audio/mp4;base64,${content.toString('base64')}`, `${name} → ${file}`);
        assert.equal(content.toString('latin1', 4, 8), 'ftyp', file);
      }
    }
  });

  test(`${pack}: native ve web girişlerinde her ad var, her yol duruyor`, async () => {
    const doors: Record<string, Record<string, readonly string[]>> = {
      motions: { characterMotionSources: characterNames, emblemMotionSources: emblemNames },
      stills: { characterStillSources: characterNames },
      sounds: { soundSources: soundNames },
    };
    for (const [door, lists] of Object.entries(doors)) {
      const native = text(`native/${door}.js`);
      const web = (await import(pathToFileURL(join(dir, `native/${door}.web.js`)).href)) as Record<string, Record<string, { uri: string } | { uri: string }[]>>;
      assert.deepEqual(Object.keys(web), Object.keys(lists), door);
      for (const [list, names] of Object.entries(lists)) {
        const body = native.split(`export const ${list} = {`)[1]?.split('\n};')[0];
        assert.ok(body !== undefined, `${door}.js: ${list} yok`);
        const getters = [...body.matchAll(/get '?([\w-]+)'?\(\) \{ return (.*); \},/g)];
        assert.deepEqual(getters.map((m) => m[1]), [...names], `${door}.js ${list}`);
        assert.deepEqual(Object.keys(web[list]!), [...names], `${door}.web.js ${list}`);
        for (const [, name = '', value = ''] of getters) {
          const clip = door === 'sounds' ? '' : clipOf(list.startsWith('character') ? 'character' : 'emblem', name);
          const files = door === 'sounds' ? recordingsOf(name as SoundName).map((file) => `sound/${file}.m4a`) : [door === 'stills' ? `still/${clip}.png` : `dotlottie/${clip}.lottie`];
          assert.deepEqual([...value.matchAll(/require\('([^']+)'\)/g)].map((m) => m[1]), files.map((file) => `../assets/${file}`), `${door}.js ${name}`);
          const played = files.map((file) => file.replace(/^dotlottie\/(.*)\.lottie$/, 'lottie/$1.json'));
          assert.deepEqual([web[list]![name]!].flat().map(({ uri }) => fileURLToPath(uri)), played.map((file) => join(dir, 'assets', file)), `${door}.web.js ${name}`);
          for (const file of [...files, ...played]) assert.ok(existsSync(join(dir, 'assets', file)), file);
        }
      }
    }
    // Bütün listeleri birden veren giriş.
    assert.equal(text('native/index.js'), Object.keys(doors).map((door) => `export * from './${door}.js';\n`).join(''));
    assert.deepEqual(Object.keys((await import(pathToFileURL(join(dir, 'native/web.js')).href)) as object).sort(), Object.values(doors).flatMap((lists) => Object.keys(lists)).sort());
  });
}
