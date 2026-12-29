// Kalite kapısı: `pnpm verify`. Bir adım düşse de öbürleri koşar, sonda hepsi birden yazılır.
//   --only tip,lint     yalnızca bu adımlar        --skip kurulum     bunlar dışındakiler        --list     adımları yazar
//   --site klasör       sitenin hazır derlemesi (verilmezse derlenir)
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { guideBrand } from '../packages/brand/build/guide.ts';
import { brandIds, defaultBrand } from '../packages/brand/build/read.ts';
import { serve } from './lib/serve.ts';
import { basePath, root } from './lib/site.ts';

const { values } = parseArgs({ options: { only: { type: 'string' }, skip: { type: 'string' }, site: { type: 'string' }, list: { type: 'boolean' }, jobs: { type: 'string', default: '3' }, shard: { type: 'string', default: '1/1' } } });
interface Step { id: string; what: string; run: string[][]; needsSite?: boolean; separate?: boolean }

const node = (...args: string[]) => ['node', ...args];
const site = resolve(root, values.site ?? 'dist-site');
/** Öbür markalar da aynı testlerden geçer: bileşen kodu tek, marka değişir. */
const others = brandIds().filter((id) => id !== defaultBrand);
const [part = 1, parts = 1] = values.shard.split('/').map(Number);
/** Uzun denetimler `--shard 2/4` ile birkaç makineye bölünür; bir öbek komut hep aynı makinede koşar. */
const shared = (groups: string[][][]) => groups.filter((_, index) => index % parts === part - 1).flat();
/** İki platformun bileşen testleri. Baştaki değerler markayı seçer. */
const tested = (...settings: string[]) => [
  [...settings, 'pnpm', '--filter', '@ds/react', 'exec', 'vitest', 'run', `--shard=${values.shard}`],
  [...settings, 'pnpm', '--filter', '@ds/react-native', 'exec', 'jest', '--silent', `--shard=${values.shard}`],
];
const empty = join(root, '.gorsel/bos-marka');
const audit = (base: string, ...rest: string[]) => node('scripts/audit.ts', '--base', base, '--jobs', values.jobs, ...rest);
const everyMode = ['--every-mode', '--rules', 'axe'];
/** Karakterin boyu ve yeri markanın çiziminden gelir: onunla kurulan ekranlar her markada oynanır. */
const brandScreens = (id: string) => node('scripts/acceptance.ts', '--base', `{site}/marka/${id}`, '--jobs', values.jobs, '--only', 'ekranlar', '--yalniz', 'pasaport,gun-sonu');
const steps: Step[] = [
  // Ölçtüğü boyları `docs/boyutlar.json` dosyasına yazar, kitap o dosyadan üretilir: tazelik ondan sonra denetlenir.
  { id: 'boyut', what: 'Paket derlemesi, dışa açılan yollar ve boyut bütçeleri', run: [['pnpm', 'build'], node('scripts/packages.ts', '--exports'), ['pnpm', 'size']] },
  { id: 'taze', what: 'Üretilen dosyalar kaynağıyla aynı', run: [node('scripts/index.ts', '--check'), node('scripts/matris.mjs', '--check'), node('scripts/ai.ts', '--check'), node('scripts/readme.ts', '--check'), node('scripts/kitap.ts', '--check'), node('scripts/peaks.ts', '--check')] },
  { id: 'tip', what: 'Tip denetimi', run: [['pnpm', 'typecheck']] },
  { id: 'lint', what: 'Lint: ham değer, yasak desen, yasak kelime', run: [['pnpm', 'lint']] },
  { id: 'belge', what: 'Her bileşenin belgesi, örneği ve prop açıklaması tam', run: [node('scripts/check.ts', '--only', 'raw,docs'), node('scripts/lib/api.ts', '--described'), node('scripts/tables.ts')] },
  { id: 'esitlik', what: 'İki kütüphane aynı prop ve varsayılanları kullanıyor', run: [node('scripts/lib/api.ts', '--parity')] },
  { id: 'ozel', what: 'Paketler özel, eş bağımlılıklar tam', run: [node('scripts/packages.ts'), ['pnpm', 'peers', 'check']] },
  { id: 'token', what: 'Tokenlar: kaynak, çıktılar, kontrast', run: [['pnpm', '--filter', '@ds/tokens', 'test']] },
  { id: 'paket', what: 'Marka, ikon, çizim, hareket, oynatıcı, lint, MCP, kitap ve ses bağdaştırıcısı testleri', run: [...['brand', 'icons', 'art', 'motion', 'player', 'lint', 'mcp-server', 'kitap', 'mobile'].map((name) => ['pnpm', '--filter', `@ds/${name}`, '--if-present', 'test']), ['pnpm', '--filter', './brands/*/tools', '--if-present', 'test']], separate: true },
  { id: 'core', what: 'Ortak mantık testleri', run: [['pnpm', '--filter', '@ds/core', 'test']] },
  { id: 'web', what: 'Web bileşen testleri, gerçek tarayıcıda', run: tested().slice(0, 1) },
  { id: 'native', what: 'React Native bileşen testleri', run: tested().slice(1) },
  { id: 'markalar', what: `Bileşen testleri öbür markalarla: ${others.join(', ')}`, run: others.flatMap((id) => tested(`BRAND=${id}`)), separate: true },
  { id: 'bos-marka', what: 'Bileşen testleri, kılavuzla boş klasörden kurulan ve hiçbir çizimi olmayan markayla', run: [node('packages/brand/build/guide.ts', empty), ...tested(`BRAND=${guideBrand}`, `DS_BRANDS=${empty}`)], separate: true },
  { id: 'denetci', what: 'Denetçi bilerek bozulmuş örnekleri yakalıyor', run: [node('scripts/audit.ts', '--self-test')] },
  { id: 'site', what: 'Site: kitap ve iki Storybook', run: [node('scripts/build-site.ts', '--out', site)] },
  { id: 'kitap', what: 'Kitap: kırık bağlantı, taşma, erişilebilirlik', needsSite: true, run: [node('apps/kitap/src/denetim.ts', '--base', '{site}', '--hepsi', '--jobs', values.jobs)] },
  { id: 'kitap-resim', what: 'Kitabın resimleri bugünkü bileşenleri ve ekranları gösteriyor', needsSite: true, run: [node('apps/kitap/src/gorseller.ts', '--denetle', '--site', site)] },
  { id: 'axe-web', what: 'Web: axe dört modda, taşma, dokunma alanı, %200 yazı', needsSite: true, run: [audit('{site}/storybook'), audit('{site}/storybook', ...everyMode)] },
  { id: 'axe-belge', what: 'Belge sayfaları: hata, kırık bağlantı, axe, taşma', needsSite: true, run: [node('scripts/audit-docs.ts', '--base', '{site}/storybook', '--jobs', values.jobs)] },
  { id: 'axe-native', what: 'React Native önizlemesi: aynı denetim', needsSite: true, run: shared([[audit('{site}/native', '--native')], [audit('{site}/native', '--native', ...everyMode)]]) },
  { id: 'her', what: 'Her bileşene aynı sorular: iç içe mod, tema değişimi, boşta çizim, geride kalan iz, tek harf', needsSite: true, run: shared([[node('scripts/every.ts', '--base', '{site}/storybook', '--jobs', values.jobs)], [node('scripts/every.ts', '--native', '--base', '{site}/native', '--jobs', values.jobs)]]), separate: true },
  { id: 'marka-axe', what: 'Öbür markalar: iki platformda axe dört modda, taşma, dokunma alanı, karakterli ekranlar oynanıyor', needsSite: true, run: shared(others.flatMap((id) => [[`{site}/marka/${id}/storybook`], [`{site}/marka/${id}/native`, '--native']].map(([base = '', ...rest]) => [audit(base, ...rest), audit(base, ...rest, ...everyMode), ...(rest.length > 0 ? [] : [brandScreens(id)])]))), separate: true },
  { id: 'kabul', what: 'Uçtan uca: token, boylar, renk körlüğü, klavye, araç çubuğu', needsSite: true, run: [node('scripts/acceptance.ts', '--base', '{site}', '--jobs', values.jobs, '--haric', 'ekranlar,sayfalar,parcalar,uzun')] },
  { id: 'kabul-akis', what: 'Uçtan uca: ekranlar oynanıyor, belgenin her bölümü çalışıyor, uzun metin taşmıyor', needsSite: true, run: [node('scripts/acceptance.ts', '--base', '{site}', '--jobs', values.jobs, '--only', 'ekranlar,sayfalar,parcalar,uzun')] },
  { id: 'gorsel', what: 'Görsel karşılaştırma', needsSite: true, run: [node('scripts/visual.ts', '--base', '{site}/storybook', '--native-base', '{site}/native', '--shard', values.shard)] },
  { id: 'kurulum', what: `Paketler boş web ve telefon projesinde; web'de öbür markalar da: ${others.join(', ')}`, run: [['pnpm', 'build'], node('scripts/install-test.ts'), ...others.map((id) => node('scripts/install-test.ts', '--web', '--brand', id))] },
];
if (values.list) {
  for (const { id, what } of steps) console.log(`${id.padEnd(12)} ${what}`);
  process.exit(0);
}
const listed = (text?: string) => text?.split(',').map((id) => id.trim());
for (const id of [...(listed(values.only) ?? []), ...(listed(values.skip) ?? [])]) if (!steps.some((step) => step.id === id)) throw new Error(`"${id}" diye bir adım yok. Adımlar: ${steps.map((step) => step.id).join(', ')}`);
const chosen = steps.filter(({ id }) => (listed(values.only)?.includes(id) ?? true) && !listed(values.skip)?.includes(id));

