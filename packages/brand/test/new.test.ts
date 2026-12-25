// Yeni marka komutu: boş klasörü açar, eksikleri yapılacak sırayla söyler, tamamlanınca derlenir.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { neededValues } from '../build/check.ts';
import { defaultBrand, readBrand, root } from '../build/read.ts';

/** Deneme markası depoya yazılmaz: `DS_BRANDS` başka bir klasörü gösterir. */
const brands = mkdtempSync(join(tmpdir(), 'markalar-'));
after(() => rmSync(brands, { recursive: true, force: true }));
const env = { ...process.env, DS_BRANDS: brands };
const run = (tool: string, ...args: string[]) => {
  const { status, stdout, stderr } = spawnSync(process.execPath, [join(root, 'packages/brand/build', `${tool}.ts`), ...args], { env, encoding: 'utf8' });
  return { ok: status === 0, text: `${stdout}${stderr}` };
};
const file = (path: string) => join(brands, 'acme', path);
const edit = (path: string, change: object) => writeFileSync(file(path), JSON.stringify({ ...(JSON.parse(readFileSync(file(path), 'utf8')) as object), ...change }));

test('boş marka açılır; adımlar kimlik, renk, yazı, köşe, hareket, font ve logo sırasındadır', () => {
  const { ok, text } = run('new', 'acme');
  assert.ok(ok, text);
  assert.deepEqual([...text.matchAll(/^ {2}\d+\. (\S+)/gm)].map(([, name]) => name), ['brand.json', 'tokens/color.json', 'tokens/type.json', 'tokens/shape.json', 'tokens/motion.json', 'fonts/fonts.json', 'logo/logo.json']);
  // Ham değerlerin hepsi adıyla ve okuyanıyla yazılıdır, hiçbirinin değeri uydurulmamıştır.
  for (const id of neededValues().keys()) assert.ok(text.includes(`${id}: değer yok.`), id);
  assert.ok(!readdirSync(file('tokens')).some((name) => readFileSync(file(`tokens/${name}`), 'utf8').includes('$value')));
});

test('var olan markanın üstüne yazmaz, kötü adı kabul etmez', () => {
  assert.match(run('new', 'acme').text, /zaten var/);
  assert.match(run('new', 'Acme Bank').text, /olmaz/);
});

test('eksik markayla derleme durur ve neyin eksik olduğunu söyler', () => {
  const { ok, text } = run('cli', 'acme');
  assert.equal(ok, false);
  assert.match(text, /brand\.json \(3\)\n {7}name: markanın ekranda görünen adını yaz/);
  assert.ok(!existsSync(file('dist')));
});

test('değerler gelince font ve çizim komutları kalanı tamamlar, marka derlenir', () => {
  // Değerler varsayılan markadan ödünç alınır: burada denenen görünüş değil, kurulum yoludur.
  const from = readBrand(defaultBrand);
  edit('brand.json', { name: 'Acme', description: 'Deneme', about: 'a test brand' });
  for (const name of ['color', 'type', 'shape', 'motion']) writeFileSync(file(`tokens/${name}.json`), readFileSync(from.path(`tokens/${name}.json`)));
  for (const face of from.fonts.faces) cpSync(from.path(`fonts/${face.file}.ttf`), file(`fonts/source/${face.file}.ttf`));
  edit('fonts/fonts.json', { faces: from.fonts.faces.map((face) => ({ ...face, source: `source/${face.file}.ttf` })), licence: 'OFL' });
  writeFileSync(file('LICENSE-THIRD-PARTY.md'), 'OFL\n');
  for (const tool of ['fonts', 'draw', 'cli']) {
    const { ok, text } = run(tool, 'acme');
    assert.ok(ok, `${tool}: ${text}`);
  }
  assert.match(readFileSync(file('dist/tokens/tokens.css'), 'utf8'), /--ds-fill-primary-default/);
  assert.match(run('draw', 'acme').text, /eksik çizim yok/);
});

test('kontrastı yetmeyen renk derlemeyi durdurur; çift, ham renk ve öneri birlikte söylenir', () => {
  assert.ok(run('color', 'acme', 'ink.700=#8a8a8a').ok);
  const { ok, text } = run('cli', 'acme');
  assert.equal(ok, false);
  assert.match(text, /text\.default #8a8a8a \(ref\.ink\.700\) \/ \S+ #\w{6}[^\n]*gereken 4\.5\. Öneri: #/);
});

test('bilinmeyen renk ve bozuk değer yazılmaz', () => {
  assert.match(run('color', 'acme', 'pink.500=#ff00ff').text, /diye bir ham renk yok/);
  assert.match(run('color', 'acme', 'brand.500=purple').text, /Altı haneli/);
});

test('depodaki markalar eksiksizdir', () => {
  const text = execFileSync(process.execPath, ['-e', "const { checkBrand } = await import('./packages/brand/build/check.ts'); const { brandIds } = await import('./packages/brand/build/read.ts'); console.log(JSON.stringify(brandIds().flatMap((id) => checkBrand(id).filter(({ level }) => level === 'error').map((p) => `${id}: ${p.where}`))))"], { cwd: root, encoding: 'utf8' });
  assert.deepEqual(JSON.parse(text), []);
});
