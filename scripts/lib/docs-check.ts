// Belge verisini denetler: 11 bölüm dolu mu, dil kurallarına uyuyor mu, adı geçen token ve bileşen var mı?
import { spawnSync } from 'node:child_process';
import { existsSync, globSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import ts from 'typescript';
import { brandSpelling, childWords, countWords, longDash, sentences, wordLimits } from '@ds/lint/words';
import type { ComponentDoc, ScreenDoc } from '../../apps/docs/src/doc.ts';
import { shared, sizeTable, unmeasured, type Token } from '../../apps/docs/src/doc/sizes.ts';
import { stateRows, stateStories } from '../../apps/docs/src/doc/states.ts';
import { readApi } from './api.ts';
import { components, root, type Component } from './components.ts';

/** Tek başına "sen" diyenler: adıl, koşul ("istiyorsan"), kip ("verirsin") ve ortaç ("kurduğun"). "Gelsin", "göstersin" üçüncü kişidir, "yastığın" bir addır. */
const informal = new RegExp(
  `(?<!\\p{L})(?:${[
    'sen(?:i|de|den|in|inle|ce)?|sana|kendin',
    '\\p{L}+(?:yor|[aeıiuü]r|m[ae]z|[ae]c[ae]k|m[ıiuü]ş|m[ae]l[ıi]y|[dt][ıiuü]y)s[ae]n',
    '\\p{L}+(?:yor|m[ae]z|[ae]c[ae]k|m[ıiuü]ş|m[ae]l[ıi]|(?<!be)l[ıiuü]r|[oöıiuü]r[ıiuü]r)s[ıiuü]n',
    '\\p{L}*[aeıioöuü]\\p{L}+(?<!göst|çık|akt|uy|on|kop|baş)[ae]rs[ıi]n',
    '(?!yastı)\\p{L}+(?:[aeıioöuüylmnrgğbvzj]d|[çfhkpsşt]t)[ıiuü]ğ[ıiuü]n',
    '\\p{L}+[ae]c[ae]ğ[ıi]n',
  ].join('|')})(?!\\p{L})`,
  'iu',
);
const verbs = 'aç|al|anlat|ayır|bağla|bak|bas|başla|bekle|bırak|bul|çağır|çevir|çiz|değiştir|dene|denetle|dokun|doldur|dön|ekle|geç|gel|gez|git|göster|ilerle|indir|işaretle|kaldır|kapat|kaydet|kaydır|kes|koy|kullan|kur|sakla|seç|sil|sor|söyle|süz|topla|tut|uygula|üret|ver|yap|yükle';
/** Cümlenin sonunda çıplak kalınca "sen" diyen fiil: "ekrana yaz", "soru sorma". "Uygulama", "silme" ve beceri adları (okuma, yazma) addır. */
const order = new RegExp(`(?<!\\p{L})(?!(?:uygulama|silme)$)(?:(?:${verbs})(?:ma|me)?|oku|yaz|dinle|konuş)$`, 'iu');
/**
 * Yetişkine "sen" diyen söz; belge okura "siz" der. Tırnak ve kod içindeki örnek metindir, iki noktadan sonraki dizi ("kapat, geri, dinle") kumanda adıdır.
 * `label`: kısa ve noktasızsa düğmenin adı sayılır ("Parçaları göster").
 */
export function informalWord(text: string, label = false): string | undefined {
  const plain = text.replace(/`[^`]*`|"[^"]*"|“[^”]*”/g, '0').replace(/\s+/g, ' ');
  const [found] = informal.exec(plain) ?? [];
  if (found) return found;
  for (const [, sentence = '', end = ''] of plain.matchAll(/([^.;!?]+)([.;!?]|$)/g)) {
    const [said = '', list] = sentence.split(':');
    if (label && !end && list === undefined && said.trim().split(' ').length < 5) continue;
    const parts = said.split(',').map((part) => part.trim());
    for (const [index, part] of parts.entries()) {
      const [verb] = order.exec(part) ?? [];
      // "Yalnızca kapat, geri ve dinle durur": virgülle süren ad dizisi emir değildir.
      if (verb && (index === parts.length - 1 ? parts.length > 1 || verb !== part : part.includes(' ') && !/yalnızca \p{L}+$/iu.test(part))) return verb;
    }
  }
}

const address = (prose: string[], label = false): string[] =>
  prose.flatMap((text) => {
    const word = informalWord(text, label);
    return word ? [`okura "siz" denir, "${word}" sen diyor: "${text.trim().slice(0, 80)}"`] : [];
  });

/** Belgenin kendi sayfaları ve kitabın elle yazılan sayfaları okura "siz" der. Üretilen sayfanın metni kaynağında, `checkDocs` içinde denetlenir. */
export function checkAddress(): string[] {
  const read = (file: string, line: number, text: string) => address(text.trim().includes(' ') ? [text] : [], true).map((problem) => `${file}:${line}: ${problem}`);
  const pages = globSync('apps/docs/src/{pages,doc}/**/*.{ts,tsx}', { cwd: root }).flatMap((file) => {
    const source = ts.createSourceFile(file, readFileSync(root + file, 'utf8'), ts.ScriptTarget.Latest, true);
    const found: string[] = [];
    const visit = (node: ts.Node): void => {
      if (ts.isStringLiteralLike(node) || ts.isJsxText(node) || ts.isTemplateHead(node) || ts.isTemplateMiddleOrTemplateTail(node)) found.push(...read(file, source.getLineAndCharacterOfPosition(node.getStart()).line + 1, node.text));
      ts.forEachChild(node, visit);
    };
    visit(source);
    return found;
  });
  const book = globSync('kitap/**/*.md', { cwd: root }).flatMap((file) => {
    const text = readFileSync(root + file, 'utf8');
    if (/^uretildi:/m.test(text)) return [];
    const prose = text.replace(/^```[\s\S]*?^```/gm, (code) => code.replace(/.+/g, ''));
    return prose.split('\n').flatMap((line, index) => line.replace(/<[^>]*>/g, '|').replace(/\]\([^)]*\)|[*_[]/g, ' ').split('|').flatMap((cell) => read(file, index + 1, cell)));
  });
  return [...pages, ...book];
}

/** Yetişkinin okuduğu metin: cümle boyu, uzun çizgi, marka adı. */
function language(prose: string[]): string[] {
  return prose.flatMap((text) => [
    ...sentences(text).filter((sentence) => countWords(sentence) > wordLimits.adult).map((sentence) => `cümle ${countWords(sentence)} kelime, en çok ${wordLimits.adult}: "${sentence.slice(0, 80)}…"`),
    ...(longDash.test(text) ? [`uzun çizgi kullanma: "${text.slice(0, 60)}…"`] : []),
    ...(brandSpelling?.test(text) ? [`marka adı yanlış: "${text.slice(0, 60)}…"`] : []),
  ]);
}

/** Paketlerin dışa aktardığı her ad: bileşen, parçası, tipi, ikonu. Girişten başlanır, içeride kalan yardımcı sayılmaz. */
const exportedNames = (() => {
  const names = new Set<string>();
  const seen = new Set<string>();
  const open = (path: string) => {
    if (seen.has(path) || !existsSync(path)) return;
    seen.add(path);
    const text = readFileSync(path, 'utf8');
    for (const [, name] of text.matchAll(/^export (?:declare )?(?:async )?(?:const|function|class|interface|type|enum) (\w+)/gm)) names.add(name!);
    for (const [, list] of text.matchAll(/^export (?:type )?\{([^}]*)\}/gm)) for (const item of list!.split(',')) names.add(item.trim().split(' ').at(-1)!);
    for (const [, next] of text.matchAll(/^export \* from '(\.[^']+)'/gm)) open(resolve(dirname(path), next!));
  };
  for (const name of ['react', 'react-native', 'core', 'icons', 'art', 'motion', 'player', 'brand']) open(`${root}packages/${name}/src/index.ts`);
  return names;
})();
/** Belgenin andığı ama bizim dışa aktarmadığımız adlar. Yenisi gerekçesiyle eklenir. */
const foreignNames: Record<string, string> = {
  SafeAreaProvider: 'react-native-safe-area-context paketinin sağlayıcısı: uygulamanın kökünde bir kez durur',
  Root: 'kurulum sayfasında kurulan uygulamanın kendi kök bileşeni',
  TofyGo: 'uygulamanın adı, bileşen değil',
  Tofy: 'ayının adı, bileşen değil',
};
/** Kod biçiminde, büyük harfle başlayan her ad gerçekten vardır: `Alert`, `<Alert>`, `Alert tone="info"`. Okur olmayan bileşeni aramaz. */
export function unknownNames(prose: string[]): string[] {
  const named = prose.flatMap((text) => [...text.matchAll(/`<?([A-Z]\w*[a-z]\w*)[^`\n]*`/g)].map(([, name]) => name!));
  return [...new Set(named)].filter((name) => !exportedNames.has(name) && !Object.hasOwn(foreignNames, name)).map((name) => `"${name}" diye bir bileşen ya da tip yok. Başka paketinse foreignNames listesine nedeniyle ekle (scripts/lib/docs-check.ts)`);
}

