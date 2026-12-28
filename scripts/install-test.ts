import { execFile } from 'node:child_process';
import { cpSync, existsSync, globSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { leaks, notShared, tracesOf } from '../packages/brand/build/leak.ts';
import { brandIds, brandsDir, readBrand } from '../packages/brand/build/read.ts';
import { brandedWith, neutralWith } from '../packages/brand/src/branded.ts';
import { platformCode } from '../packages/mcp-server/src/platform-code.ts';
import { chromium, chromiumOptions } from './lib/browser.ts';
import { packAll } from './pack.ts';
import { serve } from './lib/serve.ts';
import { buildFromSource, compare } from './lib/twin.ts';
import { brandOf, catalog, defaultBrand, packageNames, root, tarball, type PackageName } from './lib/site.ts';

/**
 * Paketleri boş bir web ve boş bir telefon projesine kurar: `node scripts/install-test.ts [--web] [--native] [--lint] [--dir klasör] [--brand ad] [--yaz]`.
 * Belgedeki her örnek kurulan paketle derlenir. Web'de örnekler sunucuda çizilir, tarayıcıda canlanır, soru ekranı oynanır, her öğe kaynaktaki hâliyle karşılaştırılır.
 * Uygulamanın kökü ve telefonun kurulumu elle yazılmaz: belgede ne yazıyorsa o yapılır. Belgede eksik olan adım burada da eksik kalır ve denemeyi düşürür.
 */
const args = process.argv.slice(2);
const at = args.indexOf('--dir');
/** Başka markanın paketleri de aynı örneklerle denenir: kod aynıdır, adlar ve görünüş markanındır. */
const brand = brandOf(args.includes('--brand') ? args[args.indexOf('--brand') + 1] : undefined);
const branded = brandedWith(brand);
/** Markanın oynatıcı dosyaları. Sessiz markada klasör boştur. */
const playerFiles = brand.id === defaultBrand.id ? join(root, 'packages/player/generated') : join(brandsDir, brand.id, 'dist/player');
const soundsIn = (folder: string) => globSync(`${folder}/*.m4a`, { cwd: playerFiles }).map((file) => join(playerFiles, file));
const work = at >= 0 && args[at + 1] ? resolve(args[at + 1]!) : mkdtempSync(join(tmpdir(), 'kurulum-'));
const wants = (name: string) => args.includes(`--${name}`) || !['--web', '--native', '--lint'].some((each) => args.includes(each));
const env = { ...process.env, CI: '1', EXPO_NO_TELEMETRY: '1', EXPO_OFFLINE: '1', NEXT_TELEMETRY_DISABLED: '1' };

/** Kartları ve harfleri her açılışta karıştırır. Sunucuda çizen uygulama karışık sırayı veriyle birlikte gönderir. */
const shuffled = ['MemoryTile', 'SpellRow'];

const failures: string[] = [];
let started = performance.now();
async function step(what: string, run: () => unknown) {
  started = performance.now();
  try {
    await run();
    console.log(`✓ ${what} (${((performance.now() - started) / 1000).toFixed(1)} sn)`);
  } catch (error) {
    const { stdout, stderr, message } = error as { stdout?: string; stderr?: string; message: string };
    failures.push(what);
    console.log(`✗ ${what}\n${[message, stdout, stderr].filter(Boolean).join('\n').split('\n').slice(0, 24).join('\n')}`);
    throw error;
  }
}
/** Eşzamansız: paketleri sunan sunucu bu süreçte çalışır, beklerken durmamalı. */
const exec = promisify(execFile);
const run = (cwd: string, command: string, ...rest: string[]) => exec(command, rest, { cwd, env, maxBuffer: 1 << 28, timeout: 300_000 });
/** npm: kurulan ağaç en sık kullanılan araçla kurulur. `--no-audit`: paket listesi dışarı gönderilmez. */
const install = (cwd: string) => run(cwd, 'npm', 'install', '--no-audit', '--no-fund', '--loglevel', 'error');
const version = (name: string) => {
  const range = catalog[name];
  if (!range) throw new Error(`${name} katalogda yok`);
  return range;
};
const versions = (...names: string[]) => Object.fromEntries(names.map((name) => [name, version(name)]));

interface Row { name: string; web: boolean; native: boolean; audience: string[] }
const { components } = JSON.parse(readFileSync(join(root, 'docs/bilesen-matrisi.json'), 'utf8')) as { components: Row[] };

/** Belgedeki örnekler ve soru ekranı, `@ds/ui` yerine kurulan paketin adıyla. */
function copyExamples(dir: string, platform: 'web' | 'native', library: string): Row[] {
  mkdirSync(join(dir, 'examples'), { recursive: true });
  const rows = components.filter((row) => row[platform]);
  const adapt = (from: string, to: string) => {
    const code = platformCode(readFileSync(from, 'utf8'), platform);
    writeFileSync(join(dir, to), branded(code));
    // Örneğin çağırdığı ses, video ve resim: geliştiricinin kendi dosyasının yerini tutar.
    for (const [, file] of code.matchAll(/require\('\.\/([^']+)'\)/g)) {
      const asset = join(dir, dirname(to), file!);
      mkdirSync(dirname(asset), { recursive: true });
      cpSync(join(root, file!.endsWith('.webp') ? 'packages/art/generated/assets/teaching/greenhouse.webp' : 'apps/mobile/assets/deneme-sesi.m4a'), asset);
    }
  };
  for (const { name } of rows) {
    const folder = join(root, 'apps/docs/src/components', name);
    const file = [`${name}.example.${platform}.tsx`, `${name}.${platform}.example.tsx`, `${name}.example.tsx`].map((option) => join(folder, option)).find(existsSync);
    if (!file) throw new Error(`${name} için örnek yok`);
    adapt(file, `examples/${name}.tsx`);
  }
  adapt(join(root, 'apps/docs/src/screens/Question/Question.tsx'), 'Question.tsx');
  writeFileSync(join(dir, 'examples.ts'), branded(`${rows.map(({ name }, index) => `import E${index} from './examples/${name}.tsx';`).join('\n')}\nimport type { ComponentType } from 'react';\nimport type { CreateSpeech } from '${library}';\n\n/** Mikrofonu olmayan cihaz: SpeakButton örneği bunu ister. */\nexport const createSpeech: CreateSpeech = () => ({ start: () => {}, stop: () => {}, cancel: () => {}, dispose: () => {} });\n\nexport const examples: { name: string; audience: 'child' | 'adult'; Example: ComponentType<never> }[] = [\n${rows.map(({ name, audience }, index) => `  { name: '${name}', audience: '${audience.includes('child') ? 'child' : 'adult'}', Example: E${index} },`).join('\n')}\n];\n`));
  writeFileSync(join(dir, 'questions.ts'), `export const questions = [
  { id: 'trip', title: 'What is the talk about?', audio: 'talk.mp3', options: [{ value: 'trip', label: 'A school trip' }, { value: 'fair', label: 'A science fair' }], answer: 'trip', hint: 'Listen for the word “bus”.' },
];
`);
  return rows;
}

/** README'deki örnekler. Adında platform yazan yalnızca oradadır, kalanlar iki kütüphanede de derlenir. Expo'suz projeye onun fontunu ve sesini isteyen iki örnek gitmez. */
function copyReadme(dir: string, platform: 'web' | 'native', expo = true) {
  const folder = join(root, 'apps/docs/src/readme');
  mkdirSync(join(dir, 'readme'), { recursive: true });
  for (const file of readdirSync(folder)) {
    const [name, only = platform] = file.replace('.tsx', '').split('.');
    if (only === platform && (expo || !['start', 'sound'].includes(name!))) writeFileSync(join(dir, 'readme', `${name}.tsx`), branded(platformCode(readFileSync(join(folder, file), 'utf8'), platform)));
  }
}

/** Başlangıç sayfasında, kitapta ve AGENTS.md içinde duran kök kodu. */
const copyRoot = (dir: string, platform: 'web' | 'native') => writeFileSync(join(dir, 'Root.tsx'), branded(readFileSync(join(root, `apps/docs/src/doc/first-screen/${platform}-root.tsx`), 'utf8')));

/** README'nin telefon adımları: kurulan paketler, Expo'nun kurdukları ve Metro ayarı. */
function readmePhone() {
  const [, part = ''] = /<!-- ds:begin kur-telefon -->([\s\S]*?)<!-- ds:end -->/.exec(readFileSync(join(root, 'README.md'), 'utf8')) ?? [];
  const box = (language: string) => {
    const [, code] = new RegExp(`\`\`\`${language}\\n([\\s\\S]*?)\\n\`\`\``).exec(part) ?? [];
    if (!code) throw new Error(`README telefon kurulumunda ${language} kutusu yok`);
    return code;
  };
  const [own = '', expo = ''] = box('bash').split('npx expo install');
  return { packages: packageNames.filter((name) => own.includes(`/${tarball(name)}`)), modules: expo.split(/[\s\\]+/).filter(Boolean), metro: neutralWith(defaultBrand)(box('js')) };
}

/** İki telefon projesinin ortak yarısı: soru ekranı ve bütün örnekler tek ekranda. Kökü ayrı yazılır. Oynatıcı Expo'nun ses ve titreşim paketlerini ister, düz projede yoktur. */
const phoneApp = (player: boolean) => `import { ToastProvider, AppProvider, type CreateSpeech } from '@ds/react-native';
${player ? "import { createPlayer } from '@ds/player/native';\n" : ''}import type { ComponentType } from 'react';
import { ScrollView } from 'react-native';
import { createSpeech, examples } from './examples.ts';
import { Question } from './Question.tsx';
import { questions } from './questions.ts';
${player ? '\nconst player = createPlayer();\n' : ''}
function Shown({ audience, Example }: { audience: 'child' | 'adult'; Example: ComponentType<never> }) {
  const View = Example as ComponentType<{ createSpeech: CreateSpeech }>;
  return <AppProvider audience={audience}><View createSpeech={createSpeech} /></AppProvider>;
}

export default function App() {
  return (
    <AppProvider${player ? ' player={player}' : ''}>
      <ToastProvider>
        <Question questions={questions} city="london" onClose={() => {}} />
        <ScrollView>{examples.map(({ name, ...example }) => <Shown key={name} {...example} />)}</ScrollView>
      </ToastProvider>
    </AppProvider>
  );
}
`;
const peers = Object.keys((JSON.parse(readFileSync(join(root, 'packages/react-native/package.json'), 'utf8')) as { peerDependencies: Record<string, string> }).peerDependencies);
const own = (...names: PackageName[]) => Object.fromEntries(names.map((name) => [`${brand.scope}/${name}`, url(name)]));
const phonePackages = () => ({ ...own('react-native', 'icons', 'art', 'motion'), ...versions(...peers) });

const packages = join(work, 'paket');
const store = await serve((mkdirSync(packages, { recursive: true }), packages));
const url = (name: PackageName) => `${store.url}/${tarball(name, brand)}`;
try {
  await step('Paketler hazır', () => packAll(packages, store.url, brand.id));
  // Biri düşerse öbürü yine denenir, iki sonuç da görülür.
  const results = [wants('web') && (() => web(join(work, 'web'))), wants('native') && (() => native(join(work, 'telefon'))), wants('lint') && (() => lint(join(work, 'denetci')))];
  for (const test of results) if (test) await test().catch((error: unknown) => { if (failures.length === 0) { failures.push('beklenmeyen hata'); console.error(error); } });
} catch (error) {
  if (failures.length === 0) { failures.push('beklenmeyen hata'); console.error(error); }
} finally {
  store.close();
  if (at < 0) rmSync(work, { recursive: true, force: true });
}
process.exit(failures.length ? 1 : 0);

async function web(dir: string) {
  mkdirSync(join(dir, 'src'), { recursive: true });
  const rows = copyExamples(join(dir, 'src'), 'web', '@ds/react');
  const write = (path: string, text: string) => writeFileSync(join(dir, path), branded(text));
  write('package.json', JSON.stringify({ name: 'deneme-web', private: true, type: 'module', dependencies: { ...own('react', 'icons', 'art', 'player'), ...versions('react', 'react-dom') }, devDependencies: versions('vite', '@vitejs/plugin-react', 'typescript', '@types/react', '@types/react-dom') }, null, 2));
  write('tsconfig.json', JSON.stringify({ compilerOptions: { target: 'es2022', lib: ['es2023', 'dom', 'dom.iterable'], module: 'esnext', moduleResolution: 'bundler', jsx: 'react-jsx', strict: true, noEmit: true, allowImportingTsExtensions: true, skipLibCheck: false, types: ['vite/client'] }, include: ['src'] }));
  write('vite.config.js', `import react from '@vitejs/plugin-react';\nexport default { plugins: [react()], build: { rollupOptions: { input: process.env.SSR ? undefined : ['index.html', 'examples.html', 'readme.html', 'all.html'] } } };\n`);
  write('index.html', '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Question</title><div id="root"></div><script type="module" src="/src/main.tsx"></script></html>');
  copyRoot(join(dir, 'src'), 'web');
  copyReadme(join(dir, 'src'), 'web');
  write('readme.html', '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Readme</title><div id="root"></div><script type="module" src="/src/readme.tsx"></script></html>');
  write('src/readme.tsx', `import { createRoot } from 'react-dom/client';\nimport App from './readme/start.tsx';\n\ncreateRoot(document.getElementById('root')!).render(<App />);\n`);
  write('src/App.tsx', `import { AppProvider } from '@ds/react';
import { createPlayer } from '@ds/player';
import { createMusic, musicNames } from '@ds/player/music';
import { Question } from './Question.tsx';
import { questions } from './questions.ts';

// Adresin sonundaki ?sound, kullanıcının ayarlardan açmış olduğu hâlidir.
const on = location.search === '?sound';
const player = createPlayer({ settings: { effects: on, music: on } });
const music = createMusic(player);
// Müziği olmayan markada liste boştur.
const [song] = musicNames as readonly Parameters<typeof music.start>[0][];
if (song) music.start(song);

export default function App() {
  return (
    <AppProvider player={player}>
      <Question questions={questions} city="london" onClose={() => { document.title = 'closed'; }} />
    </AppProvider>
  );
}
`);
  write('src/main.tsx', `import { createRoot } from 'react-dom/client';
import Root from './Root.tsx';

createRoot(document.getElementById('root')!).render(<Root />);
`);
  write('src/page.tsx', `import { ToastProvider, AppProvider } from '@ds/react';
import type { CreateSpeech } from '@ds/react';
import type { ComponentType } from 'react';
import { createSpeech } from './examples.ts';

export function Page({ audience, Example }: { audience: 'child' | 'adult'; Example: ComponentType<never> }) {
  const View = Example as ComponentType<{ createSpeech: CreateSpeech }>;
  return <AppProvider audience={audience} theme="light"><ToastProvider><View createSpeech={createSpeech} /></ToastProvider></AppProvider>;
}
`);
  write('src/server.tsx', `import { renderToString } from 'react-dom/server';
import { examples } from './examples.ts';
import { Page } from './page.tsx';

export const render = () => examples.map(({ name, audience, Example }) => ({ name, html: renderToString(<Page audience={audience} Example={Example} />) }));
`);
  write('src/hydrate.tsx', `import '@ds/react/styles.css';
import '@ds/art/fonts.css';
import { hydrateRoot } from 'react-dom/client';
import { examples } from './examples.ts';
import { Page } from './page.tsx';

const problems: string[] = [];
(window as unknown as { problems: string[] }).problems = problems;
for (const { name, audience, Example } of examples) {
  const say = (error: unknown) => problems.push(name + ': ' + (error instanceof Error ? error.message : String(error)));
  hydrateRoot(document.querySelector('[data-example="' + name + '"]')!, <Page audience={audience} Example={Example} />, { onRecoverableError: say, onUncaughtError: say, onCaughtError: say });
}
document.documentElement.dataset.ready = 'true';
`);
  write('all.html', '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>All</title><body><script type="module" src="/src/all.tsx"></script></body></html>');
  write('src/all.tsx', `import '@ds/react/styles.css';
import '@ds/art/fonts.css';
import { AppProvider, ToastProvider, type CreateSpeech } from '@ds/react';
import type { ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import { createSpeech, examples } from './examples.ts';

const asked = new URLSearchParams(location.search);
const theme = asked.get('theme') === 'dark' ? 'dark' : 'light';
const only = asked.get('only');
for (const { name, audience, Example } of examples.filter((each) => !only || each.name === only)) {
  const View = Example as ComponentType<{ createSpeech: CreateSpeech }>;
  const section = document.body.appendChild(document.createElement('section'));
  section.dataset.example = name;
  createRoot(section).render(<AppProvider audience={audience} theme={theme}><ToastProvider><View createSpeech={createSpeech} /></ToastProvider></AppProvider>);
}
document.documentElement.dataset.ready = 'true';
`);
  await step('Web: boş projeye npm ile kuruldu', () => install(dir));
  await step('Web: kurulan pakette depodaki tarafsız ad ve başka markanın izi yok', () => {
    const installed = join(dir, 'node_modules', brand.scope);
    const mine = tracesOf(readBrand(brand.id));
    const foreign = brandIds().filter((id) => id !== brand.id).map((id) => notShared(tracesOf(readBrand(id)), mine));
    const found = [{ words: ['@ds/', '--ds-'], emblem: [], colors: [], paths: new Set<string>(), files: new Map<string, string>() }, ...foreign].flatMap((traces) => leaks(installed, traces));
    if (found.length) throw new Error(found.join('\n'));
  });
  await step(`Web: ${rows.length} örnek ve soru ekranı kurulan paketin tipleriyle derlendi`, () => run(dir, 'npx', 'tsc', '-p', '.'));
  await step(`Web: ${rows.length} örnek sunucuda çizildi`, async () => {
    await exec('npx', ['vite', 'build', '--ssr', 'src/server.tsx', '--outDir', 'server', '--logLevel', 'warn'], { cwd: dir, env: { ...env, SSR: '1' } });
    const out = await exec('node', ['--input-type=module', '-e', `import { render } from './server/server.js'; process.stdout.write(JSON.stringify(render()));`], { cwd: dir, env: { ...env, NODE_ENV: 'production' }, maxBuffer: 1 << 28 });
    if (out.stderr) throw Object.assign(new Error('sunucuda uyarı var'), { stderr: out.stderr });
    const pages = JSON.parse(out.stdout) as { name: string; html: string }[];
    write('examples.html', `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Examples</title><body>${pages.map(({ name, html }) => `<section data-example="${name}">${html}</section>`).join('\n')}<script type="module" src="/src/hydrate.tsx"></script></body></html>`);
  });
  await step('Web: yayın derlemesi', () => run(dir, 'npx', 'vite', 'build', '--logLevel', 'warn'));

  // pnpm, adresle gelen iç paketleri kendiliğinden kabul etmez: ayar belgede yazan ayardır.
  const other = `${dir}-pnpm`;
  mkdirSync(other, { recursive: true });
  for (const name of ['package.json', 'tsconfig.json', 'vite.config.js', 'index.html', 'examples.html', 'readme.html', 'all.html', 'src']) cpSync(join(dir, name), join(other, name), { recursive: true });
  writeFileSync(join(other, 'pnpm-workspace.yaml'), 'blockExoticSubdeps: false\n');
  await step('Web: boş projeye pnpm ile de kuruldu ve derlendi', async () => {
    await run(other, 'pnpm', 'install', '--ignore-scripts');
    await run(other, 'npx', 'vite', 'build', '--logLevel', 'warn');
  });

  const browser = await chromium.launch(chromiumOptions);
  await step(`Web: ${rows.length} örnek kurulan paketle ve kaynakla aynı çizildi: üç en, iki tema, odak halkası, basınca açılan`, async () => {
    const source = `${dir}-kaynak`;
    await buildFromSource(dir, 'all.html', brand.id, neutralWith(brand), source);
    const { found, parts, stops, pressed, opened } = await compare(browser, 'all.html', source, join(dir, 'dist'), brand.prefix);
    if (found.length) throw new Error([`${found.length} fark`, ...found.slice(0, 20)].join('\n'));
    console.log(`  ${parts} öğe, ${stops} odak durağı, ${pressed} buton, ${opened} katman`);
  });
  const app = await serve(join(dir, 'dist'));
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const noise: string[] = [];
    page.on('console', (message) => { if (['error', 'warning'].includes(message.type()) && !/Failed to load resource/.test(message.text())) noise.push(message.text()); });
    page.on('pageerror', (error) => noise.push(error.message));
    // Çalan her sesin uzunluğu, sn. Uygulama bu sayımı görmez.
    await page.addInitScript(() => {
      const heard: number[] = [];
      Object.assign(window, { heard });
      const start = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function (this: AudioBufferSourceNode, ...rest) {
        heard.push(this.buffer?.duration ?? 0);
        start.apply(this, rest);
      };
    });
    const heard = () => page.evaluate(() => (window as unknown as { heard: number[] }).heard);
    /** İnen ses ve müzik dosyaları. Vite her sesi kendi adıyla ayrı parçaya böler. */
    let downloads: string[] = [];
    const parts = globSync('data/sound/*.js', { cwd: playerFiles }).map((file) => `/${basename(file, '.js')}-`);
    page.on('request', (request) => { if (request.url().endsWith('.m4a') || parts.some((part) => request.url().includes(part))) downloads.push(request.url()); });
    const play = async (address: string) => {
      downloads = [];
      await page.goto(`${app.url}/${address}`);
      await page.waitForLoadState('networkidle');
      await page.getByRole('radio', { name: 'A school trip' }).click();
      await page.getByRole('button', { name: 'Next' }).waitFor({ timeout: 5000 });
      await page.waitForTimeout(900);
    };
    await play('index.html');
    await page.screenshot({ path: join(work, 'soru.png') });
    await step('Web: soru ekranı tarayıcıda oynandı, kapalı ses ağa dokunmadı', async () => { if (noise.length || downloads.length || (await heard()).length) throw new Error([...noise, ...downloads].join('\n')); });
    await play('index.html?sound');
    const plays = { effect: soundsIn('assets/sound').length > 0, music: soundsIn('assets/music').length > 0 };
    await step(`Web: ses açılınca ${plays.effect ? `kurulan paketten efekt${plays.music ? ' ve müzik' : ''} çaldı` : 'sessiz markada hiçbir şey istenmedi'}`, async () => {
      // Efektlerin en uzunu üç saniyedir, müzik bir dakikadır.
      await page.waitForFunction(({ effect, music }) => { const { heard } = window as unknown as { heard: number[] }; return heard.some((length) => length < 5) === effect && heard.some((length) => length > 20) === music; }, plays, { timeout: 5000 });
      if (noise.length) throw new Error(noise.join('\n'));
    });
    await step("Web: README'deki ilk kod açıldı, butonu basıldı", async () => {
      const said: string[] = [];
      page.on('console', (message) => said.push(message.text()));
      await page.goto(`${app.url}/readme.html`);
      await page.getByRole('button', { name: 'Listen' }).click();
      if (!said.includes('Listen') || noise.length) throw new Error(['buton cevap vermedi', ...said, ...noise].join('\n'));
    });
    await page.goto(`${app.url}/examples.html`);
    await page.locator('html[data-ready]').waitFor({ timeout: 20_000 });
    await page.waitForTimeout(1500);
    const problems = (await page.evaluate(() => (window as unknown as { problems: string[] }).problems)).filter((text) => !shuffled.some((name) => text.startsWith(`${name}: Minified React error #418`)));
    await step(`Web: ${rows.length} örnek sunucudan geldiği gibi canlandı`, () => { if (problems.length || noise.length) throw new Error([...problems, ...noise].join('\n')); });
  } finally {
    app.close();
    await browser.close();
  }
}

