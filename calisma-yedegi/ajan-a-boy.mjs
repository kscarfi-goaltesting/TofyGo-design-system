// Değişen web dosyalarının küçültülmüş ve sıkıştırılmış boyu: önce ve sonra. `pnpm size` değildir, tahmindir.
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
const root = '/home/user/tofygo-design-system/';
const store = root + 'node_modules/.pnpm/';
const folder = readdirSync(store).find((n) => /^esbuild@/.test(n));
if (!folder) { console.log('esbuild yok'); process.exit(); }
const esbuild = createRequire(store + folder + '/node_modules/esbuild/package.json')('esbuild');
const files = ['ReportBars/ReportBars.tsx','ReportBars/ReportBars.css','ReportCard/ReportCard.css','SafeAreaScreen/SafeAreaScreen.tsx','SafeAreaScreen/SafeAreaScreen.css','Table/Table.tsx','Table/Table.css','internal/pinned.ts'].map((f) => 'packages/react/src/' + f);
const small = (text, file) => esbuild.transformSync(text, { loader: file.endsWith('css') ? 'css' : file.endsWith('x') ? 'tsx' : 'ts', minify: true, jsx: 'automatic' }).code;
for (const [name, kind] of [['js', /tsx?$/], ['css', /css$/]]) {
  const pick = files.filter((f) => kind.test(f));
  const before = pick.map((f) => small(execFileSync('git', ['show', 'HEAD:' + f], { cwd: root, encoding: 'utf8' }), f)).join('');
  const after = pick.map((f) => small(readFileSync(root + f, 'utf8'), f)).join('');
  const g = (t) => gzipSync(t, { level: 9 }).length;
  console.log(name, 'ham', before.length, '->', after.length, 'gzip', g(before), '->', g(after), 'fark', g(after) - g(before));
}
