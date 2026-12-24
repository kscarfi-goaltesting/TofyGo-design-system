import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { packageNames, release, root, tarball, version, type PackageName } from './lib/site.ts';

/**
 * Paketleri kurulabilir dosyaya çevirir: `node scripts/pack.ts [--out klasör] [--base adres]`. Önce `pnpm build`.
 * Kayıt deposu olmadığı için paketler birbirini adresle bulur: `"@tofygo/core": "<adres>/tofygo-core-1.0.0.tgz"`.
 */
export function packAll(out: string, base: string): Record<PackageName, number> {
  mkdirSync(out, { recursive: true });
  const sizes = {} as Record<PackageName, number>;
  for (const name of packageNames) {
    const dir = resolve(root, 'packages', name);
    const { publishConfig, version: own } = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')) as { publishConfig?: { exports?: unknown }; version: string };
    if (own !== version) throw new Error(`packages/${name} sürümü ${own}, docs/yayin.json ${version}`);
    if (publishConfig?.exports && !existsSync(join(dir, 'dist'))) throw new Error(`packages/${name}/dist yok. Önce: pnpm build`);
    execFileSync('pnpm', ['pack', '--pack-destination', out], { cwd: dir, stdio: 'pipe' });
    const file = join(out, tarball(name));
    const temp = mkdtempSync(join(tmpdir(), 'tofygo-paket-'));
    try {
      execFileSync('tar', ['-xzf', file, '-C', temp]);
      const manifest = join(temp, 'package/package.json');
      const json = JSON.parse(readFileSync(manifest, 'utf8')) as Record<string, unknown> & { dependencies?: Record<string, string> };
      for (const other of packageNames) if (json.dependencies?.[`@tofygo/${other}`]) json.dependencies[`@tofygo/${other}`] = `${base}/${tarball(other)}`;
      delete json.devDependencies;
      delete json.scripts;
      writeFileSync(manifest, `${JSON.stringify(json, null, 2)}\n`);
      // Aynı içerik hep aynı dosyayı verir: kilit dosyasındaki özet boşuna değişmez.
      execFileSync('sh', ['-c', 'tar --sort=name --mtime="2026-01-01 00:00Z" --owner=0 --group=0 --numeric-owner -cf - package | gzip -n -9 > "$0"', file], { cwd: temp });
    } finally {
      rmSync(temp, { recursive: true, force: true });
    }
    sizes[name] = statSync(file).size;
  }
  return sizes;
}

if (import.meta.main) {
  const value = (flag: string) => (process.argv.includes(flag) ? process.argv[process.argv.indexOf(flag) + 1] : undefined);
  const out = resolve(value('--out') ?? join(root, 'dist-paket'));
  for (const [name, bytes] of Object.entries(packAll(out, value('--base') ?? release))) console.log(`${tarball(name as PackageName)}  ${(bytes / 1024 / 1024).toFixed(2)} MB`);
}