async function native(dir: string) {
  mkdirSync(join(dir, 'src'), { recursive: true });
  const rows = copyExamples(join(dir, 'src'), 'native', '@ds/react-native');
  const write = (path: string, text: string) => writeFileSync(join(dir, path), branded(text));
  const { packages: named, modules, metro } = readmePhone();
  // Boş Expo projesi React ve React Native ile gelir. Ses paketleri ses sayfasındaki adımdır.
  write('package.json', JSON.stringify({ name: 'deneme-telefon', private: true, main: 'index.js', dependencies: { ...own(...named, 'player'), ...versions('expo', 'react', 'react-native', 'expo-audio', 'expo-haptics', ...modules) }, devDependencies: versions('typescript', '@types/react') }, null, 2));
  write('app.json', JSON.stringify({ expo: { name: 'Deneme', slug: 'deneme' } }));
  write('metro.config.js', `${metro}\n`);
  write('tsconfig.json', JSON.stringify({ extends: 'expo/tsconfig.base', compilerOptions: { strict: true, noEmit: true, allowImportingTsExtensions: true }, include: ['src'] }));
  copyRoot(join(dir, 'src'), 'native');
  copyReadme(join(dir, 'src'), 'native');
  write('src/App.tsx', phoneApp(true));
  write('index.js', `import { registerRootComponent } from 'expo';\nimport Root from './src/Root.tsx';\n\nregisterRootComponent(Root);\n`);
  await step("Telefon: README'deki adımlarla boş Expo projesine npm ile kuruldu", () => install(dir));
  await step(`Telefon: belgedeki kök, ${rows.length} örnek ve soru ekranı kurulan paketin tipleriyle derlendi`, () => run(dir, 'npx', 'tsc', '-p', '.'));
  for (const platform of ['android', 'ios']) {
    await step(`Telefon: ${platform} paketi Metro ile çıktı, içinde efektler var, istenmeyen müzik yok`, async () => {
      await run(dir, 'npx', 'expo', 'export', '--platform', platform, '--output-dir', `dist-${platform}`);
      // Dosyalar adını yitirir, boyları kalır.
      const sizes = (folder: string) => soundsIn(folder).map((file) => statSync(file).size);
      const shipped = new Set(globSync('assets/**/*', { cwd: join(dir, `dist-${platform}`), withFileTypes: true }).flatMap((file) => (file.isFile() ? [statSync(join(file.parentPath, file.name)).size] : [])));
      const [effects, music] = [sizes('assets/sound'), sizes('assets/music')];
      if (effects.some((size) => !shipped.has(size))) throw new Error('efekt dosyaları uygulama paketinde eksik');
      if (music.some((size) => shipped.has(size))) throw new Error('içe aktarılmayan müzik uygulama paketine girdi');
    });
  }
  cpSync(join(dir, 'dist-android/metadata.json'), join(work, 'metadata.json'));
  if (brand.id === defaultBrand.id) await weigh(dir, modules);
  await bare(`${dir}-duz`);
}

