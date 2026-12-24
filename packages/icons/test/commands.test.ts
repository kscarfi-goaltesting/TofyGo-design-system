// icons:new ve icons:add: paketin geçici bir kopyasında baştan sona çalıştırılır.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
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
  const r = run('add.ts', 'bell-bing', 'Reminder', '--kategori', 'device', '--tr', 'hatırlatma', '--en', 'reminder');
  assert.ok(r.ok, r.text);
  assert.deepEqual(entry('reminder'), {
    name: 'reminder',
    source: 'solar',
    solarId: 'bell-bing-bold',
    category: 'device',
    tags: { tr: ['hatırlatma'], en: ['reminder'] },
    childAllowed: true,
  });
  assert.match(read('src/index.ts'), /ReminderIcon/);
  assert.match(read('src/meta.ts'), /"?reminder"?/);
  assert.ok(existsSync(join(copy, 'svg/reminder.svg')));
  assert.ok(run('check.ts', 'reminder', '--no-goruntu').ok);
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
  assert.ok(existsSync(join(copy, 'source/new/luggage-tag.svg')));
  assert.ok(run('check.ts', 'luggage-tag', '--no-goruntu').ok);
});
