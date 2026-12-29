import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { gzipSync } from 'node:zlib';
import { build, type Plugin } from 'esbuild';

/**
 * Paketin boyu, uygulamanın göreceği hâliyle: derlenmiş dosyalar esbuild ile küçültülür, gzip 9 ile sıkıştırılır.
 * React, ekrana gelince yüklenen parçalar (karakter, çizimler) ve öbür dillerin ek font dosyaları sayılmaz.
 * Bütçe aşılırsa betik düşer.
 */
const packages = resolve(dirname(new URL(import.meta.url).pathname), '../..');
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

const matrix = JSON.parse(readFileSync(join(root, 'docs/bilesen-matrisi.json'), 'utf8')) as { components: { name: string; web: boolean }[] };
const names = matrix.components.filter(({ web }) => web).map(({ name }) => name === 'Toast' ? 'ToastProvider' : name);
const components: Record<string, number> = {};
for (let at = 0; at < names.length; at += 8) {
  await Promise.all(names.slice(at, at + 8).map(async (name) => {
    components[name === 'ToastProvider' ? 'Toast' : name] = await measure(`export { ${name} } from '@ds/react'`);
  }));
}
const tokens = readFileSync(join(packages, 'tokens/dist/tokens.css'), 'utf8');
const styles = readFileSync(join(packages, 'react/dist/styles.css'), 'utf8');
const fonts = [...readFileSync(join(packages, 'art/generated/assets/font/fonts.css'), 'utf8').matchAll(/url\(['"]?\.?\/?([^'")]+\.woff2)/g)].filter(([, file]) => !file?.endsWith('-ext.woff2')).map(([, file]) => readFileSync(join(packages, 'art/generated/assets/font', file ?? '')).length);

/** İki toplam bileşen sayısıyla büyür, bileşen başına pay büyümez: docs/decisions/0018. */
const perComponent = (share: number) => Math.round(share * names.length * 10) / 10;

/** Sınırlar: docs/decisions/0004, 0018 ve docs/BRIEF.md, KB. */
const totals = [
  { id: 'button', what: 'Yalnızca Button', bytes: components.Button ?? Infinity, limit: 6 },
  { id: 'icon', what: 'Tek ikon', bytes: await measure(`export { ListenIcon } from '@ds/icons'`), limit: 1 },
  { id: 'question', what: 'Soru ekranının tamamı', bytes: await measure(`import { AppProvider } from '@ds/react'; import { Question } from './apps/docs/src/screens/Question/Question.tsx'; export { AppProvider, Question }`), limit: 55 },
  { id: 'library', what: 'Kütüphanenin tamamı', bytes: await measure(`export * from '@ds/react'`), limit: perComponent(1.65) },
  { id: 'player', what: 'Karakterin oynatıcısı, karakter ekrana gelince', bytes: await measure(`export { default } from './packages/react/dist/vendor/lottie-web/build/player/lottie_light.js'`), limit: 50 },
  { id: 'moments', what: 'Anların oynatıcısı: ses ve titreşim, müzik ayrı', bytes: await measure(`export { createPlayer } from '@ds/player'`), limit: 4 },
  { id: 'tokens', what: 'Token CSS dosyası', bytes: gzip(tokens), limit: 15 },
  { id: 'styles', what: 'Bütün bileşenlerin stilleri, tokenlar dahil', bytes: gzip(styles), limit: perComponent(0.477) },
  { id: 'fonts', what: 'Fontlar: İngilizce ve Türkçe için inen üç dosya', bytes: fonts.reduce((sum, size) => sum + size, 0), limit: 55 },
];

for (const { what, bytes, limit } of totals) console.log(`${bytes / 1024 > limit ? 'AŞTI' : 'tamam'}  ${what}: ${kb(bytes)} KB (sınır ${limit})`);
const heaviest = Object.entries(components).sort(([, a], [, b]) => b - a);
console.log(`En ağır bileşenler: ${heaviest.slice(0, 8).map(([name, bytes]) => `${name} ${kb(bytes)}`).join(', ')}`);
const table = join(root, 'docs/boyutlar.json');
const known = existsSync(table) ? (JSON.parse(readFileSync(table, 'utf8')) as { totals: Record<string, { kb: number }>; components: Record<string, number> }) : undefined;
/** Aynı dosya her işlemcide birkaç bayt farklı sıkışır. Yazılı boy, ölçü ondan 0,1 KB ayrılınca değişir; sınıra her zaman ölçünün kendisi bakar. */
const settled = (bytes: number, written?: number) => (written !== undefined && Math.abs(bytes / 1024 - written) < 0.1 ? written : kb(bytes));
writeFileSync(table, `${JSON.stringify({
  totals: Object.fromEntries(totals.map(({ id, bytes, limit }) => [id, { kb: settled(bytes, known?.totals[id]?.kb), limit }])),
  components: Object.fromEntries(Object.keys(components).sort().map((name) => [name, settled(components[name] ?? 0, known?.components[name])])),
}, null, 1)}\n`);
if (totals.some(({ bytes, limit }) => bytes / 1024 > limit)) process.exit(1);