const logs = join(root, '.gorsel/gunluk');
mkdirSync(logs, { recursive: true });
/** `BRAND=acme` gibi baştaki değerler komutun ortamına yazılır. */
const run = (line: string[]) =>
  new Promise<{ code: number; output: string }>((done) => {
    const settings = line.slice(0, line.findIndex((part) => !/^[A-Z_]+=/.test(part)));
    const own = Object.fromEntries(settings.map((part) => [part.slice(0, part.indexOf('=')), part.slice(part.indexOf('=') + 1)]));
    const [command = '', ...args] = line.slice(settings.length);
    const child = spawn(command, args, { cwd: root, env: { ...process.env, ...own, FORCE_COLOR: '0', NO_COLOR: '1' } });
    let output = '';
    for (const stream of [child.stdout, child.stderr]) stream.on('data', (data: Buffer) => (output += data));
    child.on('close', (code) => done({ code: code ?? 1, output }));
  });

const failed: string[] = [];
let served: Awaited<ReturnType<typeof serve>> | undefined;
/** Günlüğün okunacak yeri: düşen denemeler ve ardındaki açıklama. Hiçbiri tanınmazsa son satırlar. */
const important = (output: string) => {
  const lines = output.trim().split('\n');
  const failing = lines.flatMap((line, index) => (/^\s*(not ok|✗|✖|×|●|FAIL|error|Error)/.test(line) && !/# (Subtest|TODO)/.test(line) ? [index] : []));
  const shown = new Set(failing.slice(0, 12).flatMap((index) => Array.from({ length: 14 }, (_, next) => index + next)));
  return [...lines.filter((_, index) => shown.has(index)), ...(shown.size ? ['…'] : []), ...lines.slice(shown.size ? -12 : -40)].map((line) => `    ${line.slice(0, 300)}`).join('\n');
};
/** Geçen adımın kaç şeye baktığı: betiklerin ve test koşucularının kendi özet satırları. Rapordaki sayılar buradan okunur. */
const measured = (output: string) => {
  const lines = output.trim().split('\n').map((line) => line.replace(/\x1b\[[0-9;]*m/g, '').trim());
  const own = lines.filter((line) => /^(✓ [^:(]{1,40}: |\d[\d.]* öğe,|Tests:? +\d|# pass \d)/.test(line));
  return (own.length ? own : lines.slice(-1).filter((line) => /^\d/.test(line))).map((line) => `\n    ${line.slice(0, 300)}`).join('');
};
for (const { id, what, run: commands, needsSite, separate } of chosen) {
  const started = performance.now();
  if (!commands.length) {
    console.log(`– ${what}: bu parçaya iş düşmedi (${values.shard})`);
    continue;
  }
  if (needsSite && !served) {
    if (!existsSync(join(site, 'storybook/index.json'))) {
      failed.push(id);
      console.log(`✗ ${what}: sitenin derlemesi yok (${site}). Önce: node scripts/build-site.ts`);
      continue;
    }
    served = await serve(site, 0, basePath);
  }
  let code = 0;
  let output = '';
  for (const command of commands) {
    const result = await run(command.map((part) => part.replace('{site}', served?.url ?? '')));
    output += `$ ${command.join(' ')}\n${result.output}\n`;
    if (result.code) code = result.code;
    // Ayrı paketlerin testleri birbirini beklemez; derleme ve ölçüm gibi sıralı işler ilk hatada durur.
    if (code && !separate) break;
  }
  writeFileSync(join(logs, `${id}.txt`), output);
  const seconds = ((performance.now() - started) / 1000).toFixed(0);
  if (code) failed.push(id);
  console.log(code ? `✗ ${what} (${seconds} sn)\n${important(output)}` : `✓ ${what} (${seconds} sn)${measured(output)}`);
}
served?.close();
console.log(failed.length ? `\n${failed.length} adım düştü: ${failed.join(', ')}. Günlükler: .gorsel/gunluk/` : `\n${chosen.length} adımın hepsi geçti.`);
process.exitCode = failed.length ? 1 : 0;
