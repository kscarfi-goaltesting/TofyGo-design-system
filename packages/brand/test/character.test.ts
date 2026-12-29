// Maskotun üç kuralı: saydam payı duruşundan ölçülür, bitmesi beklenen hareketi döngüye girmez, dört yerin pozunu verip kendininkileri ekler.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PNG } from 'pngjs';
import { checkBrand } from '../build/check.ts';
import { frameOf, marginsOf } from '../build/margins.ts';
import { motionFiles } from '../build/motion.ts';
import { brandIds, readBrand, type Brand, type CharacterFile } from '../build/read.ts';
import { runtimeFiles } from '../build/runtime.ts';

const withMascot = brandIds().filter((name) => readBrand(name).character);
/** Maskotu değiştirilmiş marka. Dosyaya yazılmaz. */
const changed = (id: string, change: (own: CharacterFile) => Partial<CharacterFile>): Brand => {
  const brand = readBrand(id);
  return Object.assign(Object.create(brand) as Brand, { character: { ...brand.character!, ...change(brand.character!) } });
};
const errorsOf = (brand: Brand) => checkBrand(brand.id, brand).filter(({ level }) => level === 'error').map(({ where }) => where);

/** 100 × 100 saydam karede dolu bir dikdörtgen. */
function drawn(left: number, top: number, right: number, bottom: number, alpha = 255): Uint8Array {
  const png = new PNG({ width: 100, height: 100 });
  png.data.fill(0);
  for (let y = top; y < bottom; y += 1) for (let x = left; x < right; x += 1) png.data[(y * 100 + x) * 4 + 3] = alpha;
  return PNG.sync.write(png);
}

test('pay, çizimin karenin dört kenarına uzaklığıdır', () => {
  assert.deepEqual(marginsOf(drawn(20, 10, 70, 95)), { top: 0.1, end: 0.3, bottom: 0.05, start: 0.2 });
  assert.equal(marginsOf(drawn(0, 0, 0, 0)), null, 'boş kare');
  assert.equal(marginsOf(drawn(0, 0, 100, 100, 60)), null, 'kenar yumuşatması çizim sayılmaz');
});

test('ortak çerçeve yerde duranlara göredir: zıplayan poz yukarı taşar, kol için yanda pay kalır', () => {
  const standing = { top: 0.12, end: 0.2, bottom: 0.05, start: 0.2 };
  const waving = { ...standing, end: 0.1 };
  const jumping = { top: 0.01, end: 0.2, bottom: 0.3, start: 0.2 };
  assert.deepEqual(frameOf([standing, waving, jumping]), { top: 0.11, inline: 0.09, bottom: 0.05 });
  assert.equal(frameOf([standing, waving], 0.05).inline, 0.05);
});

for (const id of withMascot) {
  test(`${id}: bitmesi beklenen hareket döngüye girerse derleme durur`, () => {
    const loops = (name: string) => errorsOf(changed(id, ({ motions }) => ({ motions: { ...motions, [name]: { ...motions[name]!, loop: true } } })));
    assert.deepEqual(loops('pass-by'), ['character/character.json → motions.pass-by.loop']);
    assert.deepEqual(loops('breathe'), []);
  });

  test(`${id}: marka kendi pozunu ekler, cümlesi onunla gelir; eksik yer ve hareketle aynı ad derlemeyi durdurur`, () => {
    const pose = { ...readBrand(id).character!.poses['empty']!, alt: 'The mascot holds a kite.', altTr: 'Maskot uçurtma tutuyor.' };
    const own = changed(id, ({ poses }) => ({ poses: { ...poses, kite: pose, tent: { ...pose, aspectRatio: 3 } } }));
    assert.deepEqual(errorsOf(own), []);
    assert.match(String(runtimeFiles(own).get('messages.js')), /kite: 'The mascot holds a kite\.'[\s\S]*kite: 'Maskot uçurtma tutuyor\.'/);
    // Pencereye sığmayacak kadar geniş çizilen poz kendiliğinden bulunur.
    assert.match(String(motionFiles(own).get('index.js')), /widePoses = \[[^\]]*'tent'[^\]]*\]/);
    const { offline: _, ...rest } = own.character!.poses;
    assert.deepEqual(errorsOf(changed(id, () => ({ poses: rest }))), ['character/character.json → poses.offline']);
    assert.deepEqual(errorsOf(changed(id, () => ({ poses: { ...own.character!.poses, hello: pose } }))), ['character/character.json → poses.hello']);
  });
}

test('elindeki pasaportun yeri çizimin payıdır ve karaktere geçer; başka pozda ya da çizimin dışında derleme durur', () => {
  const held = { x: 0.7, y: 0.6, width: 0.3, height: 0.25, turn: -8, lean: 7, corner: 0.03 };
  for (const id of withMascot) {
    const holding = (name: string, passport: object) => changed(id, ({ poses }) => ({ poses: { ...poses, [name]: { ...poses[name]!, passport: passport as typeof held } } }));
    const brand = holding('welcome', held);
    assert.deepEqual(errorsOf(brand), []);
    assert.match(String(runtimeFiles(brand).get('index.js')), /character = \{[\s\S]*passport: \{\s*aspectRatio/);
    // Pasaportun ölçüsü çizim paketine sızmaz: pozun kendisi değişmemiştir.
    assert.doesNotMatch(String(motionFiles(brand).get('index.js')), /passport/);
    assert.deepEqual(errorsOf(holding('empty', held)), ['character/character.json → poses.empty.passport']);
    assert.deepEqual(errorsOf(holding('welcome', { ...held, width: 290 })), ['character/character.json → poses.welcome.passport.width']);
  }
});

test('gecenin büyüdüğü elips amblemin gövdesindedir; yazılmazsa ilk parçanın içine sığan dairedir', () => {
  for (const id of brandIds()) {
    const brand = readBrand(id);
    if (!brand.emblem) continue;
    const { core: _, ...rest } = brand.emblem;
    const [first] = rest.segments;
    const reach = Math.min(first!.rx, first!.ry);
    const without = Object.assign(Object.create(brand) as Brand, { emblem: rest });
    const written = String(runtimeFiles(without).get('index.js'));
    assert.match(written.replace(/\s/g, ''), new RegExp(`core:\\{cx:${first!.cx},cy:${first!.cy},rx:${reach},ry:${reach},?\\}`));
    const flat = Object.assign(Object.create(brand) as Brand, { emblem: { ...rest, core: { cx: 1, cy: 1, rx: 0, ry: 1 } } });
    assert.deepEqual(errorsOf(flat), ['emblem/emblem.json → core.rx']);
  }
});
