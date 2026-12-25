/** Dosyalar elle değişmesin: marka klasöründen yeniden üretilen paket, klasörde duranla bayt bayt aynıdır. */
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { motionFiles } from '../../brand/build/motion.ts';
import { brandIds, readBrand } from '../../brand/build/read.ts';
import { outputOf } from '../../brand/build/write.ts';

for (const id of brandIds())
  test(`${id}: üretilen dosyalar kaynağıyla aynı`, () => {
    const dir = outputOf(id, 'motion');
    const files = motionFiles(readBrand(id));
    const same = (name: string, content: unknown): boolean => existsSync(join(dir, name)) && readFileSync(join(dir, name)).equals(Buffer.from(content as string));
    const old = [...files].filter(([name, content]) => !same(name, content)).map(([name]) => name);
    const onDisk = readdirSync(dir, { recursive: true, withFileTypes: true }).flatMap((entry) => (entry.isFile() ? [relative(dir, join(entry.parentPath, entry.name))] : []));
    assert.deepEqual([...old, ...onDisk.filter((name) => !files.has(name))], [], 'eski ya da fazla dosya var. Çöz: pnpm marka');
  });
