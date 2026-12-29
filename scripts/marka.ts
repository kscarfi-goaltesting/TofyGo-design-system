// Markanın üretilen yarısını yazar, sonra ortak listeleri ve ses dalgalarını tazeler. Marka adı ve ayar ilk adıma, ad son adıma da gider.
//   pnpm marka                 bütün markalar
//   pnpm marka acme            yalnızca bir marka
//   pnpm marka acme --notlar   bilerek boş bırakılmış olabilecek parçaları da söyler
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const args = process.argv.slice(2);
for (const step of [['packages/brand/build/cli.ts', ...args], ['scripts/index.ts'], ['scripts/peaks.ts', ...args.filter((arg) => !arg.startsWith('--'))]]) {
  const { status } = spawnSync(process.execPath, step, { cwd: root, stdio: 'inherit' });
  if (status !== 0) process.exit(status ?? 1);
}