/** Kopyalanacak kod iki platformda da çalışır: HTML öğesi ve kitaplık dışı içe aktarma yoktur. */
function portable(text: string): string[] {
  const allowed = /^(?:@ds\/(?:ui|icons|art)(?:\/|$)|react$|\.)/;
  return [
    ...[...text.matchAll(/(?<![\w)\]])<([a-z]\w*)[\s/>]/g)].map(([, tag]) => `HTML öğesi: <${tag}>`),
    ...[...text.matchAll(/^import .* from '([^']+)';/gm)].filter(([, from]) => !allowed.test(from!)).map(([, from]) => `içe aktarma: ${from}`),
  ];
}

/** Yazım kılavuzunun andığı kanca, bileşen ve sınıf kodda durmalı: ad değişince kılavuz eskir, yeni bileşen yanlış yazılır. */
export function checkGuide(): string[] {
  const code = globSync(['packages/{react,react-native,core}/src/**/*.{ts,tsx,css}', 'apps/docs/src/**/*.{ts,tsx}', 'packages/tokens/build/*.ts'], { cwd: root }).map((file) => readFileSync(`${root}/${file}`, 'utf8')).join('\n');
  const names = readFileSync(`${root}/docs/bilesen-yazimi.md`, 'utf8').matchAll(/`(use[A-Z]\w+|[A-Z][a-z]\w+|ds-[a-z]+(?:-[a-z]+)*)(?![\w-])/g);
  return [...new Set([...names].map(([, name]) => name!))].filter((name) => !new RegExp(`(?<![\\w-])${name}(?![\\w-])`).test(code)).map((name) => `docs/bilesen-yazimi.md: "${name}" kodda yok`);
}

/** O günü anlatan yazılar: araştırma, günlük, görev metni. Dosyalar taşınsa da olduğu gibi kalırlar. */
const history = /^docs\/(?:arastirma|olcumler)\/|^docs\/(?:BRIEF|SON-TUR|build-log|rapor|kabul-listesi)\.md$|^docs\/son-tur\/bulgular\.md$/;
/** Kılavuzlardaki örnek adlar: `packages/react/src/X/X.tsx`, `brands/acme`. */
const placeholder = /[*{}<>]|(?:^|\/)(?:X|x\.json|acme)(?:[/.]|$)/;

/** Derlemenin ürettiği yol (`dist`, `sheets`): Git'in yok saydığıdır, yeni kopyada henüz yoktur. Eğik çizgili hâli klasör kuralı için sorulur. */
const isOutput = (path: string) => spawnSync('git', ['check-ignore', '--no-index', path, `${path}/`], { cwd: root }).status === 0;

/** Güncel belgelerin andığı dosya ve klasörler depoda durmalı. */
export function checkPaths(): string[] {
  const documents = globSync(['*.md', 'docs/**/*.md', 'packages/*/README.md', 'apps/*/README.md', 'brands/**/*.md', 'kitap/**/*.md'], { cwd: root, exclude: ['**/node_modules/**', '**/dist/**'] });
  return documents.filter((file) => !history.test(file)).flatMap((file) => {
    const paths = readFileSync(root + file, 'utf8').matchAll(/(?<![\w./@-])((?:packages|apps|scripts|docs|brands|kitap)\/[\w./@*{}<>,-]*\w)/g);
    return [...new Set([...paths].map(([, path]) => path!))].filter((path) => !placeholder.test(path) && !existsSync(root + path) && !existsSync(`${root}${path}.md`) && !isOutput(path)).map((path) => `${file}: "${path}" depoda yok`);
  });
}

/** Sürüm notundaki eski adlar güncel belgede geçmez: kopyalanan kod derlenmez, aranan ton bulunmaz. */
export function checkOldNames(): string[] {
  const tables = readFileSync(`${root}kitap/surumler.md`, 'utf8').split('Eski adlar kalktı')[1]!.split('\n## ')[0]!.split(/^`(\w+)` tonları/m);
  const [names = '', owner = '', tones = ''] = tables;
  const cells = (table: string) => [...table.matchAll(/^\| ([^|]*`[^|]+) \|/gm)].map((match) => match[1]!);
  const quoted = (text: string) => [...text.matchAll(/`([^`]+)`/g)].map((match) => match[1]!.replace(/\/\*$/, ''));
  /** "`Surface` ve `SafeAreaScreen` içinde `paw`": `paw` tek başına başka bir işin adı da olabilir, yalnızca sahibinin yanında aranır. */
  const old: { name: string; holders?: string[] }[] = [
    ...cells(names).flatMap((cell) => {
      const [before = '', after] = cell.split(/ (?:içinde|dosyasında) /);
      return after === undefined ? quoted(before).map((name) => ({ name })) : quoted(after).map((name) => ({ name, holders: quoted(before) }));
    }),
    ...cells(tones).map((cell) => ({ name: cell.replaceAll('`', ''), holders: [owner] })),
  ];
  const documents = globSync(['*.md', 'docs/bilesen-yazimi.md', 'kitap/**/*.md', 'apps/docs/src/**/*.{ts,tsx}'], { cwd: root }).filter((file) => file !== 'kitap/surumler.md');
  return documents.flatMap((file) =>
    readFileSync(root + file, 'utf8').split('\n').flatMap((line, index) =>
      old.filter(({ name, holders }) => (holders ? line.includes(`\`${name}\``) && holders.some((holder) => line.includes(holder) || file.includes(`/${holder}/`)) : /[A-Z/]/.test(name) ? new RegExp(`(?<![\\w-])${name}(?![\\w-])`).test(line) : line.includes(`\`${name}\``))).map(({ name }) => `${file}:${index + 1}: "${name}" eski ad, yenisi kitap/surumler.md içinde`),
    ),
  );
}

