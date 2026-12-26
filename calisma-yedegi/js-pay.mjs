import { createRequire } from 'node:module'; import { readFileSync, existsSync } from 'node:fs'; import { join } from 'node:path'; import { gzipSync } from 'node:zlib';
const root = '/home/user/tofygo-design-system'; const packages = root + '/packages';
const { build } = createRequire(root + '/packages/react/build/size.ts')('esbuild');
const pick = (t) => typeof t === 'string' ? t : pick(t.default ?? t.import);
const published = { name: 'y', setup(api) { api.onResolve({ filter: /^@tofygo\// }, ({ path }) => { const [, name, ...rest] = path.split('/'); const dir = join(packages, name === 'ui' ? 'react' : name); const j = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')); return { path: join(dir, pick((j.publishConfig?.exports ?? j.exports)[rest.length ? './' + rest.join('/') : '.'])), sideEffects: false }; }); } };
const { metafile, outputFiles } = await build({ stdin: { contents: `export * from '@tofygo/react'`, resolveDir: root, loader: 'tsx' }, bundle: true, minify: true, splitting: true, write: false, metafile: true, format: 'esm', platform: 'browser', target: 'es2022', jsx: 'automatic', outdir: '/', absWorkingDir: '/', external: ['react', 'react-dom', 'react/jsx-runtime', 'react-dom/client'], define: { 'process.env.NODE_ENV': '"production"' }, plugins: [published], logLevel: 'silent' });
const outs = Object.entries(metafile.outputs); const entry = outs.find(([, o]) => o.entryPoint === '<stdin>')[0];
const first = new Set(); const visit = (f) => { if (!f || first.has(f)) return; first.add(f); for (const i of metafile.outputs[f]?.imports ?? []) if (i.kind === 'import-statement' && !i.external) visit(i.path); }; visit(entry);
const groups = {};
for (const f of first) for (const [i, { bytesInOutput }] of Object.entries(metafile.outputs[f].inputs)) { const k = i.replace(/^.*packages\//, '').replace(/^(react\/dist\/vendor\/(?:@[^/]+\/)?[^/]+).*/, '$1').replace(/^(core\/dist\/[^/]+).*/, '$1'); groups[k] = (groups[k] ?? 0) + bytesInOutput; }
const rows = Object.entries(groups).sort((a, b) => b[1] - a[1]); console.log('ham', rows.reduce((s, r) => s + r[1], 0)); for (const [k, v] of rows.slice(0, 40)) console.log(String(v).padStart(7), k);
const text = [...first].map((f) => outputFiles.find((o) => o.path.replace(/^\//, '') === f)?.text ?? '').join('');
console.log('gzip', gzipSync(text, { level: 9 }).length, 'uyarı metinleri', [...text.matchAll(/`[^`]*(?:kullanılmaz|gerekir|olmalı|verilmedi|yok|sığmaz|çizilmedi|çizildi)[^`]*`|"[^"]*(?:kullanılmaz|gerekir|olmalı|verilmedi|çizilmedi|çizildi)[^"]*"/g)].reduce((s, m) => s + m[0].length, 0));
