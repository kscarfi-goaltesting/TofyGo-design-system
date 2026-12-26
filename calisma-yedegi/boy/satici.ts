import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { build, type Plugin } from "/home/user/tofygo-design-system/packages/react/node_modules/esbuild/lib/main.js";

/**
 * Paketin boyu, uygulamanın göreceği hâliyle: derlenmiş dosyalar esbuild ile küçültülür, gzip 9 ile sıkıştırılır.
 * React, ekrana gelince yüklenen parçalar (karakter, çizimler) ve öbür dillerin ek font dosyaları sayılmaz.
 * Bütçe aşılırsa betik düşer.
 */
const packages = resolve('/home/user/tofygo-design-system/packages/react/build', '../..');
const root = resolve(packages, '..');
const kb = (bytes: number) => Math.round(bytes / 102.4) / 10;
const gzip = (bytes: Uint8Array | string) => gzipSync(bytes, { level: 9 }).length;

type Target = string | { [condition: string]: Target };
const pick = (target: Target): string => typeof target === 'string' ? target : pick((target.default ?? target.import) as Target);

/** `@ds/…` adını, paket kurulunca çözüleceği dosyaya götürür: `publishConfig.exports`. */
const published: Plugin = {
  name: 'yayin',
  setup(api) {
    api.onResolve({ filter: /^@ds\// }, ({ path }) => {
      const [, name = '', ...rest] = path.split('/');
      const dir = join(packages, name === 'ui' ? 'react' : name);
      const json = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')) as { exports: Record<string, Target>; publishConfig?: { exports?: Record<string, Target> } };
      const target = (json.publishConfig?.exports ?? json.exports)[rest.length ? `./${rest.join('/')}` : '.'];
      if (!target) throw new Error(`${path} pakette yok`);
      const file = join(dir, pick(target));
      if (!existsSync(file)) throw new Error(`${file} yok. Önce: pnpm build`);
      return { path: file, sideEffects: false };
    });
  },
};

/** İlk yüklenen dosyaların toplamı. */
async function measure(contents: string): Promise<number> {
  const { metafile, outputFiles } = await build({
    stdin: { contents, resolveDir: root, loader: 'tsx' },
    bundle: true, minify: true, splitting: true, write: false, metafile: true,
    format: 'esm', platform: 'browser', target: 'es2022', jsx: 'automatic', outdir: '/', absWorkingDir: '/',
    external: ['react', 'react-dom', 'react/jsx-runtime', 'react-dom/client'],
    define: { 'process.env.NODE_ENV': '"production"' },
    plugins: [published], logLevel: 'silent',
  });
  const entry = Object.entries(metafile.outputs).find(([, output]) => output.entryPoint === '<stdin>')?.[0];
  const first = new Set<string>();
  const visit = (file: string | undefined) => {
    if (!file || first.has(file)) return;
    first.add(file);
    for (const { path, kind, external } of metafile.outputs[file]?.imports ?? []) if (kind === 'import-statement' && !external) visit(path);
  };
  visit(entry);
  return outputFiles.filter(({ path }) => first.has(path.replace(/^\//, ''))).reduce((sum, { contents: code }) => sum + gzip(code), 0);
}

export async function parts(contents: string) {
  const { metafile, outputFiles } = await build({
    stdin: { contents, resolveDir: root, loader: 'tsx' }, bundle: true, minify: true, splitting: true, write: false, metafile: true,
    format: 'esm', platform: 'browser', target: 'es2022', jsx: 'automatic', outdir: '/', absWorkingDir: '/',
    external: ['react', 'react-dom', 'react/jsx-runtime', 'react-dom/client'], define: { 'process.env.NODE_ENV': '"production"' }, plugins: [published], logLevel: 'silent',
  });
  const entry = Object.entries(metafile.outputs).find(([, output]) => output.entryPoint === '<stdin>')![0];
  const first = new Set<string>();
  const visit = (file: string | undefined) => { if (!file || first.has(file)) return; first.add(file); for (const { path, kind, external } of metafile.outputs[file]?.imports ?? []) if (kind === 'import-statement' && !external) visit(path); };
  visit(entry);
  const own: Record<string, number> = {};
  for (const file of first) for (const [name, { bytesInOutput }] of Object.entries(metafile.outputs[file]!.inputs)) own[name.replace(/^.*tofygo-design-system\//, '')] = (own[name] ?? 0) + bytesInOutput;
  const gz = outputFiles.filter(({ path }) => first.has(path.replace(/^\//, ''))).reduce((sum, { contents: code }) => sum + gzip(code), 0);
  return { own, gz };
}
const { own, gz } = await parts(`export * from '@ds/react'`);
console.log('gzip', gz, 'KB', (gz / 1024).toFixed(2), 'ham', Object.values(own).reduce((a, b) => a + b, 0));
const groups: Record<string, number> = {};
for (const [name, size] of Object.entries(own)) { const g = /vendor\/([^/]+(?:\/[^/]+)?)/.exec(name)?.[1] ?? name.split('/').slice(0, 2).join('/'); groups[g] = (groups[g] ?? 0) + size; }
console.log(Object.entries(groups).sort(([, a], [, b]) => b - a).slice(0, 14).map(([n, s]) => `${s} ${n}`).join('\n'));

console.log(Object.entries(own).filter(([n]) => n.includes('vendor')).sort(([, a], [, b]) => b - a).slice(0, 75).map(([n, s]) => `${s} ${n.replace('packages/react/dist/vendor/', '')}`).join('\n'));
