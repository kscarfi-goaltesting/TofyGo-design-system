// Kitabın çalışan parçaları. Sayfa onlarsız tamdır: betik yoksa bağlantı, resim ve tablo durur.
// Parçalar yalnızca kendi sayfasında ve ekrana yaklaşınca iner; dosyaları `varlik/canli/` altındadır.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import * as allIcons from '@ds/icons';
import { root } from '../../../../scripts/lib/components.ts';
import { readLinks } from '../../../docs/src/doc/links.ts';
import { brandStyle } from './atolye/markalar.ts';
import { bench, tallText } from './atolye/tezgah.ts';
import { brandFacts, chainsFrom, iconNames, mapFrom, type WorkshopData } from './atolye/veri.ts';
import { answered } from './cevaplar/bolum.ts';
import { screenModules, versionsIn } from './kurulum/kod.ts';
import { barred, withPhone } from './kurulum/sayfa.ts';
import { libraryStyle, ownStyle, scripts, small, styleFor, type Scripts, type Virtual } from './paket.ts';

/** Yazılmaya hazır sayfa: gövdesi burada değişir. */
interface Leaf {
  page: { path: string; source: string };
  up: string;
  html: string;
}
type Write = (path: string, content: string | Uint8Array) => void;

const folder = 'varlik/canli/';
/** Bir sayfanın indirdiği en büyük boy, gzip KB. Betik ve stil birlikte; yazı tipini sayfa zaten taşır. */
const limits = { atolye: 190, kurulum: 190, cevaplar: 190 };

export async function live(leaves: Leaf[], write: Write): Promise<string> {
  const leaf = (path: string) => {
    const found = leaves.find(({ page }) => page.path === path);
    if (!found) throw new Error(`${path} yok: canlı parça konacağı sayfayı bulamadı`);
    return found;
  };
  /** Dosyayı içeriğinin adıyla yazar, kendi klasöründeki adını döner. */
  const put = (name: string, content: string) => {
    const file = `${name}.${createHash('sha256').update(content).digest('hex').slice(0, 8)}.css`;
    write(folder + file, content);
    return file;
  };
  const weigh = (text: string) => gzipSync(text).length;

  const facts = brandFacts();
  const links = await readLinks();
  const chains = chainsFrom(links);
  const icons = iconNames(Object.keys(allIcons));
  const brandRules = ownStyle('atolye/kartlar.css');
  const others = await Promise.all(facts.brands.slice(1).map(async ({ id, name }) => {
    const { css, fonts } = await brandStyle(id, `${brandRules}\n${await buttonStyle()}`);
    for (const font of fonts) write(folder + font.name, readFileSync(font.from));
    return { id, name, style: put(`marka-${id}`, css) };
  }));
  const data: WorkshopData = { chains, map: mapFrom(links), iconCount: Object.keys(allIcons).filter((name) => name.endsWith('Icon')).length, brands: [facts.brands[0]!, ...others] };
  const first = leaf('baslangic/ilk-ekran.md');
  const versions = versionsIn(first.page.source);
  const modules: Virtual = {
    ...screenModules(versions),
    atolye: { loader: 'ts', code: `import { ${icons.join(', ')} } from '@ds/icons';\nexport const icons = { ${icons.join(', ')} };\nexport const data = ${JSON.stringify(data)};` },
  };
  // Her sayfa kendi derlemesidir: ortak dosyada öbür sayfaların parçaları da dururdu, ana sayfa onları boşuna indirirdi.
  const [home, build, choice] = await Promise.all([
    scripts({ atolye: 'atolye/giris.ts', kartlar: 'atolye/kartlar.tsx' }, modules),
    scripts({ kurulum: 'kurulum/giris.ts', telefon: 'kurulum/telefon.tsx' }, modules),
    scripts({ cevaplar: 'cevaplar/giris.ts', sinif: 'cevaplar/sinif.tsx' }, modules),
  ]);
  for (const { files } of [home, build, choice]) for (const [name, content] of files) write(folder + name, content);
  /** Çerçevede açılan ekran: kendi sayfası, kendi stili. Zemini ilk karede de kitabın temasındadır. */
  const faces = await small(readFileSync(`${root}packages/art/generated/assets/font/fonts.css`, 'utf8').replaceAll('url("./', 'url("../'));
  const frame = async (made: Scripts, name: 'telefon' | 'sinif', own: string) => {
    const css = faces + (await styleFor(made.code(name), ownStyle(own)));
    const scheme = '<script>document.documentElement.style.colorScheme=getComputedStyle(parent.document.documentElement).colorScheme</script>';
    write(`${folder}${name}.html`, `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>${name === 'telefon' ? 'QuestionScreen' : 'Class 4B'}</title>${scheme}<link rel="stylesheet" href="${put(name, css)}"><script type="module" src="${made.entry(name)}"></script></head><body></body></html>`);
    return weigh(css);
  };

  // ─── Ana sayfa ───────────────────────────────────────────────────
  const landing = leaf('README.md');
  const at = landing.up + folder;
  const colors = chains.map(({ token }) => `var(--ds-${token.replaceAll('.', '-')})`).join(' ');
  const parts = await styleFor(`${home.code('kartlar')} ${colors}`, brandRules);
  const cards = put('kartlar', parts);
  const sheet = `<link rel="stylesheet" href="${at}${put('atolye', await small(ownStyle('atolye/atolye.css')))}">`;
  landing.html = bench(tallText(landing.html, landing.up), facts, { sheet: at + cards, script: at + home.entry('atolye') }).replace('<section class="bolum"><h2 id="bolumler"', (open) => sheet + open);
  if (!landing.html.includes(sheet)) throw new Error('kitap/README.md: "Bölümler" başlığı yok, kartların stili konamadı');

  // ─── 30 dakikada soru ekranı ─────────────────────────────────────
  const phone = await frame(build, 'telefon', 'kurulum/telefon.css');
  const beside = first.up + folder;
  first.html = withPhone(barred(first.html, versions), { sheet: beside + put('kurulum', await small(ownStyle('kurulum/kurulum.css'))), script: beside + build.entry('kurulum'), phone: `${beside}telefon.html` });

  // ─── Açılır katman ───────────────────────────────────────────────
  const room = await frame(choice, 'sinif', 'cevaplar/sinif.css');
  const group = leaf('bilesenler/grup-acilir-katman.md');
  const there = group.up + folder;
  group.html = answered(group.html, { sheet: there + put('cevaplar', await small(ownStyle('cevaplar/cevaplar.css'))), script: there + choice.entry('cevaplar'), screen: `${there}sinif.html` });

  const sizes = {
    atolye: home.weight('atolye', ['kartlar']) + weigh(parts),
    kurulum: build.weight('kurulum') + build.weight('telefon') + phone,
    cevaplar: choice.weight('cevaplar') + choice.weight('sinif') + room,
  };
  const report = Object.entries(sizes).map(([name, bytes]) => `${name} ${(bytes / 1024).toFixed(1)} KB`);
  const over = Object.entries(sizes).filter(([name, bytes]) => bytes > limits[name as keyof typeof limits] * 1024);
  if (over.length) throw new Error(`Canlı parça sınırı aştı (gzip): ${report.join(', ')}. Sınırlar: ${JSON.stringify(limits)} KB.`);
  return report.join(', ');
}

/** Markalar kartının okuduğu token'lar butonun stilinden çıkar. */
const buttonStyle = () => libraryStyle(readFileSync(`${root}packages/react/src/Button/Button.tsx`, 'utf8'));
