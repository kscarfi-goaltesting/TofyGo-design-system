// Benim değişikliğimin gzip farkı: aynı ağaç, yalnızca LessonProgress'in eski ve yeni kaynağıyla. `pnpm size` değildir.
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { gzipSync } from 'node:zlib';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
const root = '/home/user/tofygo-design-system/';
const { build, transform } = createRequire(`${root}apps/kitap/package.json`)('esbuild');
const old = (path) => execFileSync('git', ['-C', root, 'show', `HEAD:${path}`], { encoding: 'utf8' });
const tsx = 'packages/react/src/LessonProgress/LessonProgress.tsx', css = 'packages/react/src/LessonProgress/LessonProgress.css';
const js = async (before) => {
  const { outputFiles } = await build({
    entryPoints: [`${root}packages/react/src/index.ts`], bundle: true, minify: true, format: 'esm', target: 'es2022', write: false, outdir: 'x', jsx: 'automatic', legalComments: 'none',
    external: ['react', 'react-dom', 'react/jsx-runtime', '@tofygo/*'], loader: { '.css': 'empty', '.svg': 'empty', '.woff2': 'empty' },
    plugins: before ? [{ name: 'eski', setup: (b) => b.onLoad({ filter: /LessonProgress\/LessonProgress\.tsx$/ }, () => ({ contents: old(tsx), loader: 'tsx' })) }] : [],
  });
  return gzipSync(outputFiles.find(({ path }) => path.endsWith('.js')).contents).length;
};
const sheet = async (before) => {
  const all = readdirSync(`${root}packages/react/src`).map((name) => `packages/react/src/${name}/${name}.css`).filter((path) => existsSync(root + path)).map((path) => (before && path === css ? old(path) : readFileSync(root + path, 'utf8'))).join('\n');
  return gzipSync((await transform(all, { loader: 'css', minify: true })).code).length;
};
const [a, b, c, d] = [await js(true), await js(false), await sheet(true), await sheet(false)];
console.log(`JS ${a} -> ${b} (${b - a > 0 ? '+' : ''}${b - a} bayt gzip), CSS ${c} -> ${d} (${d - c > 0 ? '+' : ''}${d - c} bayt gzip)`);
