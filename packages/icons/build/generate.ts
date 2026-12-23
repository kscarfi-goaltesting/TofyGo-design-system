// Kaynaklardan src/icons, src/index.ts, src/meta.ts ve svg/ klasörünü üretir.
// node build/generate.ts          yazar
// node build/generate.ts --check  yazmaz; dosyalar kaynakla aynı değilse hata verir
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import type { IconPath } from '../src/types.ts';
import { buildAll, exportNameOf, pascal, readManifest, root, type BuiltIcon, type Manifest } from './lib/icons.ts';
import { liveSvg, staticSvg } from './lib/svg.ts';

const header = '// Üretilen dosya; elle değiştirme. Kaynak: source/icons.json, komut: pnpm icons:build\n';
const q = (s: string) => `'${s.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`;

const pathLine = (p: IconPath) =>
  `    { d: ${q(p.d)}${p.evenOdd ? ', evenOdd: true' : ''}${p.part ? `, part: ${q(p.part)}` : ''}${p.tone ? `, tone: ${q(p.tone)}` : ''} },\n`;

function iconModule({ entry, data }: BuiltIcon): string {
  const twin = entry.sameAs;
  const paths = twin ? `  paths: ${exportNameOf(twin)}.paths,\n` : `  paths: [\n${data.paths.map(pathLine).join('')}  ],\n`;
  return (
    header +
    `import type { IconData } from '../types.ts';\n` +
    (twin ? `import { ${exportNameOf(twin)} } from './${pascal(twin)}.ts';\n` : '') +
    `\nexport const ${exportNameOf(entry.name)}: IconData = {\n  name: ${q(entry.name)},\n  grid: ${data.grid},\n${paths}` +
    (data.motion ? `  motion: ${q(data.motion)},\n` : '') +
    '};\n'
  );
}

const indexModule = (icons: readonly BuiltIcon[]) =>
  header +
  `export type {\n  IconData,\n  IconMotion,\n  IconMotionEasing,\n  IconMotionKeyframe,\n  IconMotionName,\n  IconMotionProperty,\n  IconMotionTrack,\n  IconPath,\n} from './types.ts';\n` +
  `export { iconEasings, iconMotions, motionFor } from './motion.ts';\nexport type { ResolvedIconMotion } from './motion.ts';\n\n` +
  icons.map(({ entry }) => `export { ${exportNameOf(entry.name)} } from './icons/${pascal(entry.name)}.ts';\n`).join('');

function metaModule({ categories }: Manifest, icons: readonly BuiltIcon[]): string {
  const list = (a: readonly string[]) => `[${a.map(q).join(', ')}]`;
  return (
    header +
    `// Arama, belge ve yapay zekâ içindir. İkon çizimlerini içermez; uygulama koduna girmesine gerek yoktur.\n` +
    `import type { IconMotionName } from './types.ts';\n\n` +
    `export type IconCategory =\n${categories.map((c) => `  | ${q(c.id)}`).join('\n')};\n\n` +
    `export interface IconMeta {\n  name: string;\n  /** Paketten alınan ad: \`import { ListenIcon } from '@tofygo/icons'\` */\n  exportName: string;\n` +
    `  source: 'tofygo' | 'solar' | 'new';\n  /** Solar'daki kimliği; \`new\` ikonda uyarlandığı çizim */\n  solarId?: string;\n  category: IconCategory;\n` +
    `  tags: { tr: readonly string[]; en: readonly string[] };\n  motion?: IconMotionName;\n  /** Çocuk ekranında kullanılabilir mi */\n  childAllowed: boolean;\n}\n\n` +
    `export const iconCategories: readonly { id: IconCategory; label: { tr: string; en: string } }[] = [\n` +
    categories.map((c) => `  { id: ${q(c.id)}, label: { tr: ${q(c.label.tr)}, en: ${q(c.label.en)} } },\n`).join('') +
    `];\n\nexport const iconMeta: readonly IconMeta[] = [\n` +
    icons
      .map(({ entry: e, basedOn }) => {
        const solarId = e.solarId ?? basedOn;
        return (
          `  { name: ${q(e.name)}, exportName: ${q(exportNameOf(e.name))}, source: ${q(e.source)}, ` +
          (solarId ? `solarId: ${q(solarId)}, ` : '') +
          `category: ${q(e.category)}, tags: { tr: ${list(e.tags.tr)}, en: ${list(e.tags.en)} }, ` +
          (e.motion ? `motion: ${q(e.motion)}, ` : '') +
          `childAllowed: ${e.childAllowed} },\n`
        );
      })
      .join('') +
    '];\n'
  );
}

/** Üretilecek bütün dosyalar: paket köküne göre yol ve içerik. */
export async function outputs(): Promise<Map<string, string>> {
  const manifest = readManifest();
  const icons = await buildAll(manifest);
  const files = new Map<string, string>();
  for (const icon of icons) {
    files.set(`src/icons/${pascal(icon.entry.name)}.ts`, iconModule(icon));
    files.set(`svg/${icon.entry.name}.svg`, staticSvg(icon.data));
    const live = liveSvg(icon.data);
    if (live) files.set(`svg/live/${icon.entry.name}.svg`, live);
  }
  files.set('src/index.ts', indexModule(icons));
  files.set('src/meta.ts', metaModule(manifest, icons));
  return files;
}

const generated = ['src/icons', 'svg', 'svg/live'];

/** Kaynakta karşılığı kalmamış üretilmiş dosyalar. */
export const stale = (files: ReadonlyMap<string, string>): string[] =>
  generated.flatMap((dir) =>
    readdirSync(new URL(`${dir}/`, root), { withFileTypes: true })
      .filter((f) => f.isFile() && /\.(ts|svg)$/.test(f.name) && !files.has(`${dir}/${f.name}`))
      .map((f) => `${dir}/${f.name}`),
  );

export async function write(): Promise<number> {
  for (const dir of generated) mkdirSync(new URL(`${dir}/`, root), { recursive: true });
  const files = await outputs();
  for (const name of stale(files)) rmSync(new URL(name, root));
  for (const [name, content] of files) writeFileSync(new URL(name, root), content);
  return files.size;
}

const read = (name: string) => {
  try {
    return readFileSync(new URL(name, root), 'utf8');
  } catch {
    return undefined;
  }
};

export async function differences(): Promise<string[]> {
  const files = await outputs();
  return [...[...files].filter(([name, content]) => read(name) !== content).map(([name]) => name), ...stale(files)];
}

if (import.meta.main) {
  if (process.argv.includes('--check')) {
    const diff = await differences();
    if (diff.length) {
      console.error(`Üretilen ${diff.length} dosya kaynakla aynı değil: ${diff.slice(0, 5).join(', ')}\nÇöz: pnpm icons:build`);
      process.exit(1);
    }
    console.log('Üretilen dosyalar kaynakla aynı.');
  } else console.log(`${await write()} dosya yazıldı.`);
}
