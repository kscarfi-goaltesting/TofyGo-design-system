// icons:new ve icons:add: paketin geçici bir kopyasında baştan sona çalıştırılır.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import type { Manifest } from '../build/lib/icons.ts';

const source = fileURLToPath(new URL('..', import.meta.url));
const copy = mkdtempSync(join(tmpdir(), 'tofygo-icons-'));
cpSync(source, copy, { recursive: true, filter: (p) => !['node_modules', 'dist', 'sheets', 'test'].includes(basename(p)) });
symlinkSync(join(source, 'node_modules'), join(copy, 'node_modules'));
after(() => rmSync(copy, { recursive: true, force: true }));

const run = (script: string, ...args: string[]) => {
  const r = spawnSync(process.execPath, [join(copy, 'build', script), ...args], { encoding: 'utf8' });
  return { ok: r.status === 0, text: r.stdout + r.stderr };
};
const read = (path: string) => readFileSync(join(copy, path), 'utf8');
const entry = (name: string) => (JSON.parse(read('source/icons.json')) as Manifest).icons.find((i) => i.name === name);

test('icons:add Solar ikonunu kaynağa, listeye ve pakete ekler', () => {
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
  assert.match(read('src/index.ts'), /TestGhostIcon/);
  assert.match(read('src/meta.ts'), /"?test-ghost"?/);
  assert.ok(existsSync(join(copy, 'svg/test-ghost.svg')));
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
  assert.ok(!existsSync(join(copy, 'source/solar/wind.svg')));
  assert.equal(entry('wind'), undefined);
});

test('icons:new tarif şablonu açar; arama kelimesi yazılana dek denetim geçmez', () => {
  const r = run('new.ts', 'TicketStub', '--kategori', 'travel');
  assert.ok(r.ok, r.text);
  assert.ok(existsSync(join(copy, 'recipes/ticket-stub.ts')));
  assert.match(read('src/index.ts'), /TicketStubIcon/);
  const check = run('check.ts', 'ticket-stub', '--no-goruntu');
  assert.ok(!check.ok);
  assert.match(check.text, /arama kelimesi/);
  assert.match(run('new.ts', 'ticket-stub').text, /zaten var/);
});

test('icons:new --svg boş bir çizim dosyası açar', () => {
  const r = run('new.ts', 'luggage-tag', '--svg', '--kategori', 'travel', '--tr', 'bavul etiketi', '--en', 'luggage tag');
  assert.ok(r.ok, r.text);
  const file = join(copy, 'source/new/luggage-tag.svg');
  assert.ok(existsSync(file));
  const blank = run('check.ts', 'luggage-tag', '--no-goruntu');
  assert.ok(!blank.ok);
  assert.match(blank.text, /Şablon duruyor/);
  writeFileSync(file, read('source/new/luggage-tag.svg').replace('M12 2a10', 'M12 2.5a10').replace('0 0 0-20Z', '0 0 0-19.5Z'));
  assert.doesNotMatch(run('check.ts', 'luggage-tag', '--no-goruntu').text, /Şablon duruyor/);
  // Bozuk çizim tek satır yazar, ötekilerin denetimi sürer.
  writeFileSync(file, '<svg viewBox="0 0 24 24"><circle r="4"/></svg>');
  const broken = run('check.ts');
  assert.ok(!broken.ok);
  assert.match(broken.text, /luggage-tag\s+yalnızca <path> kullanılır/);
  assert.match(broken.text, /Solar\s+\d+/);
  assert.doesNotMatch(broken.text, /at .*\.ts:\d+/);
});

test('--help kullanımı yazar, bilinmeyen seçenek yığın izi basmaz', () => {
  for (const script of ['new.ts', 'add.ts', 'check.ts']) {
    const help = run(script, '--help');
    assert.ok(help.ok, help.text);
    assert.match(help.text, /pnpm icons:/);
    const wrong = run(script, '--boyle-secenek-yok');
    assert.ok(!wrong.ok);
    assert.match(wrong.text, /^Olmadı: .*--help/);
  }
});
