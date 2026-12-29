import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, globSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { brandsDir } from '../packages/brand/build/read.ts';
import { brandedWith } from '../packages/brand/src/branded.ts';
import { buildStyles } from '../packages/react/build/css.ts';
import { brandOf, defaultBrand, packageNames, release, root, tarball, version, type PackageName } from './lib/site.ts';

/** Markadan üretilen klasör. Başka bir markanın paketinde yalnızca bu klasör değişir, derlenmiş kod aynı kalır. */
const made: Partial<Record<PackageName, 'dist' | 'generated'>> = { tokens: 'dist', brand: 'generated', art: 'generated', motion: 'generated', player: 'generated', icons: 'generated' };
/** Adların çevrildiği dosyalar. Çizim, ses ve font olduğu gibi kalır. */
const text = /\.(?:[cm]?js|[cm]?ts|css|json|md|txt)$/;

/**
 * Paketleri kurulabilir dosyaya çevirir: `node scripts/pack.ts [--brand ad] [--out klasör] [--base adres]`. Önce `pnpm build`.
 * Depodaki tarafsız adlar burada markanın adına döner: `@ds/react` → `@acme/react`, `--ds-…` → `--ac-…`.
 * Kayıt deposu olmadığı için paketler birbirini adresle bulur: `"@acme/core": "<adres>/acme-core-1.0.0.tgz"`.
 * MCP sunucusunun anlattığı kurallar varsayılan markanın belgesinden gelir: başka markanın paketleri arasında yer almaz.
 */
export async function packAll(out: string, base: string, brandId?: string): Promise<Partial<Record<PackageName, number>>> {
  mkdirSync(out, { recursive: true });
  const brand = brandOf(brandId);
  const own = brand.id === defaultBrand.id;
  const named = brandedWith(brand);
  /** Marka klasörü depo dışında da durabilir (`DS_BRANDS`). */
  const folderOf = join(own ? join(root, 'brands') : brandsDir, brand.id);
  const generated = (name: PackageName) => join(folderOf, 'dist', name);
  if (!own && !existsSync(generated('tokens'))) throw new Error(`${folderOf}/dist yok. Önce: pnpm marka ${brand.id}`);
  const sizes: Partial<Record<PackageName, number>> = {};
  for (const name of packageNames) {
    if (!own && name === 'mcp-server') continue;
    const dir = resolve(root, 'packages', name);
    const { publishConfig, version: written } = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')) as { publishConfig?: { exports?: unknown }; version: string };
    if (written !== version) throw new Error(`packages/${name} sürümü ${written}, docs/yayin.json ${version}`);
    if (publishConfig?.exports && !existsSync(join(dir, 'dist'))) throw new Error(`packages/${name}/dist yok. Önce: pnpm build`);
    const temp = mkdtempSync(join(tmpdir(), 'paket-'));
    try {
      execFileSync('pnpm', ['pack', '--pack-destination', temp], { cwd: dir, stdio: 'pipe' });
      execFileSync('tar', ['-xzf', join(temp, `ds-${name}-${version}.tgz`), '-C', temp]);
      const inside = join(temp, 'package');
      const folder = made[name];
      if (!own && folder) {
        rmSync(join(inside, folder), { recursive: true });
        cpSync(generated(name), join(inside, folder), { recursive: true });
      }
      // pnpm kökteki LICENSE dosyasını her pakete koyar. O metin varsayılan markanındır: başka marka kendininkini taşır, yoksa hiç taşımaz.
      if (!own) {
        rmSync(join(inside, 'LICENSE'), { force: true });
        if (existsSync(join(folderOf, 'LICENSE'))) cpSync(join(folderOf, 'LICENSE'), join(inside, 'LICENSE'));
      }
      // Ham değerler markanın klasöründedir. Kaynağı da isteyen onu ortak kaynağın yanında bulur.
      if (name === 'tokens') cpSync(join(folderOf, 'tokens'), join(inside, 'tokens/brand'), { recursive: true });
      if (!own && name === 'react') writeFileSync(join(inside, 'dist/styles.css'), await buildStyles(join(generated('tokens'), 'tokens.css')));
      const manifest = join(inside, 'package.json');
      const json = JSON.parse(readFileSync(manifest, 'utf8')) as Record<string, unknown> & { dependencies?: Record<string, string>; bin?: Record<string, string> };
      for (const other of packageNames) if (json.dependencies?.[`@ds/${other}`]) json.dependencies[`@ds/${other}`] = `${base}/${tarball(other, brand)}`;
      if (json.bin) json.bin = Object.fromEntries(Object.entries(json.bin).map(([command, file]) => [command.replace(/^ds-/, `${brand.id}-`), file]));
      delete json.devDependencies;
      delete json.scripts;
      writeFileSync(manifest, `${JSON.stringify(json, null, 2)}\n`);
      for (const path of globSync('**/*', { cwd: inside })) {
        if (!text.test(path)) continue;
        const before = readFileSync(join(inside, path), 'utf8');
        const after = named(before);
        const [left] = after.match(/.{0,40}(?:--|(?<![\w-]))ds-.{0,40}/) ?? [];
        if (left) throw new Error(`${name}/${path}: depodaki ad pakette kaldı: ${left}`);
        if (after !== before) writeFileSync(join(inside, path), after);
      }
      // Aynı içerik hep aynı dosyayı verir: kilit dosyasındaki özet boşuna değişmez.
      const file = join(out, tarball(name, brand));
      execFileSync('sh', ['-c', 'tar --sort=name --mtime="2026-01-01 00:00Z" --owner=0 --group=0 --numeric-owner -cf - package | gzip -n -9 > "$0"', file], { cwd: temp });
      sizes[name] = statSync(file).size;
    } finally {
      rmSync(temp, { recursive: true, force: true });
    }
  }
  return sizes;
}

if (import.meta.main) {
  const value = (flag: string) => (process.argv.includes(flag) ? process.argv[process.argv.indexOf(flag) + 1] : undefined);
  const brand = value('--brand');
  const out = resolve(value('--out') ?? join(root, 'dist-paket'));
  for (const [name, bytes] of Object.entries(await packAll(out, value('--base') ?? release, brand))) console.log(`${tarball(name as PackageName, brandOf(brand))}  ${(bytes / 1024 / 1024).toFixed(2)} MB`);
}
