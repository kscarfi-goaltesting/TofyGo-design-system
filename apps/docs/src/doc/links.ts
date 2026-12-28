// Bileşenlerin bağları koddan okunur: hangisi neyle kurulu, stili hangi token'ı hangi özellikte kullanıyor?
// Yalnızca derlemede koşar (`.storybook/data.ts`); sayfaya sonucu iner. Elle tutulan bir liste yoktur.
import { existsSync, globSync, readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, dirname, join, relative, resolve } from 'node:path';
import ts from 'typescript';
import { loadTokens, tokensDir, type ModeKey, type TokenRecord } from '../../../../packages/tokens/build/load.ts';
import { kebab } from '../kebab.ts';
import type { Ask, Links, Mode, Piece } from './links-types.ts';
import { asksOf, inOrder, momentsIn, type Asks } from './moments-read.ts';

const root = new URL('../../../../', import.meta.url).pathname;
interface Node { type: string; parent?: Node; selector?: string }
interface Declaration extends Node { prop: string; value: string }
// PostCSS token paketinin bağımlılığıdır; belge ayrı bir sürüm taşımaz.
const postcss = createRequire(`${root}packages/tokens/package.json`)('postcss') as { parse(css: string): { walkDecls(visit: (declaration: Declaration) => void): void } };

type Platform = 'web' | 'native';
const libraries: Record<Platform, string> = { web: `${root}packages/react/src`, native: `${root}packages/react-native/src` };

/** Dosyadaki bir bildirim: işlev, sabit ya da sınıf. */
interface Part {
  file: string;
  /** Kendi dosyasındaki ya da içe aktardığı bildirimler: `dosya#ad`. */
  refs: string[];
  text: string;
  asks: Asks;
}

/** Bir kitaplığın bütün bildirimleri. Dosya değil bildirim izlenir: `StatusIcon`u kullanan bileşen, aynı dosyadaki alan kutusunu kullanmış sayılmaz. */
class Library {
  readonly src: string;
  private readonly parts = new Map<string, Part>();
  private readonly exported = new Map<string, string[]>();

  constructor(platform: Platform) {
    this.src = libraries[platform];
  }

  /** Dosya kimin? `Button/Button.tsx` bileşendir. `internal/field.tsx` temel parçadır: kendi çizimi ya da stili vardır. Kalanı araçtır. */
  owner(file: string): string | null {
    const [folder, name] = relative(this.src, file).split('/');
    if (!name || folder === '..') return null;
    if (folder !== 'internal') return folder!;
    const part = basename(name).replace(/\.tsx?$/, '');
    return name.endsWith('.tsx') || existsSync(join(this.src, 'internal', `${part}.css`)) ? `internal/${part}` : null;
  }

  entry(id: string): string | undefined {
    const name = id.replace('internal/', '');
    return ['tsx', 'ts'].map((end) => join(this.src, id === name ? name : 'internal', `${name}.${end}`)).find(existsSync);
  }

  /** Dosyayı bir kez okur, dışa açtığı bildirimleri döner. */
  private open(file: string): string[] {
    const known = this.exported.get(file);
    if (known) return known;
    const out: string[] = [];
    this.exported.set(file, out);
    const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const target = (from: string) => (from.startsWith('.') ? [resolve(dirname(file), from)].find(existsSync) : undefined);
    const names = new Map<string, () => string[]>();
    const own: { name: string; node: ts.Node; open: boolean }[] = [];
    for (const node of source.statements) {
      const open = ts.canHaveModifiers(node) && !!ts.getModifiers(node)?.some(({ kind }) => kind === ts.SyntaxKind.ExportKeyword);
      if (ts.isImportDeclaration(node) && node.importClause && !node.importClause.isTypeOnly) {
        const from = target((node.moduleSpecifier as ts.StringLiteral).text);
        const { namedBindings: list, name } = node.importClause;
        if (!from) continue;
        if (name) names.set(name.text, () => this.find(from, 'default'));
        if (list && ts.isNamespaceImport(list)) names.set(list.name.text, () => this.open(from));
        if (list && ts.isNamedImports(list)) for (const element of list.elements) if (!element.isTypeOnly) names.set(element.name.text, () => this.find(from, (element.propertyName ?? element.name).text));
      } else if (ts.isExportDeclaration(node) && node.moduleSpecifier && !node.isTypeOnly) {
        const from = target((node.moduleSpecifier as ts.StringLiteral).text);
        if (from) out.push(...this.open(from));
      } else if ((ts.isFunctionDeclaration(node) || ts.isClassDeclaration(node)) && node.name) own.push({ name: node.name.text, node, open });
      else if (ts.isVariableStatement(node)) for (const entry of node.declarationList.declarations) for (const name of bound(entry.name)) own.push({ name, node: entry, open });
      else if (ts.isExportAssignment(node)) own.push({ name: 'default', node, open: true });
    }
    for (const { name } of own) names.set(name, () => [`${file}#${name}`]);
    for (const { name, node, open } of own) {
      const refs = new Set<string>();
      const walk = (child: ts.Node): void => {
        if (ts.isTypeNode(child) || ts.isInterfaceDeclaration(child)) return;
        if (ts.isIdentifier(child) && names.has(child.text) && !isLabel(child)) for (const id of names.get(child.text)!()) refs.add(id);
        // `lazy(() => import('…'))`: sonradan inen parça da bileşenin parçasıdır.
        if (ts.isCallExpression(child) && child.expression.kind === ts.SyntaxKind.ImportKeyword) {
          const from = target((child.arguments[0] as ts.StringLiteral).text);
          if (from) for (const id of this.open(from)) refs.add(id);
        }
        ts.forEachChild(child, walk);
      };
      walk(node);
      refs.delete(`${file}#${name}`);
      this.parts.set(`${file}#${name}`, { file, refs: [...refs], text: stripped(node), asks: asksOf(node, (called) => names.get(called)?.() ?? []) });
      if (open) out.push(`${file}#${name}`);
    }
    return out;
  }