/**
 * Kütüphanenin telefon uygulamasına eklediği yük: boş uygulama, istenen paketlerle, README'deki tek butonla. Belge sayıyı `docs/boyut-telefon.json`
 * dosyasından okur. Ölçüm ondan 0,1 MB'tan çok saparsa deneme düşer, `--yaz` yenisini yazar.
 */
async function weigh(dir: string, modules: string[]) {
  const apps: Record<string, string> = { empty: '', modules: modules.map((name) => `import '${name}';\n`).join(''), library: `import App from './src/readme/start.tsx';\n` };
  const mb = (files: string[]) => Math.round(files.reduce((sum, file) => sum + statSync(file).size, 0) / 1024 / 102.4) / 10;
  const file = join(root, 'docs/boyut-telefon.json');
  await step('Telefon: kütüphanenin uygulamaya eklediği boy belgede yazan kadar', async () => {
    const measured: Record<string, Record<string, number>> = {};
    for (const [name, code] of Object.entries(apps)) {
      writeFileSync(join(dir, 'index.js'), `import { registerRootComponent } from 'expo';\n${code}\nregisterRootComponent(${code.includes('App') ? 'App' : '() => null'});\n`);
      const out = `boy-${name}`;
      await run(dir, 'npx', 'expo', 'export', '--platform', 'android', '--output-dir', out);
      const inside = (pattern: string) => globSync(pattern, { cwd: join(dir, out) }).map((path) => join(dir, out, path)).filter((path) => statSync(path).isFile());
      measured[name] = { code: mb(inside('_expo/static/js/**/*')), assets: mb(inside('assets/**/*')) };
    }
    if (args.includes('--yaz')) writeFileSync(file, `${JSON.stringify(measured, null, 1)}\n`);
    const written = JSON.parse(readFileSync(file, 'utf8')) as typeof measured;
    const far = Object.entries(measured).flatMap(([name, sizes]) => Object.entries(sizes).filter(([kind, size]) => Math.abs(size - written[name]![kind]!) > 0.11).map(([kind, size]) => `${name}.${kind}: ölçülen ${size} MB, yazan ${written[name]![kind]} MB`));
    if (far.length) throw new Error(`${far.join('\n')}\nBüyüme bilerekse: node scripts/install-test.ts --native --yaz`);
  });
}

