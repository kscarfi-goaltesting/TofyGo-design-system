// Paket dosyalarının iki sözü (kararlar 0010 ve 0012).
//   node scripts/packages.ts             her package.json `"private": true` taşıyor: yanlışlıkla yayın olmaz
//   node scripts/packages.ts --exports   önce `pnpm build`. Dışa açılan her yolun dosyası var ve pakete giriyor
import { existsSync, globSync, readFileSync } from 'node:fs';
import { join, normalize } from 'node:path';
import { root } from './lib/site.ts';

type Paths = string | { [condition: string]: Paths };
interface Manifest { name: string; private?: boolean; files?: string[]; exports?: Record<string, Paths>; bin?: Record<string, string>; publishConfig?: { exports?: Record<string, Paths>; bin?: Record<string, string> } }

const leaves = (paths: Paths): string[] => (typeof paths === 'string' ? [paths] : Object.values(paths).flatMap(leaves));

/** `published`: paketin içine giren dosyalara bakılır, `files` dışında kalan yol kurulumda bulunamaz. */
export function missingPaths(dir: string, exports: Record<string, Paths>, files?: string[]): string[] {
  return Object.entries(exports).flatMap(([name, paths]) =>
    leaves(paths).flatMap((path) => {
      const found = path.includes('*') ? globSync(path.replace('*', '**/*'), { cwd: dir }).length > 0 : existsSync(join(dir, path));
      if (!found) return [`"${name}" → ${path} yok`];
      const own = normalize(path);
      const packed = !files || own === 'package.json' || files.some((file) => own === normalize(file) || own.startsWith(`${normalize(file)}/`));
      return packed ? [] : [`"${name}" → ${path} dosyası var ama "files" içinde değil, pakete girmiyor`];
    }),
  );
}

if (import.meta.main) {
  const manifests = ['package.json', ...globSync('{packages,apps}/*/package.json', { cwd: root })].map((file) => ({ file, dir: join(root, file, '..'), json: JSON.parse(readFileSync(join(root, file), 'utf8')) as Manifest }));
  const problems: string[] = [];
  let paths = 0;
  if (process.argv.includes('--exports')) {
    for (const { file, dir, json } of manifests) {
      const { exports = {}, bin = {}, files, publishConfig = {} } = json;
      const inside = { ...exports, ...bin };
      const outside = { ...(publishConfig.exports ?? exports), ...(publishConfig.bin ?? bin) };
      paths += leaves(inside).length + leaves(outside).length;
      for (const problem of new Set([...missingPaths(dir, inside), ...missingPaths(dir, outside, files)])) problems.push(`${file}: ${problem}`);
    }
  } else for (const { file, json } of manifests) if (json.private !== true) problems.push(`${file}: "private": true yok, paket yanlışlıkla yayınlanabilir`);
  for (const problem of problems) console.log(`✗ ${problem}`);
  if (!problems.length) console.log(paths ? `${paths} yolun hepsi yerinde ve pakete giriyor.` : `${manifests.length} package.json dosyasının hepsi özel.`);
  process.exitCode = problems.length ? 1 : 0;
}
