// Dosyalar elle değişmesin; sesi, titreşimi ya da müziği olmayan marka da çalışsın.
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { momentNames } from '@ds/core';
import { afterAll, afterEach, describe, expect, test, vi } from 'vitest';
import { brandIds, defaultBrand, readBrand, type Brand } from '../../../brand/build/read.ts';
import { playerFiles } from '../../../brand/build/sound.ts';
import { outputOf, writeFiles } from '../../../brand/build/write.ts';
import { brandedWith } from '../../../brand/src/branded.ts';
import { silentMoments } from '../../../brand/src/names.ts';

describe.each(brandIds())('%s', (id) => {
  const dir = outputOf(id, 'player');
  test('üretilen dosyalar kaynağıyla aynı', () => {
    const files = playerFiles(readBrand(id));
    const same = (name: string, content: unknown): boolean => existsSync(join(dir, name)) && readFileSync(join(dir, name)).equals(Buffer.from(content as string));
    const old = [...files].filter(([name, content]) => !same(name, content)).map(([name]) => name);
    const onDisk = readdirSync(dir, { recursive: true, withFileTypes: true }).flatMap((entry) => (entry.isFile() ? [relative(dir, join(entry.parentPath, entry.name))] : []));
    expect([...old, ...onDisk.filter((name) => !files.has(name))], 'eski ya da fazla dosya var. Çöz: pnpm marka').toEqual([]);
  });

  test('paketlemedeki ad çevirisi sesin verisine dokunmaz', () => {
    // Veri metin olarak durur ve içinde rastgele "ds/" geçer; bir harf değişse dosya açılmaz.
    const brand = readBrand(id);
    const named = brandedWith(brand.json);
    const data = [...playerFiles(brand)].filter(([name]) => name.startsWith('data/')).map(([name, content]) => [name, String(content)] as const);
    expect(data.length > 0).toBe(Boolean(brand.sounds));
    expect(data.filter(([, content]) => named(content) !== content).map(([name]) => name)).toEqual([]);
  });

  test('listedeki her an bilinir; yalnızca hissedilen anın sesi yoktur', () => {
    const { sounds, haptics } = JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8')) as { sounds: { name: string }[]; haptics: { moments: Record<string, string> } };
    const names = sounds.map(({ name }) => name);
    expect([...names, ...Object.keys(haptics.moments)].filter((name) => !(momentNames as readonly string[]).includes(name))).toEqual([]);
    expect(names.filter((name) => (silentMoments as readonly string[]).includes(name))).toEqual([]);
  });
});

const folder = mkdtempSync(join(tmpdir(), 'ds-player-'));
afterAll(() => rmSync(folder, { recursive: true, force: true }));
afterEach(() => {
  vi.doUnmock('../../generated/index.js');
  vi.doUnmock('../../generated/music.js');
  vi.resetModules();
});

/** Kodu aynı, `generated` klasörü başka markanın olan oynatıcı. */
async function playerOf(name: string, change: Partial<Record<'sounds' | 'haptics' | 'music', undefined>>) {
  const dir = join(folder, name);
  writeFiles(dir, playerFiles({ ...readBrand(defaultBrand), ...change } as Brand));
  vi.resetModules();
  vi.doMock('../../generated/index.js', () => import(/* @vite-ignore */ join(dir, 'index.js')));
  vi.doMock('../../generated/music.js', () => import(/* @vite-ignore */ join(dir, 'music.js')));
  const [{ createRecorder }, { mix }] = await Promise.all([import('../../src/recorder.ts'), import('../../src/mix.ts')]);
  return { recorder: createRecorder(), mix };
}

test('sesi olmayan marka yalnızca titrer, ayarında efekt anahtarı çıkmaz', async () => {
  const { recorder } = await playerOf('sessiz', { sounds: undefined });
  expect(recorder.settings.channels).toEqual(['haptics']);
  expect(recorder.play('correct')).toBeGreaterThan(0);
  expect(recorder.events[0]).not.toHaveProperty('sound');
  expect(recorder.play('ink')).toBe(0);
  recorder.settings.preview('effects');
});

test('titreşimi olmayan marka yalnızca duyulur', async () => {
  const { recorder } = await playerOf('titremez', { haptics: undefined });
  expect(recorder.settings.channels).toEqual(['effects']);
  expect(recorder.play('correct')).toBeGreaterThan(0);
  expect(recorder.events[0]).not.toHaveProperty('haptic');
  expect(recorder.play('danger')).toBe(0);
  recorder.settings.preview('haptics');
});

test('hiçbiri olmayan marka sessiz çalışır, müziği de bağlanmaz', async () => {
  const { recorder, mix } = await playerOf('bos', { sounds: undefined, haptics: undefined, music: undefined });
  for (const moment of momentNames) expect(recorder.play(moment), moment).toBe(0);
  const open = vi.fn();
  mix(recorder, open).music.start('theme');
  expect(recorder.settings.channels).toEqual([]);
  recorder.settings.set({ music: true });
  recorder.settings.preview('music');
  expect(open).not.toHaveBeenCalled();
});
