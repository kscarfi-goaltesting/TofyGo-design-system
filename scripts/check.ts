// Bir bileşenin bütün denetimi, tek komut:
//   node scripts/check.ts Button Card            iki platform, bütün adımlar
//   node scripts/check.ts Button --only types,web    yalnızca bu adımlar: types, raw, docs, web, native, audit, audit-native
// Storybook açık değilse (6006, 6007) önizleme bu koşu için derlenir. Ağır adımlar sıraya girer, aynı anda en fazla üçü koşar.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { checkAddress, checkDocs, checkGuide, checkOldNames, checkPaths, checkScreens } from './lib/docs-check.ts';
import { pick, root, type Component } from './lib/components.ts';
import { previewOf } from './lib/preview.ts';
import { rawValues } from './lib/raw-values.ts';
import { writeIndexes } from './index.ts';

const { values, positionals } = parseArgs({ allowPositionals: true, options: { only: { type: 'string' } } });
const targets = pick(positionals);
const steps = values.only?.split(',');
const names = targets.map((c) => c.name);
const wants = (step: string) => !steps || steps.includes(step);
const cache = '/tmp/ds-cache';
mkdirSync(cache, { recursive: true });

interface Result { step: string; problems: string[]; note?: string }

const run = (command: string, args: string[], cwd = root): Promise<{ code: number; output: string }> =>
  new Promise((resolve) => {
    const child = spawn(`${root}scripts/slot.sh`, [command, ...args], { cwd, env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1' } });
    let output = '';
    child.stdout.on('data', (data: Buffer) => (output += data));
    child.stderr.on('data', (data: Buffer) => (output += data));
    child.on('close', (code) => resolve({ code: code ?? 1, output }));
  });
const mine = (text: string) => names.some((name) => text.includes(`/${name}/`) || text.includes(`/${name}.`));
const tail = (text: string, lines: number) => text.trim().split('\n').slice(-lines);

/** Dosyalar yerinde mi? Eksik bileşen dışa aktarılmaz. */
function files(c: Component): string[] {
  const missing: string[] = [];
  const need = (path: string) => existsSync(root + path) || missing.push(`${path} yok`);
  if (c.web) for (const file of [`${c.name}.tsx`, `${c.name}.test.tsx`]) need(`packages/react/src/${c.name}/${file}`);
  if (c.native) for (const file of [`${c.name}.tsx`, `${c.name}.test.tsx`]) need(`packages/react-native/src/${c.name}/${file}`);
  const docs = `apps/docs/src/components/${c.name}/${c.name}`;
  const suffix = c.web && c.native ? '' : c.web ? '.web' : '.native';
  for (const file of [`${suffix}.stories.tsx`, '.doc.ts', `${suffix}.rules.tsx`, `${suffix}.example.tsx`]) need(docs + file);
  return missing;
}

/** Dört projenin tip denetimi. Yalnızca bu bileşenlerin hataları yazılır; başkasının yarım dosyası seni durdurmaz. */
async function types(): Promise<Result> {
  const projects = ['packages/react', 'packages/react-native', 'apps/docs', 'apps/docs-native'];
  const outputs = await Promise.all(
    projects.map((project) => {
      const id = project.replace('/', '-');
      return run('flock', [`${cache}/${id}.lock`, 'node', 'node_modules/typescript/bin/tsc', '-p', `${project}/tsconfig.json`, '--noEmit', '--incremental', '--tsBuildInfoFile', `${cache}/${id}.tsbuildinfo`]);
    }),
  );
  const errors = [...new Set(outputs.flatMap(({ output }) => output.split('\n').filter((line) => line.includes('error TS'))))];
  const own = errors.filter(mine);
  return { step: 'types', problems: own.map((line) => line.slice(0, 420)), note: errors.length > own.length ? `başka dosyalarda ${errors.length - own.length} hata var, seninki değil: ${errors.find((line) => !mine(line))!.slice(0, 160)}` : undefined! };
}

async function tests(step: 'web' | 'native'): Promise<Result> {
  const pkg = step === 'web' ? 'react' : 'react-native';
  const paths = targets.filter((c) => existsSync(`${root}packages/${pkg}/src/${c.name}/${c.name}.test.tsx`)).map((c) => `src/${c.name}/`);
  if (paths.length === 0) return { step, problems: [], note: 'test dosyası yok' };
  const { code, output } = await run('node', step === 'web' ? ['node_modules/vitest/vitest.mjs', 'run', ...paths] : ['node_modules/jest/bin/jest.js', '--maxWorkers=1', ...paths], `${root}packages/${pkg}`);
  const summary = /^\s*Tests:?\s+(.*)$/m.exec(output)?.[1]?.trim();
  const noisy = [...output.matchAll(/(?:Warning:|not wrapped in act|console\.error)[^\n]*/g)].map(([line]) => line);
  return { step, problems: code ? tail(output.replace(/^\s+at .*\n/gm, ''), 60) : [], note: [summary, noisy.length ? `${noisy.length} konsol uyarısı: ${noisy[0]!.slice(0, 160)}` : ''].filter(Boolean).join(' · ') };
}

async function audit(step: 'audit' | 'audit-native'): Promise<Result> {
  const native = step === 'audit-native';
  const ids = targets.filter((c) => (native ? c.native : c.web)).map((c) => c.id);
  if (ids.length === 0) return { step, problems: [], note: 'bu platformda yok' };
  const base = await previewOf(native);
  // Başkasının yarım hikâyesi listeyi kısa süre bozabilir: birkaç kez denenir.
  for (let attempt = 1; ; attempt++) {
    const { code, output } = await run('node', ['scripts/audit.ts', ...ids, '--jobs', '2', '--base', base, ...(native ? ['--native'] : [])]);
    const transient = /index\.json|Unexpected token|Unable to index|Hikâye bulunamadı|Failed to fetch dynamically imported module|does not provide an export/.test(output);
    if (transient && attempt < 4) {
      await new Promise((resolve) => setTimeout(resolve, 8000));
      continue;
    }
    return { step, problems: code ? tail(output, 40).map((line) => line.slice(0, 420)) : [], note: code ? '' : tail(output, 1)[0]! };
  }
}

const changed = writeIndexes();
if (changed.length) console.log(`Yenilendi: ${changed.join(', ')}`);
const missing = targets.flatMap(files);
const jobs: Promise<Result>[] = [];
if (!steps) jobs.push(Promise.resolve({ step: 'dosyalar', problems: missing }));
if (wants('raw')) jobs.push(rawValues(names).then((problems) => ({ step: 'raw', problems })));
if (wants('docs')) jobs.push(checkDocs(targets).then((problems) => ({ step: 'docs', problems })));
// Ad verilince de kalkmış adlar aranır, yalnızca o bileşenin belgesinde.
if (wants('docs') && positionals.length > 0) jobs.push(Promise.resolve({ step: 'eski adlar', problems: checkOldNames().filter((line) => names.some((name) => line.includes(`/${name}/`))) }));
// Ad verilmeden koşunca örnek ekranlar ve yazım kılavuzu da denetlenir.
if (wants('docs') && positionals.length === 0) jobs.push(checkScreens().then((problems) => ({ step: 'ekranlar', problems })), Promise.resolve({ step: 'kılavuz', problems: [...checkGuide(), ...checkPaths(), ...checkOldNames(), ...checkAddress()] }));
if (wants('types')) jobs.push(types());
if (wants('web')) jobs.push(tests('web'));
if (wants('native')) jobs.push(tests('native'));
if (wants('audit')) jobs.push(audit('audit'));
if (wants('audit-native')) jobs.push(audit('audit-native'));
let failed = false;
for (const { step, problems, note } of await Promise.all(jobs)) {
  failed ||= problems.length > 0;
  console.log(`${problems.length ? '✗' : '✓'} ${step}${note ? `  ${note}` : ''}`);
  for (const problem of problems) console.log(`    ${problem}`);
}
process.exitCode = failed ? 1 : 0;
