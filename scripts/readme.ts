// README'nin, sürüm notunun ve ikon belgesinin sayılarını, kurulum komutlarını ve kod örneklerini kaynaktan yazar; bağlantılarını, komutlarını ve cümlelerini denetler.
//   node scripts/readme.ts           yazar
//   node scripts/readme.ts --check   yazmaz; bayat bölüm, kırık bağlantı, olmayan komut ya da elle yazılmış sayı varsa 1 ile çıkar
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { checkCopy } from '@ds/lint/words';
import { slugFor } from '../apps/kitap/src/kitap.ts';
import { iconMeta } from '../packages/icons/generated/meta.js';
import { platformCode } from '../packages/mcp-server/src/platform-code.ts';
import { rootCode } from './lib/ai-catalog.ts';
import { components } from './lib/components.ts';
import { branded, catalog, defaultBrand, packageNames, release, repository, root, site, tarball, type PackageName } from './lib/site.ts';
import { browserSupport, phoneSupport } from './lib/support.ts';

const read = (path: string) => readFileSync(`${root}/${path}`, 'utf8');
const json = <T>(path: string) => JSON.parse(read(path)) as T;
/** Hikâyelerin yazdığı `@ds/ui` diye bir paket yoktur: kısa örnek web paketinin adıyla yazılır. */
const example = (name: string) => `\`\`\`tsx\n${platformCode(read(`apps/docs/src/readme/${name}.tsx`), 'web').trim()}\n\`\`\``;
const install = (...names: PackageName[]) => `npm install \\\n${names.map((name) => `  ${release}/${tarball(name)}`).join(' \\\n')}`;
const table = (head: string[], rows: string[][]) => [head, head.map(() => '---'), ...rows].map((row) => `| ${row.join(' | ')} |`).join('\n');
const count = (value: number) => value.toLocaleString('tr');
const folders = (path: string) => readdirSync(`${root}/${path}`, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map(({ name }) => name);

/** Android'in API numarası → insanın bildiği ad. */
const androidNames: Record<number, string> = { 24: '7', 26: '8', 28: '9', 29: '10', 30: '11' };

function blocks(): Record<string, string> {
  const { peerDependencies: peers } = json<{ peerDependencies: Record<string, string> }>('packages/react-native/package.json');
  const { motions } = json<{ motions: unknown[] }>('packages/motion/generated/manifest.json');
  const { sounds, music } = json<{ sounds: unknown[]; music: unknown[] }>('packages/player/generated/manifest.json');
  const contrast = json<{ fg: string; bg: string }[]>('packages/tokens/dist/contrast.json');
  const { engines, packageManager } = json<{ engines: { node: string }; packageManager: string }>('package.json');
  const phone = phoneSupport();
  const from = (source: string) => count(iconMeta.filter((icon) => icon.source === source).length);
  const oldest = Object.fromEntries(browserSupport().map(({ name, version }) => [name, version]));
  // React'in kendisi uygulamada zaten vardır.
  const native = Object.keys(peers).filter((name) => name !== 'react' && name !== 'react-native');
  return {
    'kur-web': [
      `\`\`\`bash\n${install('react', 'icons', 'art')}\n\`\`\``,
      '`src/App.tsx`:',
      example('start.web'),
      "Vite projesi hazır bir `src/index.css` ile gelir. `src/main.tsx` içindeki satırıyla birlikte silin: kendi rengi ve ortalaması ekranı bozar.",
    ].join('\n\n'),
    'kur-telefon': [
      `\`\`\`bash\n${install('react-native', 'icons', 'art', 'motion')}\nnpx expo install expo-font \\\n  ${native.join(' \\\n  ')}\n\`\`\``,
      '`metro.config.js`, karakterin hareket dosyaları için:',
      `\`\`\`js\n${rootCode.metro}\n\`\`\``,
      '`App.tsx`:',
      example('start.native'),
    ].join('\n\n'),
    sayilar: table(
      ['', 'Kaç', 'Ne işe yarar'],
      [
        ['**Bileşen**', count(components.length), 'Butondan oyun kartına. Web ve telefonda aynı ad, aynı prop, aynı boylar'],
        ['**Token**', count(json<unknown[]>('packages/tokens/dist/meta.json').length), 'Renk, yazı, boşluk, köşe ve süre. CSS, React Native ve Figma çıktısı aynı kaynaktan çıkar'],
        ['**Kontrast ölçümü**', count(contrast.length), `${count(new Set(contrast.map(({ fg, bg }) => `${fg} ${bg}`)).size)} renk çifti, dört renk modunda. Biri düşerse derleme durur`],
        ['**İkon**', count(iconMeta.length), 'Solar Bold, TofyGo’nun kendi ikonları ve aynı dilde yeni ikon çizen araç'],
        ['**Hareket**', count(motions.length), 'Tofy ve pati izi. Lottie ve SVG olarak'],
        ['**Ses**', `${count(sounds.length)} + ${count(music.length)}`, 'Dokunuşun ve sonucun sesi, on dakikalık derse müzik. Görüntüyle aynı karede başlar'],
        ['**Örnek ekran**', count(folders('apps/docs/src/screens').length), 'Karşılamadan gün sonuna, kopyalanıp çalıştırılan ekranlar'],
      ],
    ),
    'ikon-kaynaklari': [
      `Pakette ${count(iconMeta.length)} ikon var; ${count(iconMeta.filter((icon) => 'motion' in icon).length)} tanesinin kendi küçük hareketi var.`,
      table(
        ['Kaynak', 'Sayı', 'Ne zaman kullanılır'],
        [
          ['TofyGo', from('brand'), 'Her zaman önce bunlar. Markanın 19 çizimi değişmeden durur. "Henüz değil", yeniden çiziminin sakin hareketli hâlidir: şekli aynı, adı ve hareketi ayrıdır'],
          ['Solar Bold', from('solar'), 'Markada karşılığı olmayan genel işler'],
          ['Yeni çizim', from('new'), "Solar'da olmayan ya da ince kalan işaretler: ok, artı, arama, mikrofon, pati izi, pasaport damgası"],
        ],
      ),
    ].join('\n\n'),
    'tema-kitle': example('mode'),
    bicim: example('shape'),
    danger: example('danger'),
    ses: example('sound'),
    gecis: read('kitap/surumler.md').split("## 1.0.0'dan geçiş\n")[1]!.split('\n## ')[0]!.trim(),
    destek: table(
      ['Nerede', 'En eski'],
      [
        ['Chrome ve Edge', String(oldest['Chrome'])],
        ['Safari: Mac, iPhone, iPad', String(oldest['Safari'])],
        ['Firefox', String(oldest['Firefox'])],
        ['Samsung Internet', String(oldest['Samsung Internet'])],
        ['iPhone ve iPad uygulaması', `iOS ve iPadOS ${phone.ios}`],
        ['Android uygulaması', `Android ${androidNames[phone.android] ?? `API ${phone.android}`}`],
        ['React', String(peers['react']).replace(/[^\d.]/g, '').split('.')[0]!],
        ['Expo ve React Native', `${catalog['expo']!.split('.')[0]} ve ${String(peers['react-native']).replace('.x', '')}`],
        ['Bu depoda çalışmak için', `Node ${engines.node.replace('>=', '')}, pnpm ${packageManager.split('@')[1]!.split('.')[0]}`],
      ],
    ),
  };
}

const block = /(<!-- ds:begin ([\w-]+) -->)[\s\S]*?(<!-- ds:end -->)/g;
/** Bölümleri kaynaktan dolan belgeler. */
export const pages = ['README.md', 'docs/surum-notu.md', 'docs/ikonlar.md'] as const;
export type FilledPage = (typeof pages)[number];

export function filled(page: FilledPage = pages[0], source = read(page)): string {
  const content = blocks();
  return source.replace(block, (_, begin: string, name: string, end: string) => {
    if (!content[name]) throw new Error(`${page} içindeki "${name}" bölümünün kaynağı yok.`);
    return `${begin}\n${branded(content[name])}\n${end}`;
  });
}

/** Sitenin sayfaları: kitabın bütün sayfaları ve iki Storybook. */
const sitePages = () => new Set(['', 'storybook/', 'native/', 'llms.txt', 'llms-full.txt', ...readdirSync(`${root}/kitap`, { recursive: true, encoding: 'utf8' }).filter((path) => path.endsWith('.md') && path !== 'SUMMARY.md').map(slugFor)]);

/** Metindeki kusurlar: kırık bağlantı, olmayan komut, elle yazılmış sayı, uzun cümle, görselsiz görsel. */
export function problems(source = read('README.md'), folder = ''): string[] {
  const found: string[] = [];
  const written = source.replace(block, '');
  const { scripts } = json<{ scripts: Record<string, string> }>('package.json');
  const pages = sitePages();
  const page = source.replace(/```[\s\S]*?```/g, '');
  const links = [...page.matchAll(/\]\(([^)\s]+)\)|(?:src|srcset|href)="([^"]+)"/g)].map(([, markdown, html]) => (markdown ?? html)!);
  for (const link of links) {
    if (link.startsWith(`${site}/`)) {
      if (!pages.has(link.slice(site.length + 1).split(/[?#]/)[0]!)) found.push(`sitede yok: ${link}`);
    } else if (link.startsWith('#')) {
      const ids = [...source.matchAll(/^#+ (.+)$/gm)].map(([, title]) => title!.toLocaleLowerCase('tr').replace(/[^\p{L}\d\s-]/gu, '').replaceAll(' ', '-'));
      if (!ids.includes(link.slice(1))) found.push(`başlık yok: ${link}`);
    } else if (!/^https?:/.test(link) && !existsSync(`${root}/${folder}${link.split('#')[0]}`)) found.push(`dosya yok: ${link}`);
    else if (link.startsWith(repository) && !/^\/(releases|actions|issues|tree\/[\w-]+)?(\/|$)/.test(link.slice(repository.length) || '/')) found.push(`depoda böyle bir yer yok: ${link}`);
  }
  for (const [, command] of source.matchAll(/\bpnpm (?!install\b)([a-z][\w:-]*)/g)) if (!scripts[command!]) found.push(`komut yok: pnpm ${command}`);
  for (const [, name] of source.matchAll(new RegExp(`${defaultBrand.scope}/([\\w-]+)`, 'g'))) if (!packageNames.includes(name as PackageName)) found.push(`böyle bir paket yok: ${defaultBrand.scope}/${name}`);
  for (const [tag] of page.matchAll(/<img [^>]*>/g)) if (!/ alt="[^"]+"/.test(tag)) found.push(`alt metni yok: ${tag}`);
  const text = written.replace(/```[\s\S]*?```/g, '').replace(/<[^>]+>/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  for (const [number] of text.matchAll(/\b\d[\d.]*\s+(?:bileşen|token|ikon|ses|müzik|hareket|ekran|test|sayfa|marka)\p{L}*/gu)) found.push(`elle yazılmış sayı: ${number}`);
  for (const line of text.split('\n').flatMap((row) => row.split('|')).map((part) => part.replace(/^[#>*\s-]+/, '').replaceAll('**', '').trim()).filter(Boolean))
    for (const { rule, match, message } of checkCopy(line, { audience: 'teacher' })) found.push(`${rule}: ${match.slice(0, 70)} (${message})`);
  return found;
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const check = process.argv.includes('--check');
  const lost = Object.keys(blocks()).filter((name) => !pages.some((page) => read(page).includes(`<!-- ds:begin ${name} -->`)));
  if (lost.length) throw new Error(`Hiçbir belgede yeri olmayan bölüm: ${lost.join(', ')}`);
  for (const page of pages) {
    const fresh = filled(page);
    const stale = fresh !== read(page);
    if (!check) writeFileSync(`${root}/${page}`, fresh);
    const found = [...(check && stale ? ['bayat. Çözüm: node scripts/readme.ts'] : []), ...problems(fresh, page.slice(0, page.lastIndexOf('/') + 1))];
    console.log([`${page}  ${Math.round(Buffer.byteLength(fresh) / 1024)} KB`, ...found].join('\n  '));
    if (check && found.length) process.exitCode = 1;
  }
}
