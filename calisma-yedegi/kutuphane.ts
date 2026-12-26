// Kütüphanenin tamamını ölçer: bayt ve kaynak başına pay.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { createRequire } from 'node:module';
const root = '/home/user/tofygo-design-system';
const { build } = createRequire(`${root}/packages/react/package.json`)('esbuild');
const pick = (t: any): string => (typeof t === 'string' ? t : pick(t.default ?? t.import));
const published = { name: 'yayin', setup(api: any) { api.onResolve({ filter: /^@tofygo\// }, ({ path }: any) => {
  const [, name = '', ...rest] = path.split('/'); const dir = join(root, 'packages', name); const json = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
  const file = join(dir, pick((json.publishConfig?.exports ?? json.exports)[rest.length ? `./${rest.join('/')}` : '.'])); if (!existsSync(file)) throw new Error(file); return { path: file, sideEffects: false }; }); } };
const { metafile, outputFiles } = await build({ stdin: { contents: `export * from '@tofygo/react'`, resolveDir: root, loader: 'tsx' }, bundle: true, minify: true, splitting: true, write: false, metafile: true, format: 'esm', platform: 'browser', target: 'es2022', jsx: 'automatic', outdir: '/', absWorkingDir: '/', external: ['react', 'react-dom', 'react/jsx-runtime', 'react-dom/client'], define: { 'process.env.NODE_ENV': '"production"' }, plugins: [published], logLevel: 'silent' });
const entry = Object.entries(metafile.outputs).find(([, o]: any) => o.entryPoint === '<stdin>')![0];
const first = new Set<string>(); const visit = (f: string) => { if (first.has(f)) return; first.add(f); for (const { path, kind, external } of (metafile.outputs[f] as any)?.imports ?? []) if (kind === 'import-statement' && !external) visit(path); }; visit(entry);
const files = outputFiles.filter((o: any) => first.has(o.path.replace(/^\//, '')));
console.log('bayt', files.reduce((s: number, o: any) => s + gzipSync(o.contents, { level: 9 }).length, 0), 'sınır', 190 * 1024, files.map((o: any) => [o.path, gzipSync(o.contents, { level: 9 }).length].join(':')).join(' ').slice(0, 300));
const inputs: Record<string, number> = {}; for (const f of first) for (const [i, { bytesInOutput }] of Object.entries((metafile.outputs[f] as any).inputs) as any) inputs[i] = (inputs[i] ?? 0) + bytesInOutput;
const n = Number(process.argv[2] ?? 30); for (const [i, b] of Object.entries(inputs).sort((a, b) => b[1] - a[1]).slice(0, n)) console.log(b, i.replace('home/user/tofygo-design-system/', ''));