/**
 * Marka kuralı: iki kartın arası 32 px'tir (`space.lg`). Kartları dizen `Stack`, `Grid` ve ekranın kendisi buna göre okunur.
 * Basılan kart (`onPress`, `href`) sayılmaz: "Where first?" gibi bir seçimin kartları tek gruptur, 16 px arayla durur.
 */
export function tightCards(code: string): string[] {
  const source = ts.createSourceFile('ekran.tsx', code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const problems: string[] = [];
  const opening = (node: ts.JsxElement | ts.JsxSelfClosingElement) => (ts.isJsxElement(node) ? node.openingElement : node);
  const nameOf = (node: ts.JsxElement | ts.JsxSelfClosingElement) => opening(node).tagName.getText();
  const prop = (node: ts.JsxElement | ts.JsxSelfClosingElement, name: string) => opening(node).attributes.properties.find((entry): entry is ts.JsxAttribute => ts.isJsxAttribute(entry) && entry.name.getText() === name);
  /** `page === 'report' && …`: aynı sorunun iki yanıtı aynı anda görünmez. Sorulanı verir. */
  const askedOf = (node: ts.Node) => (ts.isBinaryExpression(node) && ts.isBinaryExpression(node.left) && node.left.operatorToken.kind === ts.SyntaxKind.EqualsEqualsEqualsToken ? node.left.left.getText() : null);
  const bare = (node: ts.Node): ts.Node => ((ts.isJsxExpression(node) || ts.isParenthesizedExpression(node)) && node.expression ? bare(node.expression) : node);
  /** Aralarını dıştaki kabın verdiği kartlar. İçinde kart dizen `Stack` tek parçadır, listeden çizilen kart birden çoktur. */
  const parts = (outer: ts.Node): number => {
    const node = bare(outer);
    if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) {
      const name = nameOf(node);
      if (name === 'Card' || name === 'ReportCard' || (name === 'Surface' && prop(node, 'rounded'))) return prop(node, 'onPress') || prop(node, 'href') ? 0 : 1;
      return (name === 'Stack' || name === 'Grid') && ts.isJsxElement(node) ? Math.min(1, among(node.children)) : 0;
    }
    if (ts.isJsxFragment(node)) return among(node.children);
    if (ts.isConditionalExpression(node)) return Math.max(parts(node.whenTrue), parts(node.whenFalse));
    if (ts.isBinaryExpression(node)) return parts(node.right);
    if (ts.isCallExpression(node) && node.expression.getText().endsWith('.map')) return node.arguments.some((made) => ts.isArrowFunction(made) && parts(made.body) > 0) ? 2 : 0;
    return 0;
  };
  const among = (children: readonly ts.Node[]): number => {
    const either = new Map<string, number>();
    const always = children.reduce((sum, child) => {
      const asked = askedOf(bare(child));
      if (asked === null) return sum + parts(child);
      either.set(asked, Math.max(either.get(asked) ?? 0, parts(child)));
      return sum;
    }, 0);
    return [...either.values()].reduce((sum, count) => sum + count, always);
  };
  const visit = (node: ts.Node): void => {
    if (ts.isJsxElement(node) && among(node.children) > 1) {
      const name = nameOf(node);
      const gap = prop(node, 'gap')?.initializer;
      if (name === 'SafeAreaScreen') problems.push('kartlar doğrudan ekranın içinde alt alta: `<Stack gap="lg">` içine koyun');
      else if ((name === 'Stack' || name === 'Grid') && !(gap && ts.isStringLiteral(gap) && ['lg', 'xl', '2xl'].includes(gap.text))) problems.push(`${name} kartları dar diziyor: gap="lg" (32 px) olmalı`);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return problems;
}

/** Örnek ekranlar: belgesinin dili ve kodunun iki platforma da uygunluğu. */
export async function checkScreens(): Promise<string[]> {
  const folder = `${root}apps/docs/src/screens`;
  const problems = await Promise.all(
    readdirSync(folder, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map(async ({ name }) => {
      const { default: doc } = (await import(`${folder}/${name}/${name}.doc.ts`)) as { default: ScreenDoc };
      const stories = readFileSync(`${folder}/${name}/${name}.stories.tsx`, 'utf8');
      return [
        ...language([doc.summary, ...doc.tryIt, ...doc.why.map(({ text }) => text)]),
        // Özet çocuğun yaptığını onun diliyle sayar ("Kelimeyi dinle, sonra söyle"); okura seslenen kalanıdır.
        ...address([...doc.tryIt, ...doc.why.map(({ text }) => text)]),
        ...unknownNames([doc.summary, ...doc.tryIt, ...doc.why.map(({ text }) => text)]),
        ...(doc.tryIt.length < 3 ? ['tryIt en az üç adım ister'] : []),
        ...(doc.why.length < 3 ? ['why en az üç gerekçe ister'] : []),
        ...(doc.views ?? []).filter(({ story }) => !stories.includes(`export const ${story}:`)).map(({ story }) => `"${story}" diye bir hikâye yok`),
        ...portable(readFileSync(`${folder}/${name}/${name}.tsx`, 'utf8')),
        ...globSync(`${folder}/${name}/!(*.stories|*.doc).tsx`).flatMap((file) => tightCards(readFileSync(file, 'utf8'))),
      ].map((problem) => `ekran ${name}: ${problem}`);
    }),
  );
  return problems.flat();
}

/** Her sayfanın davranış bölümünde aranan dört konu. Geçerli olmayan konu da yazılır: "Yoktur, çünkü…". */
export const topics: [name: string, test: RegExp][] = [
  ['Dar kap, Dar ekran ya da Dar pencere', /^Dar (?:kap|ekran|pencere)$/],
  ['Uzun metin (Uzun ad, Uzun içerik…)', /^Uzun /],
  ['Boş hâl', /^Boş hâl$/],
  ['Hata hâli', /^Hata hâli$/],
];
export const missingTopics = (behavior: ComponentDoc['behavior']): string[] => topics.filter(([, test]) => !behavior.some(({ topic, text }) => test.test(topic) && text.trim())).map(([name]) => name);

/** Bileşenin kendi kodu ve içe aktardığı her dosya: kodu ve stili. */
function webSource(name: string): string {
  const seen = new Map<string, string>();
  const open = (path: string) => {
    if (seen.has(path) || !existsSync(path)) return;
    const text = readFileSync(path, 'utf8');
    seen.set(path, text);
    const style = path.replace(/\.tsx$/, '.css');
    if (style !== path) open(style);
    for (const [, next] of text.matchAll(/from '(\.[^']+)'|import '(\.[^']+)'/g)) if (next) open(new URL(next, `file://${path}`).pathname);
  };
  open(`${root}packages/react/src/${name}/${name}.tsx`);
  const code = [...seen.values()].join('\n');
  // Stiller içe aktarılmaz, `styles.css` ile gelir: sınıfı kullanılan dosya bileşenindir.
  const styles = globSync('packages/react/src/*/*.css', { cwd: root }).map((file) => readFileSync(root + file, 'utf8'));
  const shared = styles.filter((css) => [...css.matchAll(/^\.(ds-[\w-]+)/gm)].some(([, name]) => new RegExp(`\\b${name}\\b(?!-)`).test(code)));
  return [code, ...shared].join('\n');
}

/** Sayfanın kendisinin çizdikleri: boy tablosu eksik kalmasın, ödünç alınan token gerçekten okunsun, basılan bileşenin hâl sırası olsun. */
export function checkViews(targets: Component[], tokens: Token[]): string[] {
  const problems: string[] = [];
  const api = readApi(targets.map((c) => c.name));
  for (const c of targets) {
    const part = api[c.name]!.parts.find((entry) => entry.name === c.name) ?? api[c.name]!.parts[0]!;
    const size = part.props.find((prop) => prop.name === 'size');
    const table = sizeTable(c.name, c.id, size, tokens, c.audience);
    if (size?.values && size.values.length > 1 && !table && !unmeasured[c.name]) problems.push(`${c.name}: boyu var, boy tablosu boş. apps/docs/src/doc/sizes.ts içindeki sütunlara bak`);
    if (table?.rows.some(({ cells }) => cells.every((cell) => !cell))) problems.push(`${c.name}: boy tablosunda bütün hücreleri boş bir satır var`);
    if (!c.web) continue;
    const source = webSource(c.name);
    for (const token of Object.values(shared[c.name] ?? {}).flatMap((entry) => (typeof entry === 'string' ? [entry] : Object.values(entry)))) {
      const variable = `--ds-${token.replaceAll('.', '-').replace(/-?\*.*$/, '')}`;
      if (!source.includes(variable)) problems.push(`${c.name}: boy tablosu \`${token}\` gösteriyor ama bileşen onu okumuyor. apps/docs/src/doc/sizes.ts`);
    }
    const own = readFileSync(`${root}packages/react/src/${c.name}/${c.name}.tsx`, 'utf8');
    const row = stateRows[c.name];
    // Fieldset alanları toplar, kendisi yazılmaz.
    if (!row && (/\bds-press\b/.test(own) || /\b(?:FieldBox|useField)\b.*internal\/field\.tsx/.test(own) && c.name !== 'Fieldset')) problems.push(`${c.name}: basılıyor ya da yazılıyor ama hâl sırası yok. apps/docs/src/doc/states.ts`);
    for (const [, name] of `${row?.target ?? ''} ${row?.narrow ?? ''}`.matchAll(/\.(ds-[\w-]+)/g)) if (!source.includes(name!)) problems.push(`${c.name}: hâl sırası olmayan bir parçayı arıyor: .${name}. apps/docs/src/doc/states.ts`);
  }
  return problems;
}

/** Paylaşılan seçenek listeleri: `speakPhases.map(…)` yazan hikâye listedeki her durumu gösterir. */
const lists = new Map(
  globSync('packages/core/src/components/*.ts', { cwd: root }).flatMap((file) =>
    [...readFileSync(root + file, 'utf8').matchAll(/export const (\w+) = \[([^\]]*)\]/g)].map(([, name, values]) => [name!, [...values!.matchAll(/'([\w-]+)'/g)].map(([, value]) => value!)] as const),
  ),
);
/** Hikâye dosyası ve yanından içe aktardığı yardımcılar. */
function storySource(path: string, seen = new Set<string>()): string {
  if (seen.has(path) || !existsSync(path)) return '';
  seen.add(path);
  const text = readFileSync(path, 'utf8');
  return [text, ...[...text.matchAll(/from '(\.[^']+\.tsx?)'/g)].map(([, next]) => storySource(resolve(dirname(path), next!), seen))].join('\n');
}

/** Matristeki her durumun bir hikâyesi vardır. Adından bulunmayan durumun hikâyesi `stateStories` içinde yazar. */
export function checkStates(targets: Component[]): string[] {
  const problems: string[] = [];
  for (const { name, states } of targets) {
    const folder = `${root}apps/docs/src/components/${name}`;
    const files = existsSync(folder) ? readdirSync(folder).filter((file) => file.endsWith('.stories.tsx')) : [];
    if (files.length === 0) continue;
    const source = files.map((file) => storySource(`${folder}/${file}`)).join('\n');
    const stories = new Set([...source.matchAll(/export const (\w+): Story\b/g)].map(([, story]) => story!));
    const pointed = stateStories[name] ?? {};
    for (const [state, story] of Object.entries(pointed)) {
      if (!states.includes(state)) problems.push(`${name}: \`stateStories\` matriste olmayan bir durumu gösteriyor: ${state}`);
      if (!stories.has(story)) problems.push(`${name}: "${state}" durumunun hikâyesi yok: ${story}`);
    }
    for (const state of states) {
      // Üzerinde, odaklı ve basılı hâlleri belge sayfasındaki hâl sırası çizer; eksiğini `checkViews` söyler.
      if (['hover', 'focus', 'pressed'].includes(state) || pointed[state]) continue;
      const camel = state.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());
      const shown = new RegExp(`\\b${camel}\\b|['"]${state}['"]|: Story\\b.*\\b${camel}\\b|export const ${camel[0]!.toUpperCase()}${camel.slice(1)}\\b`).test(source);
      const listed = [...lists].some(([list, values]) => values.includes(state) && new RegExp(`\\b${list}\\b`).test(source));
      if (!shown && !listed) problems.push(`${name}: "${state}" durumunun hikâyesi yok. Hikâye ekle ya da \`stateStories\` içinde göster (apps/docs/src/doc/states.ts)`);
    }
  }
  return problems;
}

export async function checkDocs(targets: Component[]): Promise<string[]> {
  const meta = JSON.parse(readFileSync(`${root}packages/tokens/dist/meta.json`, 'utf8')) as Token[];
  const tokens = new Set(meta.map((token) => token.id));
  const names = new Set(components.map((c) => c.name).concat('AppProvider'));
  const problems: string[] = [...checkViews(targets, meta), ...checkStates(targets)];
  for (const c of targets) {
    const base = `${root}apps/docs/src/components/${c.name}/${c.name}`;
    const say = (text: string) => problems.push(`${c.name}.doc.ts: ${text}`);
    if (!existsSync(`${base}.doc.ts`)) {
      say('dosya yok');
      continue;
    }
    const doc = ((await import(`${base}.doc.ts`)) as { default: ComponentDoc }).default;
    const suffix = c.web && c.native ? '' : c.web ? '.web' : '.native';

    if (sentences(doc.summary).length !== 1) say('summary tek cümle olmalı');
    if (doc.when.length < 2) say('when en az iki madde ister');
    if (doc.whenNot.length < 2) say('whenNot en az iki madde ister');
    if (doc.anatomy.parts.length < 1) say('anatomy boş');
    if (doc.rules.length < 3) say('rules en az üç doğru-yanlış çifti ister');
    for (const topic of missingTopics(doc.behavior)) say(`behavior içinde "${topic}" konusu yok. Geçerli değilse nedenini tek cümleyle yaz: "Yoktur: …"`);
    if (doc.writing.rules.length < 1 && doc.writing.examples.length < 1) say('writing boş');
    if (doc.accessibility.says.length < 1) say('accessibility.says boş: ekran okuyucunun söylediği cümle');
    if (doc.related.length < 1) say('related boş');
    for (const audience of c.audience) if (doc.writing.rules.length && !doc.writing.examples.some((example) => example.audience === audience)) say(`writing.examples içinde "${audience}" örneği yok`);

    const prose = [doc.summary, ...doc.when, ...doc.whenNot.map((x) => x.text), ...doc.anatomy.parts.map((x) => x.text), ...doc.rules.flatMap((x) => [x.do, x.dont, x.why]), ...doc.behavior.map((x) => x.text), ...doc.motion.moments.flatMap((x) => [x.when, x.what]), ...doc.writing.rules, ...doc.accessibility.keyboard.map((x) => x.does), ...(doc.accessibility.notes ?? [])];
    language(prose).forEach(say);
    address(prose).forEach(say);
    address(doc.behavior.map(({ topic }) => topic), true).forEach(say);
    unknownNames(prose).forEach(say);
    const example = `${base}${suffix}.example.tsx`;
    if (existsSync(example)) portable(readFileSync(example, 'utf8')).forEach((problem) => say(`örnekte ${problem}`));
    for (const { audience, good } of doc.writing.examples) {
      if (audience === 'child' && childWords.test(good)) say(`çocuğa denmeyen kelime: "${good}"`);
      if (audience === 'child') for (const sentence of sentences(good)) if (countWords(sentence) > wordLimits.child) say(`çocuk cümlesi en çok ${wordLimits.child} kelime: "${good}"`);
    }
    for (const name of [...doc.related, ...doc.whenNot.flatMap((x) => (x.use ? [x.use] : []))]) if (!names.has(name)) say(`"${name}" diye bir bileşen yok`);
    if (doc.related.includes(c.name)) say('related kendisini göstermez');
    for (const token of doc.motion.moments.flatMap((x) => x.tokens)) if (!tokens.has(token)) say(`"${token}" diye bir token yok`);
    for (const [prop, options] of Object.entries(doc.retired ?? {})) {
      const known = readApi([c.name])[c.name]!.parts.flatMap(({ props }) => props).find(({ name }) => name === prop)?.values;
      for (const option of Object.entries(options).flat()) if (!known?.includes(`'${option}'`)) say(`\`${prop}\` prop'unun "${option}" diye bir seçeneği yok`);
    }

    const rulesFile = `${base}${suffix}.rules.tsx`;
    if (existsSync(rulesFile)) {
      const text = readFileSync(rulesFile, 'utf8');
      const drawn = [...text.matchAll(/^ {2}'?([\w-]+)'?: \{\n? *(?:\n|\s)*do:/gm)].map(([, id]) => id!);
      for (const { id } of doc.rules) if (!drawn.includes(id)) say(`"${id}" kuralının çizimi ${c.name}${suffix}.rules.tsx içinde yok`);
      for (const id of drawn) if (!doc.rules.some((rule) => rule.id === id)) say(`"${id}" çizilmiş ama belgede kuralı yok`);
    }
    const stories = `${base}${suffix}.stories.tsx`;
    if (existsSync(stories)) {
      const text = readFileSync(stories, 'utf8');
      const exported = [...text.matchAll(/^export const (\w+)/gm)].map(([, name]) => name!);
      if (!exported.includes('Overview')) say('Overview hikâyesi yok');
      if (!text.includes(`id: '${c.id}'`)) say(`hikâyenin kimliği id: '${c.id}' olmalı`);
      if (!text.includes(`title: 'Bileşenler/${c.group}/${c.name}'`)) say(`hikâyenin yeri title: 'Bileşenler/${c.group}/${c.name}' olmalı`);
      for (const story of [doc.anatomy.story, doc.motion.story, ...doc.motion.moments.map((moment) => moment.story)]) if (story && !exported.includes(story)) say(`"${story}" diye bir hikâye yok`);
      if (!doc.anatomy.story && exported[0] === 'Overview') say('anatomy.story ver: ilk hikâye Overview olamaz');
    }
    if (c.motion !== 'Yok' && !c.motion.startsWith('Yok') && doc.motion.moments.length === 0) say(`matriste hareketi var ama belgede boş: ${c.motion}`);
  }
  return problems;
}