  private find(file: string, name: string): string[] {
    return this.open(file).filter((id) => id.endsWith(`#${name}`));
  }

  /** Paketten dışarı verilen adın bileşeni: `useToast` → Toast. */
  giver(name: string): string | null | undefined {
    const [part] = this.find(join(this.src, 'index.ts'), name);
    return part && this.owner(this.parts.get(part)!.file);
  }

  /**
   * Parçanın kendi kodu ve doğrudan kurulduğu parçalar.
   * `inside`: temel parçaların içine de girilir. Bileşenin sınıfları orada geçer: TextField'ın kutusunu `internal/field` çizer.
   */
  read(id: string, inside: boolean): { uses: string[]; text: string } {
    const entry = this.entry(id);
    const uses = new Set<string>();
    const seen = new Set<string>();
    const texts: string[] = [];
    const visit = (part: string, direct: boolean) => {
      if (seen.has(part)) return;
      seen.add(part);
      const { file, refs, text } = this.parts.get(part)!;
      texts.push(text);
      const mine = this.owner(file);
      for (const next of refs) {
        const other = this.owner(this.parts.get(next)!.file);
        // `AppProvider` her bileşenin çevresidir (tema, dil), içindeki bir parça değildir.
        if (other && other !== id && other !== mine && other !== 'AppProvider' && direct) uses.add(other);
        if (!other || other === id || other === mine) visit(next, direct);
        else if (inside && other.startsWith('internal/')) visit(next, false);
      }
    };
    if (entry) for (const part of this.open(entry)) visit(part, true);
    return { uses: [...uses].sort(), text: texts.join('\n') };
  }

  /** Bileşenin istediği ses ve titreşim anları: kendi kodu ve içindeki temel parçalar. İçindeki bileşen kendi anını kendi ister. */
  moments(id: string): string[] {
    const entry = this.entry(id);
    if (!entry) return [];
    const found = new Set<string>();
    const seen = new Set<string>();
    const near = (part: string) => {
      const owner = this.owner(this.parts.get(part)!.file);
      return !owner || owner === id || owner.startsWith('internal/');
    };
    const visit = (part: string) => {
      if (seen.has(part)) return;
      seen.add(part);
      const { refs, text, asks } = this.parts.get(part)!;
      for (const name of asks.names) found.add(name);
      for (const tool of asks.tools) if (near(tool)) found.add(this.parts.get(tool)!.asks.usual ?? '');
      if (asks.open) for (const name of valuesOf(id, text)) found.add(name);
      for (const next of refs) if (near(next)) visit(next);
    };
    for (const part of this.open(entry)) {
      visit(part);
      found.add(this.parts.get(part)!.asks.usual ?? '');
    }
    for (const [hook, names] of hooks()) if (this.read(id, true).text.includes(`${hook}(`)) names.forEach((name) => found.add(name));
    return inOrder(found);
  }
}

/** Adı koddan çıkmayan an: karakterinki hareketinin adını taşır, ötekiler prop'un değerleridir (`kind="correct"`). */
function valuesOf(id: string, text: string): string[] {
  if (text.includes('characterMotions')) return momentsIn(readFileSync(`${root}packages/brand/src/names.ts`, 'utf8')).filter((name) => name.startsWith('character-'));
  const types = `${root}packages/core/src/components/${id}.ts`;
  return existsSync(types) ? momentsIn(plain(readFileSync(types, 'utf8'))) : [];
}