/** Belgedeki kod denetçisi: iki ayar dosyası sayfadan olduğu gibi kopyalanır. Bozuk ekranı yakalamalı, doğrusuna dokunmamalıdır. */
async function lint(dir: string) {
  mkdirSync(join(dir, 'src'), { recursive: true });
  const write = (path: string, text: string) => writeFileSync(join(dir, path), branded(text));
  const shown = (page: string, start: RegExp) => {
    const [, code] = start.exec(readFileSync(join(root, page), 'utf8')) ?? [];
    if (!code) throw new Error(`${page} içinde ayar dosyası yok`);
    return code;
  };
  write('package.json', JSON.stringify({ name: 'deneme-denetci', private: true, devDependencies: { ...own('lint'), ...versions('eslint', 'typescript-eslint', 'stylelint', 'typescript') } }));
  write('eslint.config.mjs', shown('kitap/baslangic/kurulum.md', /title="eslint\.config\.mjs" %\}\n```js\n([\s\S]*?)\n```/));
  write('stylelint.config.mjs', shown('AGENTS.md', /\/\/ stylelint\.config\.mjs\n([\s\S]*?)\n```/));
  write('src/good.tsx', `export const Good = () => <p style={{ color: 'var(--ds-text-default)' }}>Not yet.</p>;\n`);
  write('src/bad.tsx', `export const Bad = () => <p style={{ color: '#ff0000' }}>You lost!</p>;\n`);
  write('src/good.css', '.good { color: var(--ds-text-default); }\n');
  write('src/bad.css', '.bad { color: #ff0000; }\n');
  await step('Kod denetçisi: boş projeye npm ile kuruldu', () => install(dir));
  await step('Kod denetçisi: belgedeki ayarla bozuk ekranı yakaladı, doğrusuna dokunmadı', async () => {
    await run(dir, 'npx', 'eslint', 'src/good.tsx');
    await run(dir, 'npx', 'stylelint', 'src/good.css');
    const caught = async (...command: string[]) => run(dir, 'npx', ...command).then(() => '', (error: { stdout?: string; stderr?: string }) => `${error.stdout}${error.stderr}`);
    const said = (await caught('eslint', 'src/bad.tsx')) + (await caught('stylelint', 'src/bad.css'));
    for (const rule of [branded('ds/no-raw-value'), branded('ds/no-forbidden-copy'), 'bad.css']) if (!said.includes(rule)) throw new Error(`${rule} yakalanmadı\n${said}`);
  });
}

/** Expo'suz React Native (karar 0005): kütüphane Expo'ya ait bir paket istemez. Metro'nun kendisi iki platform için paketler; Gradle ve Xcode koşmaz. */
async function bare(dir: string) {
  mkdirSync(join(dir, 'src'), { recursive: true });
  const rows = copyExamples(join(dir, 'src'), 'native', '@ds/react-native');
  const write = (path: string, text: string) => writeFileSync(join(dir, path), branded(text));
  write('package.json', JSON.stringify({ name: 'deneme-duz', private: true, main: 'index.js', dependencies: phonePackages(), devDependencies: versions('typescript', '@types/react', '@babel/core', '@babel/runtime', '@react-native/babel-preset', '@react-native/metro-config') }, null, 2));
  write('babel.config.js', `module.exports = { presets: ['module:@react-native/babel-preset'], plugins: ['react-native-worklets/plugin'] };\n`);
  write('metro.config.js', `const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');\nconst { withCharacterMotion } = require('@ds/motion/metro');\n\nmodule.exports = withCharacterMotion(mergeConfig(getDefaultConfig(__dirname), {}));\n`);
  write('tsconfig.json', JSON.stringify({ compilerOptions: { target: 'esnext', lib: ['esnext'], module: 'esnext', moduleResolution: 'bundler', customConditions: ['react-native'], jsx: 'react-jsx', strict: true, noEmit: true, allowImportingTsExtensions: true, skipLibCheck: true, types: ['react-native'] }, include: ['src'] }));
  // `useFonts` Expo'nundur. Düz projede üç font uygulamanın içine konur, kök yalnızca iki sağlayıcıdır.
  write('src/Root.tsx', `import { SafeAreaProvider } from 'react-native-safe-area-context';\nimport { AppProvider } from '@ds/react-native';\nimport App from './App';\n\nexport default function Root() {\n  return (\n    <SafeAreaProvider>\n      <AppProvider>\n        <App />\n      </AppProvider>\n    </SafeAreaProvider>\n  );\n}\n`);
  write('src/App.tsx', phoneApp(false));
  write('index.js', `import { AppRegistry } from 'react-native';\nimport Root from './src/Root.tsx';\n\nAppRegistry.registerComponent('Deneme', () => Root);\n`);
  write('paketle.cjs', `const Metro = require('metro');\nconst [platform] = process.argv.slice(2);\nMetro.loadConfig({ config: require.resolve('./metro.config.js') })\n  .then((config) => Metro.runBuild(config, { entry: 'index.js', platform, dev: false, minify: true, out: \`dist-\${platform}.js\` }))\n  .catch((error) => { console.error(error); process.exit(1); });\n`);
  copyReadme(join(dir, 'src'), 'native', false);
  await step('Düz React Native: boş projeye npm ile kuruldu, Expo gelmedi', async () => {
    await install(dir);
    const strays = ['expo', 'expo-modules-core', 'expo-font'].filter((name) => existsSync(join(dir, 'node_modules', name)));
    if (strays.length) throw new Error(`Kütüphane Expo'ya ait paket getiriyor: ${strays.join(', ')}`);
  });
  await step(`Düz React Native: ${rows.length} örnek ve soru ekranı tipleriyle derlendi`, () => run(dir, 'npx', 'tsc', '-p', '.'));
  for (const platform of ['android', 'ios']) await step(`Düz React Native: ${platform} paketi Metro ile çıktı`, () => run(dir, 'node', 'paketle.cjs', platform));
}
