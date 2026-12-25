// Üretim ve paketleme: üretilen dosyalar güncel mi, uygulamaya yalnızca kullanılan ikon mu giriyor.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { build } from 'esbuild';
import { brandIds, defaultBrand, readBrand } from '../../brand/build/read.ts';
import { outputOf } from '../../brand/build/write.ts';
import { loadTokens } from '../../tokens/build/load.ts';
import { iconFiles } from '../build/generate.ts';
import { root } from '../build/lib/icons.ts';
import { packs } from './packs.ts';

for (const id of brandIds())
  test(`${id}: üretilen dosyalar kaynakla aynıdır`, async () => {
    const dir = outputOf(id, 'icons');
    const files = await iconFiles(readBrand(id), await loadTokens({ brand: id }));
    const onDisk = readdirSync(dir, { recursive: true, withFileTypes: true }).flatMap((e) => (e.isFile() ? [relative(dir, join(e.parentPath, e.name))] : []));
    const old = [...files].filter(([name, content]) => !existsSync(join(dir, name)) || readFileSync(join(dir, name), 'utf8') !== content).map(([name]) => name);
    assert.deepEqual([...old, ...onDisk.filter((name) => !files.has(name))], [], 'Çöz: pnpm marka');
  });

const generated = outputOf(defaultBrand, 'icons');

for (const { name: pack, dir, icons } of packs) {
  const listen = icons.find(([exported]) => exported === 'ListenIcon')![1];
  /** Markanın paketi aynı kod ile başka bir `generated` klasörüdür: uygulama böyle derlenir. */
  const bundle = async (contents: string) => {
    const { outputFiles } = await build({
      stdin: { contents, resolveDir: fileURLToPath(root), loader: 'ts' },
      bundle: true,
      minify: true,
      write: false,
      format: 'esm',
      plugins: [{ name: 'marka', setup: ({ onLoad }) => onLoad({ filter: /\.js$/ }, ({ path }) => (path.startsWith(generated) ? { contents: readFileSync(join(dir, relative(generated, path)), 'utf8') } : undefined)) }],
    });
    const code = outputFiles[0]!.text;
    return { code, gzip: gzipSync(code, { level: 9 }).length };
  };

  test(`${pack}: bir ikon alan uygulamaya yalnızca o ikon girer`, async () => {
    const one = await bundle(`import { ListenIcon } from '@ds/icons'; console.log(ListenIcon)`);
    assert.ok(one.code.includes(listen.paths[0]!.d));
    assert.equal(one.code.match(/grid:/g)?.length, 1);
    assert.ok(!/duration|childAllowed|tags/.test(one.code), 'hareket ya da meta karışmış');
    assert.ok(one.gzip < 1024, `${one.gzip} bayt`);
    const direct = await bundle(`import { ListenIcon } from '@ds/icons/icons/Listen'; console.log(ListenIcon)`);
    // Kısaltılan değişkenin adı değişebilir, kodun uzunluğu değişmez.
    assert.equal(direct.code.length, one.code.length);
  });

  test(`${pack}: hareket verisi istenince gelir ve küçüktür; meta çizim taşımaz`, async () => {
    const motion = await bundle(`import { motionFor, ListenIcon } from '@ds/icons'; console.log(motionFor(ListenIcon))`);
    assert.equal(motion.code.match(/grid:/g)?.length, 1);
    assert.ok(motion.gzip < 2048, `${motion.gzip} bayt`);
    const meta = await bundle(`import { iconMeta } from '@ds/icons/meta'; console.log(iconMeta)`);
    assert.ok(!/paths:|grid:/.test(meta.code));
  });
}