let shared: [string, string[]][] | undefined;
/** Anı bileşenin yerine isteyen ortak kancalar: `useSpeech`, `usePassportOpening`. */
const hooks = () => (shared ??= globSync('*.ts', { cwd: `${root}packages/core/src/logic`, exclude: (file) => file.includes('.test.') }).flatMap((file) => {
  const text = plain(readFileSync(`${root}packages/core/src/logic/${file}`, 'utf8'));
  const names = inOrder([...text.matchAll(/\bmoment\('([\w-]+)'\)/g)].map(([, name]) => name!));
  return names.length ? [...text.matchAll(/^export (?:function|const) (use\w+)/gm)].map(([, hook]): [string, string[]] => [hook!, names]) : [];
}));

/** Bileşenin sayfasındaki sesler. Örneği bir kancayla kuruluysa (`useSpeech`) onun anları da sayılır. */
function momentsOf(name: string, web: Library, native: Library): Ask[] {
  const [here, there] = [web.moments(name), native.moments(name)];
  // Bir platformda parçanın kendisi, ötekinde içindeki buton çalar: ikisinde de duyulur, fark sayılmaz.
  const heard = (library: Library, id = name, seen = new Set<string>()): string[] => (seen.has(id) || !library.entry(id) ? [] : [...library.moments(id), ...library.read(id, true).uses.flatMap((inside) => heard(library, inside, seen.add(id)))]);
  const example = `${root}apps/docs/src/components/${name}/${name}.example.tsx`;
  const text = existsSync(example) ? readFileSync(example, 'utf8') : '';
  const helped = new Map(hooks().filter(([hook]) => text.includes(`${hook}(`)).flatMap(([hook, names]) => names.map((moment): [string, string] => [moment, hook])));
  return inOrder([...here, ...there, ...helped.keys()]).map((moment) => {
    const by = here.includes(moment) || there.includes(moment) ? undefined : helped.get(moment);
    const [onWeb, onPhone] = [heard(web), heard(native)].map((all) => all.includes(moment));
    return { name: moment, ...(by && { by }), ...(!by && onWeb !== onPhone && web.entry(name) && native.entry(name) && { only: onWeb ? 'web' as const : 'native' as const }) };
  });
}

const bound = (name: ts.BindingName): string[] => (ts.isIdentifier(name) ? [name.text] : name.elements.flatMap((element) => (ts.isBindingElement(element) ? bound(element.name) : [])));
/** `kutu.ad`, `{ ad: … }` ve `<X ad=…>` içindeki ad bir değişkeni göstermez. */
const isLabel = ({ parent, ...node }: ts.Identifier): boolean => (ts.isPropertyAccessExpression(parent) && parent.name.pos === node.pos) || (ts.isPropertyAssignment(parent) && parent.name.pos === node.pos) || ts.isJsxAttribute(parent);
/** Yorumda geçen sınıf adı kullanım değildir. */
const plain = (text: string) => text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '');
const stripped = (node: ts.Node) => plain(node.getText());

