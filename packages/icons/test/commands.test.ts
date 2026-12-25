// İkon komutları: paketlerin geçici bir kopyasında baştan sona çalıştırılır.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { after, test } from 'node:test';
import { brandIds, brandsDir, defaultBrand, root } from '../../brand/build/read.ts';
import type { Manifest } from '../build/lib/icons.ts';

const copy = mkdtempSync(join(tmpdir(), 'ds-icons-'));
after(() => rmSync(copy, { recursive: true, force: true }));
/** Komutların okumadığı klasörler. Marka klasöründen yalnızca kimlik, token, ikon ve amblem gerekir. */
const unused = new Set(['node_modules', 'dist', 'generated', 'sheets', 'test', 'tools', 'app-icon', 'character', 'pictures', 'sounds']);
const place = (from: string, to: string) => cpSync(from, join(copy, to), { recursive: true, filter: (path) => !unused.has(basename(path)) });
place(brandsDir, 'brands');
for (const name of ['icons', 'brand', 'tokens', 'core']) {
  place(join(root, 'packages', name), `packages/${name}`);
  symlinkSync(join(root, 'packages', name, 'node_modules'), join(copy, 'packages', name, 'node_modules'));
}

const env = { ...process.env, DS_BRANDS: join(copy, 'brands') };
const run = (script: string, ...args: string[]) => {
  const { status, stdout, stderr } = spawnSync(process.execPath, [join(copy, 'packages/icons/build', script), ...args], { env, encoding: 'utf8' });
  return { ok: status === 0, text: stdout + stderr };
};
const file = (path: string) => join(copy, 'packages/icons', path);
const entry = (name: string) => (JSON.parse(readFileSync(file('source/icons.json'), 'utf8')) as Manifest).icons.find((i) => i.name === name);
/** Ortak ikon bütün markaların paketine girer. */
const inEveryPack = (name: string, exported: string) => {
  for (const id of brandIds()) {
    const read = (path: string) => readFileSync(join(copy, id === defaultBrand ? 'packages/icons/generated' : `brands/${id}/dist/icons`, path), 'utf8');
    assert.match(read('index.js'), new RegExp(`\\b${exported}\\b`), id);
    assert.ok(read('meta.js').includes(`name: '${name}'`), id);
    assert.match(read(`svg/${name}.svg`), /^<svg /, id);
  }
};

test('icons:add Solar ikonunu kaynağa, listeye ve bütün markaların paketine ekler', () => {
  // Belgedeki örnek `bell-bing` değildir: onu deneyen kişinin deposunda bu test düşmemeli.
  const r = run('add.ts', 'ghost', 'TestGhost', '--kategori', 'device', '--tr', 'deneme', '--en', 'test');
  assert.ok(r.ok, r.text);
  assert.deepEqual(entry('test-ghost'), {
    name: 'test-ghost',
    source: 'solar',
    solarId: 'ghost-bold',
    category: 'device',
    tags: { tr: ['deneme'], en: ['test'] },
    childAllowed: true,
  });
  inEveryPack('test-ghost', 'TestGhostIcon');
  assert.ok(run('check.ts', 'test-ghost', '--no-goruntu').ok);
});

test('icons:add çizgi stilini, bilinmeyen adı, ikinci kopyayı ve ince ikonu geri çevirir', () => {
  assert.match(run('add.ts', 'bell-linear', 'X').text, /yalnızca Bold/);
  assert.match(run('add.ts', 'no-such-icon', 'X').text, /yok/);
  assert.match(run('add.ts', 'bell', 'Zil').text, /zaten var: BellIcon/);
  assert.match(run('add.ts', 'bell-bing', 'listen').text, /zaten var/);
  const thin = run('add.ts', 'wind', 'Wind');
  assert.ok(!thin.ok);
  assert.match(thin.text, /ince çizgi/);
  assert.ok(!existsSync(file('source/solar/wind.svg')));
  assert.equal(entry('wind'), undefined);
});

test('icons:new tarif şablonu açar; arama kelimesi yazılana dek denetim geçmez', () => {
  const r = run('new.ts', 'TicketStub', '--kategori', 'travel');
  assert.ok(r.ok, r.text);
  assert.ok(existsSync(file('recipes/ticket-stub.ts')));
  inEveryPack('ticket-stub', 'TicketStubIcon');
  const check = run('check.ts', 'ticket-stub', '--no-goruntu');
  assert.ok(!check.ok);
  assert.match(check.text, /arama kelimesi/);
  assert.match(run('new.ts', 'ticket-stub').text, /zaten var/);
});

test('icons:new --svg boş bir çizim dosyası açar', () => {
  const r = run('new.ts', 'luggage-tag', '--svg', '--kategori', 'travel', '--tr', 'bavul etiketi', '--en', 'luggage tag');
  assert.ok(r.ok, r.text);
  const drawing = file('source/new/luggage-tag.svg');
  assert.ok(existsSync(drawing));
  const blank = run('check.ts', 'luggage-tag', '--no-goruntu');
  assert.ok(!blank.ok);
  assert.match(blank.text, /Şablon duruyor/);
  writeFileSync(drawing, readFileSync(drawing, 'utf8').replace('M12 2a10', 'M12 2.5a10').replace('0 0 0-20Z', '0 0 0-19.5Z'));
  assert.doesNotMatch(run('check.ts', 'luggage-tag', '--no-goruntu').text, /Şablon duruyor/);
  // Bozuk çizim tek satır yazar, ötekilerin denetimi sürer.
  writeFileSync(drawing, '<svg viewBox="0 0 24 24"><circle r="4"/></svg>');
  const broken = run('check.ts');
  assert.ok(!broken.ok);
  assert.match(broken.text, /luggage-tag\s+yalnızca <path> kullanılır/);
  assert.match(broken.text, /Solar\s+\d+/);
  assert.doesNotMatch(broken.text, /at .*\.ts:\d+/);
});

test('--help kullanımı yazar; bilinmeyen seçenek ve bilinmeyen marka yığın izi basmaz', () => {
  for (const script of ['new.ts', 'add.ts', 'check.ts', 'sheet.ts', 'generate.ts']) {
    const help = run(script, '--help');
    assert.ok(help.ok, help.text);
    assert.match(help.text, /pnpm icons:/);
    const wrong = run(script, '--boyle-secenek-yok');
    assert.ok(!wrong.ok);
    assert.match(wrong.text, /^Olmadı: .*--help/);
  }
  for (const args of [['check.ts', '--marka', 'yok'], ['sheet.ts', '--marka', 'yok'], ['generate.ts', 'yok']] as const) {
    const [script, ...rest] = args;
    const unknown = run(script, ...rest);
    assert.ok(!unknown.ok);
    assert.match(unknown.text, /^Olmadı: "yok" diye bir marka yok\. Olanlar: .+\n$/);
  }
});
