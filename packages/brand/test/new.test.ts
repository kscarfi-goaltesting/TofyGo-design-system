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

/** Varsayılan markanın metin fontu: kılavuzdaki Acme fontunun yerini tutar. */
const borrowed = (weight: 400 | 700): string => readBrand(defaultBrand).path('fonts', `${readBrand(defaultBrand).fonts.faces.filter((face) => face.weight === weight).at(-1)!.file}.ttf`);

test('kılavuzdaki adımlar boş klasörden derlenen markaya götürür', () => {
  // Komutlar ve dosyalar kitaptan okunur: kılavuz eskirse bu test düşer.
  rmSync(file(''), { recursive: true });
  const guide = readFileSync(join(root, 'kitap/baslangic/yeni-marka.md'), 'utf8');
  const tools: Record<string, string> = { marka: 'cli', 'marka:yeni': 'new', 'marka:renk': 'color', 'marka:font': 'fonts', 'marka:ciz': 'draw' };
  const inBrands = (path: string) => join(brands, path.replace('brands/', ''));
  const ran: string[] = [];
  for (const [, title, lang, code] of guide.matchAll(/(?:\{% code title="([^"]+)" %\}\n)?```(bash|json)\n(.*?)```/gs)) {
    if (lang === 'json') writeFileSync(inBrands(title!), code!);
    else {
      const [command, name = '', ...args] = code!.trim().replaceAll('"', '').replace('Acme-Regular.ttf', borrowed(400)).replace('Acme-Bold.ttf', borrowed(700)).split(' ');
      if (command === 'cp') for (const from of [name, ...args.slice(0, -1)]) cpSync(join(root, from), join(inBrands(args.at(-1)!), from.split('/').at(-1)!));
      if (command !== 'pnpm' || !tools[name]) continue;
      const { ok, text } = run(tools[name], ...args);
      assert.ok(ok, `${code}\n${text}`);
      ran.push(name);
    }
  }
  assert.deepEqual(ran, ['marka:yeni', 'marka:renk', 'marka:font', 'marka:ciz', 'marka']);
  assert.match(readFileSync(file('dist/tokens/tokens.css'), 'utf8'), /--ds-fill-primary-default/);
  assert.match(readFileSync(file('LICENSE-THIRD-PARTY.md'), 'utf8'), /SIL Open Font License/);
  assert.match(run('draw', 'acme').text, /eksik çizim yok/);
});

test('font komutu olmayan ağırlığı ve web dosyasını kabul etmez', () => {
  assert.match(run('fonts', 'acme', `metin=${borrowed(700)}`).text, /400 ağırlığı yok/);
  assert.match(run('fonts', 'acme', `metin=${borrowed(700).replace('.ttf', '.woff2')}`).text, /TTF ya da OTF ver/);
});

test('kontrastı yetmeyen renk derlemeyi durdurur; çift, ham renk ve öneri birlikte söylenir', () => {
  assert.ok(run('color', 'acme', 'ink.700=#8a8a8a').ok);
  const { ok, text } = run('cli', 'acme');
  assert.equal(ok, false);
  assert.match(text, /text\.default #8a8a8a \(ref\.ink\.700\) \/ \S+ #\w{6}[^\n]*gereken 4\.5\. Öneri: #/);
});

test('bir renkten bütün basamaklar çıkar, kontrast geçer; oynayan renk söylenir', () => {
  // Derlenmiş markanın üstünde: ana renk değişir, vurgu ve yeşil yerinde kalır.
  const colors = () => JSON.parse(readFileSync(file('tokens/color.json'), 'utf8')) as { ref: Record<string, Record<string, { $value: { hex: string } }>> };
  const accent = JSON.stringify(colors().ref['accent']);
  for (const seed of ['#1f6feb', '#ffcc00', '#101010']) {
    const { ok, text } = run('color', 'acme', `brand=${seed}`);
    assert.ok(ok, text);
    const built = run('cli', 'acme');
    assert.ok(built.ok, `${seed}\n${built.text}`);
    assert.equal(JSON.stringify(colors().ref['accent']), accent);
    // Sarı ana renk beyaz yazıyı taşımaz: koyulaşır ve ne yapılacağı söylenir.
    if (seed === '#ffcc00') assert.match(text, /brand\.500: #ffcc00 kontrastı geçmiyor, #\w{6} yazıldı\. .*accent=#ffcc00/);
    if (seed === '#101010') assert.equal(colors().ref['brand']!['500']!.$value.hex, seed);
  }
});

test('renk değişince komutun kendi taslakları yenilenir, çizerin dosyası yerinde kalır', () => {
  const drawn = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 160"><path d="M0 0h640v160H0z"/></svg>\n';
  writeFileSync(file('logo/mono-dark.svg'), drawn);
  assert.ok(run('color', 'acme', 'brand=#1f6feb').ok);
  const built = run('cli', 'acme');
  assert.ok(built.ok, built.text);
  assert.match(built.text, /taslak çizim eski görünüşte kaldı\. Yenilemek için: pnpm marka:ciz acme/);
  const icon = readFileSync(file('app-icon/icon-512.png'));
  const { ok, text } = run('draw', 'acme');
  assert.ok(ok, text);
  // Ana renk kontrast için oynayabilir: simge, markaya yazılan rengi taşır.
  const { ref } = JSON.parse(readFileSync(file('tokens/color.json'), 'utf8')) as { ref: { brand: Record<string, { $value: { hex: string } }> } };
  assert.ok(readFileSync(file('app-icon/favicon.svg'), 'utf8').includes(ref.brand['500']!.$value.hex));
  assert.ok(!icon.equals(readFileSync(file('app-icon/icon-512.png'))), 'telefon simgesi eski renkte');
  assert.equal(readFileSync(file('logo/mono-dark.svg'), 'utf8'), drawn);
  assert.match(run('draw', 'acme').text, /eksik çizim yok/);
  assert.doesNotMatch(run('cli', 'acme').text, /eski görünüşte/);
});

test('boş markada bir renk yeter', () => {
  assert.ok(run('new', 'bos', '--onek', 'bs').ok);
  assert.match(run('color', 'bos', 'accent=#ffcc00').text, /Önce ana rengi ver/);
  assert.match(run('color', 'bos', 'brand=#0b7a5b').text, /45 renk yazıldı/);
  assert.doesNotMatch(run('cli', 'bos').text, /tokens\/color\.json/);
  rmSync(join(brands, 'bos'), { recursive: true });
});

test('bilinmeyen renk ve bozuk değer yazılmaz', () => {
  assert.match(run('color', 'acme', 'pink.500=#ff00ff').text, /diye bir ham renk yok/);
  assert.match(run('color', 'acme', 'brand.500=purple').text, /Altı haneli/);
});

test('depodaki markalar eksiksizdir', () => {
  const text = execFileSync(process.execPath, ['-e', "const { checkBrand } = await import('./packages/brand/build/check.ts'); const { brandIds } = await import('./packages/brand/build/read.ts'); console.log(JSON.stringify(brandIds().flatMap((id) => checkBrand(id).filter(({ level }) => level === 'error').map((p) => `${id}: ${p.where}`))))"], { cwd: root, encoding: 'utf8' });
  assert.deepEqual(JSON.parse(text), []);
});
