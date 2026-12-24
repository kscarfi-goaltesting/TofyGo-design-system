// Üretim ve paketleme: üretilen dosyalar güncel mi, uygulamaya yalnızca kullanılan ikon mu giriyor.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { build } from 'esbuild';
import { differences } from '../build/generate.ts';
import { root } from '../build/lib/icons.ts';
import { ListenIcon } from '../src/index.ts';

const bundle = async (contents: string) => {
  const { outputFiles } = await build({
    stdin: { contents, resolveDir: fileURLToPath(root), loader: 'ts' },
    bundle: true,
    minify: true,
    write: false,
    format: 'esm',
  });
  const code = outputFiles[0]!.text;
  return { code, gzip: gzipSync(code, { level: 9 }).length };
};

test('üretilen dosyalar kaynakla aynıdır', async () => {
  assert.deepEqual(await differences(), []);
});

test('bir ikon alan uygulamaya yalnızca o ikon girer', async () => {
  const one = await bundle(`import { ListenIcon } from '@tofygo/icons'; console.log(ListenIcon)`);
  assert.ok(one.code.includes(ListenIcon.paths[0]!.d));
  assert.equal(one.code.match(/grid:/g)?.length, 1);
  assert.ok(!/duration|childAllowed|tags/.test(one.code), 'hareket ya da meta karışmış');
  assert.ok(one.gzip < 1024, `${one.gzip} bayt`);
  const direct = await bundle(`import { ListenIcon } from '@tofygo/icons/icons/Listen'; console.log(ListenIcon)`);
  assert.equal(direct.gzip, one.gzip);
});

test('hareket verisi istenince gelir ve küçüktür; meta çizim taşımaz', async () => {
  const motion = await bundle(`import { motionFor, ListenIcon } from '@tofygo/icons'; console.log(motionFor(ListenIcon))`);
  assert.equal(motion.code.match(/grid:/g)?.length, 1);
  assert.ok(motion.gzip < 2048, `${motion.gzip} bayt`);
  const meta = await bundle(`import { iconMeta } from '@tofygo/icons/meta'; console.log(iconMeta)`);
  assert.ok(!/paths:|grid:/.test(meta.code));
});