/** Seçicinin istediği sınıflar, seçenek seçenek: `.a:where(.b, .c)` → `[a, b]` ya da `[a, c]`. `:not(…)` bir şey istemez. `ds-*` bütün bileşenlerdir. */
function wanted(selector: string): string[][] {
  let left = selector.replace(/:not\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)/g, '');
  const inner = /:(?:where|is|has)\(((?:[^()]|\([^()]*\))*)\)/;
  const match = inner.exec(left);
  if (match) return split(match[1]!).flatMap((option) => wanted(left.replace(match[0], ` ${option} `)));
  left = left.replace(/\[class(?:\^|\*)=['"] ?ds-['"]\]/g, ' .ds-* ');
  return [[...left.matchAll(/\.(ds-(?:\*|[\w-]+))/g)].map(([, name]) => name!)];
}
/** Parantezin dışındaki virgüller. */
function split(list: string): string[] {
  let depth = 0;
  const parts = [''];
  for (const letter of list) {
    depth += letter === '(' ? 1 : letter === ')' ? -1 : 0;
    if (letter === ',' && depth === 0) parts.push('');
    else parts[parts.length - 1] += letter;
  }
  return parts;
}

interface Declared { classes: string[][]; property: string; value: string }
/** Bir stil dosyasındaki bütün bildirimler, hangi sınıflarla geçerli olduklarıyla. */
function declarations(css: string): Declared[] {
  const found: Declared[] = [];
  postcss.parse(css).walkDecls((declaration) => {
    let holder = declaration.parent;
    while (holder && holder.type !== 'rule') holder = holder.parent;
    // Karelerin (`from`, `50%`) seçicisinde sınıf yoktur; hareketin süresi zaten kendi kuralında geçer.
    const classes = split(holder?.selector ?? '').flatMap(wanted).filter((list) => list.length > 0);
    if (classes.length) found.push({ classes, property: declaration.prop, value: declaration.value });
  });
  return found;
}

const variables = (value: string) => [...value.matchAll(/var\(\s*(--[\w-]+)/g)].map(([, name]) => name!);
/**
 * Token'lar ve kullanıldıkları özellikler.
 * Özel değişken (`--_height`) bir ara duraktır: token'ın özelliği, o değişkenin yazıldığı yerdir (`min-block-size`).
 */
function readsOf(own: Declared[]): [string, string[]][] {
  const users = new Map<string, Set<string>>();
  for (const { property, value } of own) for (const name of variables(value)) users.set(name, (users.get(name) ?? new Set()).add(property));
  const final = (name: string, seen: string[] = []): string[] => (seen.includes(name) ? [] : [...(users.get(name) ?? [])].flatMap((property) => (property.startsWith('--') ? final(property, [...seen, name]) : [property])));
  return [...users.keys()].filter((name) => name.startsWith('--ds-')).map((name) => [name, [...new Set(final(name))].sort()]);
}

const modes: Record<Mode, ModeKey> = { light: 'light|child', dark: 'dark|child', 'light-high': 'light-high|child', 'dark-high': 'dark-high|child', adult: 'light|adult' };

export async function readLinks(brand?: string): Promise<Links> {
  const [web, native] = [new Library('web'), new Library('native')];
  // Kodu henüz yazılmamış bileşenin bağı da yoktur.
  const matrix = (JSON.parse(readFileSync(`${root}docs/bilesen-matrisi.json`, 'utf8')) as { components: { name: string; layer: 'base' | 'composite' | 'product'; web: string | null }[] }).components.filter(({ name, web: here }) => (here === null ? native : web).entry(name));
  const names = new Set(matrix.map(({ name }) => name));
  // Web'de çizilmeyen bileşenin bağları native kodundan okunur.
  const libraryOf = new Map(matrix.map((row) => [row.name, row.web === null ? native : web]));
  const pieces: Piece[] = matrix.map(({ name, layer }) => ({ id: name, name, layer, uses: libraryOf.get(name)!.read(name, false).uses }));
  for (let index = 0; index < pieces.length; index++)
    for (const id of pieces[index]!.uses) {
      if (names.has(id) || pieces.some((piece) => piece.id === id)) continue;
      const from = web.entry(id) ? web : native;
      pieces.push({ id, name: id.slice('internal/'.length), layer: 'part', uses: from.read(id, false).uses });
    }
  const screens = `${root}apps/docs/src/screens`;
  for (const { name } of readdirSync(screens, { withFileTypes: true }).filter((entry) => entry.isDirectory())) {
    const read = (file: string) => (existsSync(`${screens}/${name}/${file}`) ? readFileSync(`${screens}/${name}/${file}`, 'utf8') : '');
    // Tek platformda çizilen parçayı ekranın o platforma ait hikâyesi taşır.
    const [stories, onWeb, onPhone] = ['', '.web', '.native'].map((platform) => read(`${name}${platform}.stories.tsx`)) as [string, string, string];
    // Ekranın içe aktardığı her ad sayılır: haberi `<Toast>` değil `useToast` gösterir.
    const taken = [read(`${name}.tsx`), onWeb, onPhone].flatMap((code) => (/^import \{([^}]+)\} from '@ds\/ui';/m.exec(code)?.[1] ?? '').split(','));
    const used = new Set(taken.map((one) => web.giver(one.trim()) ?? native.giver(one.trim()) ?? '').filter((id) => names.has(id)));
    const [, id] = /^ {2}id: '([^']+)'/m.exec(stories) ?? [];
    const listed = (code: string) => [...code.matchAll(/^export const (\w+)/gm)].map(([, story]) => `${id}--${kebab(story!)}`);
    pieces.push({ id: `screen/${name}`, name: /title: 'Ekranlar\/([^']+)'/.exec(stories)?.[1] ?? name, layer: 'screen', uses: [...used].sort(), ...(id && { stories: [...listed(stories), ...listed(onWeb)] }), ...(id && onPhone && { native: listed(onPhone) }) });
  }

  const table = await loadTokens(brand ? { brand } : {});
  // Stil dosyaları içe aktarılmaz, `styles.css` ile gelir. Kural, istediği bütün sınıflar kodunda geçen parçanındır.
  const styles = globSync('*/*.css', { cwd: web.src }).flatMap((file) => declarations(readFileSync(join(web.src, file), 'utf8')));
  const idOf = new Map(table.tokens.map(({ id }) => [`--ds-${id.replaceAll('.', '-')}`, id]));
  const reads: Links['reads'] = {};
  // Token olmayan değişken (`--ds-screen-height`) uygulamanın verdiği bir ölçüdür.
  const add = (variable: string, id: string, properties: string[]) => idOf.has(variable) && (reads[idOf.get(variable)!] ??= []).push([id, properties]);
  for (const [variable, properties] of readsOf(styles.filter(({ classes }) => classes.some((list) => list.every((name) => name === 'ds-*'))))) add(variable, '*', properties);
  const spoken = new Map<string, string>();
  const own = new Map<string, Set<string>>();
  for (const { id, layer } of pieces) {
    if (layer === 'screen') continue;
    const component = names.has(id);
    const { text } = (component ? libraryOf.get(id)! : web.entry(id) ? web : native).read(id, component);
    spoken.set(id, `${text}\n${component ? native.read(id, true).text : ''}`);
    own.set(id, new Set(text.match(/\bds-[a-z][\w-]*/g) ?? []));
  }
  const usesOf = new Map(pieces.map(({ id, uses }) => [id, uses]));
  /** İçindekilerin sınıfları. `.ds-face-badge .ds-icon` rozetin kuralıdır, ikonun değil. */
  const inner = (id: string, seen = new Set<string>()): Set<string> => {
    if (!seen.has(id)) for (const next of usesOf.get(id) ?? []) inner(next, seen.add(id));
    return seen.add(id);
  };
  for (const [id, mine] of own) {
    const all = new Set([...inner(id)].flatMap((piece) => [...(own.get(piece) ?? [])]).concat([...mine]));
    const rules = styles.filter(({ classes }) => classes.some((list) => list.every((name) => all.has(name)) && list.some((name) => mine.has(name))));
    for (const [variable, properties] of readsOf(rules)) add(variable, id, properties);
  }
  // Stilde geçmeyen token kodda okunur (`t.motion.screen`) ya da yalnızca telefondaki bileşenindir. Özelliği boş kalır.
  for (const token of table.tokens) {
    if (token.layer === 'ref' || reads[token.id]) continue;
    const path = token.id.split('.').map((part) => part.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase())).join('.');
    const named = new RegExp(`\\bt\\.${path.replaceAll('.', '\\.')}\\b`);
    const found = [...spoken].filter(([, text]) => named.test(text)).map(([id]) => id);
    const home = token.layer === 'component' ? matrix.find(({ name }) => token.file === `component/${kebab(name)}.json`)?.name : undefined;
    if (found.length || home) reads[token.id] = (found.length ? found : [home!]).map((id) => [id, []]);
  }

  const turns: Links['turns'] = {};
  for (const { id, alias } of table.tokens) {
    const own = Object.entries(modes).filter(([, key]) => alias[key] !== alias[modes.light]);
    if (own.length) turns[id] = Object.fromEntries(own.map(([mode, key]) => [mode, alias[key] ?? '']));
  }
  const parts = Object.fromEntries(table.tokens.filter(({ alias, layer }) => layer !== 'ref' && !Object.values(alias).some(Boolean)).flatMap((token) => {
    const inside = insideOf(token);
    return inside.length ? [[token.id, inside]] : [];
  }));
  const moments = Object.fromEntries(matrix.map(({ name }) => [name, momentsOf(name, web, native)]));
  return { pieces, reads, turns, parts, moments };
}

const sources = new Map<string, string>();
/** Yazı ve geçiş gibi birkaç değerden kurulan token'ın içindekiler. Tek bir takma adı olmadığı için yükleyici onları vermez. */
function insideOf({ id, file }: TokenRecord): string[] {
  const path = new URL(file, tokensDir);
  if (!existsSync(path)) return [];
  if (!sources.has(file)) sources.set(file, readFileSync(path, 'utf8'));
  const own = id.split('.').reduce<unknown>((at, key) => (at as Record<string, unknown> | undefined)?.[key], JSON.parse(sources.get(file)!)) as { $value?: unknown } | undefined;
  return [...new Set([...JSON.stringify(own?.$value ?? '').matchAll(/\{([^{}"]+)\}/g)].map(([, target]) => target!))];
}
