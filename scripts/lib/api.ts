// Prop tablolarını tiplerden okur: ad, tip, varsayılan, açıklama. Elle yazılan tablo yok.
// Storybook, kitap, llms.txt ve MCP sunucusu aynı sonucu kullanır.
import { existsSync, readFileSync } from 'node:fs';
import ts from 'typescript';
import { components, root } from './components.ts';

export interface PropApi {
  name: string;
  /** Okunur tip: `'sm' | 'md'`, `() => void`. */
  type: string;
  /** Seçenekler sayılıysa hepsi. */
  values?: string[];
  required?: true;
  /** Kod olarak: `'md'`. Kitleye göre değişiyorsa `child 'lg', adult 'md'`. */
  default?: string;
  text: string;
  /** Yalnızca yetişkin ekranında. */
  adult?: true;
  /** Yalnızca bir platformda bulunuyorsa hangisi. */
  only?: 'web' | 'native';
}
export interface TypeApi {
  /** Bileşenin ya da yardımcı tipin adı. */
  name: string;
  text: string;
  props: PropApi[];
}
export interface ComponentApi {
  name: string;
  /** Dosyadaki bileşenler: ListItem dosyasında List ve ListItem. */
  parts: TypeApi[];
  /** Prop'larda geçen yardımcı tipler: TabItem, ToastContent. */
  types: TypeApi[];
  /** Stilin okuduğu token değişkenleri: `--ds-button-fill-primary`. */
  vars: string[];
}

const clean = (text: string) =>
  text
    .replace(/\s+/g, ' ')
    .replace(/ \| undefined$/, '')
    .replace(/^\((\([^()]*\) => [^()]*)\)$/, '$1');

const comment = (symbol: ts.Symbol, checker: ts.TypeChecker) => ts.displayPartsToString(symbol.getDocumentationComment(checker)).replace(/\s*\n\s*/g, ' ').trim();
const hasTag = (symbol: ts.Symbol, tag: string) => symbol.getJsDocTags().some(({ name }) => name === tag);
/** `@default` etiketi: varsayılanı kitle ya da içteki parça belirliyorsa imzadan okunamaz, tipte yazılır. */
const written = (symbol: ts.Symbol) => ts.displayPartsToString(symbol.getJsDocTags().find(({ name }) => name === 'default')?.text).trim();

function readCore(): Map<string, { source: ts.SourceFile; checker: ts.TypeChecker }> {
  const { config } = ts.readConfigFile(`${root}tsconfig.base.json`, (path) => readFileSync(path, 'utf8')) as { config: { compilerOptions: object } };
  const { options } = ts.convertCompilerOptionsFromJson(config.compilerOptions, root);
  const program = ts.createProgram([`${root}packages/core/src/index.ts`], options);
  const checker = program.getTypeChecker();
  return new Map(components.map(({ name }) => [name, { source: program.getSourceFile(`${root}packages/core/src/components/${name}.ts`)!, checker }]));
}

/** Bileşenin kendi dosyasındaki tip ve varsayılanlar. Tip denetimi gerekmez, yalnızca yazılana bakılır. */
interface Implementation {
  exported: Set<string>;
  /** Props nesnesini ya da kalanını olduğu gibi başka bir parçaya veren bileşenler. */
  forwards: Set<string>;
  defaults: Map<string, Map<string, string>>;
  own: Map<string, PropApi[]>;
}

const parse = (path: string) => ts.createSourceFile(path, readFileSync(root + path, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

const memberApi = (member: ts.TypeElement, only: 'web' | 'native'): PropApi | null => {
  if (!ts.isPropertySignature(member) || !member.type) return null;
  const docs = ts.getJSDocCommentsAndTags(member).filter(ts.isJSDoc);
  return {
    name: member.name.getText(),
    type: clean(member.type.getText()),
    ...(member.questionToken ? {} : { required: true as const }),
    text: docs.map((doc) => ts.getTextOfJSDocComment(doc.comment) ?? '').join(' ').replace(/\s*\n\s*/g, ' '),
    only,
  };
};

const membersOf = (source: ts.SourceFile, only: 'web' | 'native') => {
  const found = new Map<string, { props: PropApi[]; bases: { name: string; target: string | undefined }[] }>();
  for (const node of source.statements) {
    if (!ts.isInterfaceDeclaration(node)) continue;
    found.set(node.name.text, {
      props: node.members.map((member) => memberApi(member, only)).filter((prop) => prop !== null),
      // Son tip bağımsız değişkeni öğenin kendisidir: WebProps<HTMLButtonElement>.
      bases: node.heritageClauses?.flatMap((clause) => clause.types.map((type) => ({ name: type.expression.getText(), target: type.typeArguments?.at(-1)?.getText() }))) ?? [],
    });
  }
  return found;
};

const shared = {
  web: membersOf(parse('packages/react/src/internal/web-props.ts'), 'web'),
  native: membersOf(parse('packages/react-native/src/internal/native-props.ts'), 'native'),
};

const inherited = (platform: 'web' | 'native', base: string, target = platform === 'web' ? 'HTMLElement' : 'HostInstance'): PropApi[] =>
  (shared[platform].get(base)?.props ?? []).map((prop) => ({ ...prop, type: prop.type.replace(/<(?:Element|Target)>/, `<${target}>`).replace('StyleProp<Style>', 'StyleProp<ViewStyle>') }));

function readImplementation(name: string, platform: 'web' | 'native'): Implementation | null {
  const path = `packages/${platform === 'web' ? 'react' : 'react-native'}/src/${name}/${name}.tsx`;
  if (!existsSync(root + path)) return null;
  const source = parse(path);
  const exported = new Set<string>();
  const forwards = new Set<string>();
  const defaults: Implementation['defaults'] = new Map();
  const own: Implementation['own'] = new Map();
  for (const [type, { props, bases }] of membersOf(source, platform)) own.set(type, [...props, ...bases.flatMap(({ name: base, target }) => inherited(platform, base, target))]);

  const readDefaults = (component: string, pattern: ts.ObjectBindingPattern) => {
    const values = defaults.get(component) ?? new Map<string, string>();
    for (const element of pattern.elements) {
      if (element.dotDotDotToken) forwards.add(component);
      else if (element.initializer) values.set((element.propertyName ?? element.name).getText(), element.initializer.getText());
    }
    defaults.set(component, values);
  };
  const visit = (component: string, fn: ts.FunctionLikeDeclaration) => {
    const [first] = fn.parameters;
    if (!first) return;
    if (ts.isObjectBindingPattern(first.name)) return readDefaults(component, first.name);
    const props = first.name.getText();
    forwards.add(component);
    ts.forEachChild(fn.body!, function walk(node) {
      if (ts.isVariableDeclaration(node) && node.initializer?.getText() === props && ts.isObjectBindingPattern(node.name)) readDefaults(component, node.name);
      if (!ts.isFunctionLike(node)) ts.forEachChild(node, walk);
    });
  };
  for (const node of source.statements) {
    if (!ts.canHaveModifiers(node) || !ts.getModifiers(node)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) continue;
    if (ts.isFunctionDeclaration(node) && node.name) {
      exported.add(node.name.text);
      visit(node.name.text, node);
    }
    if (ts.isVariableStatement(node)) for (const { name: id } of node.declarationList.declarations) exported.add(id.getText());
  }
  return { exported, forwards, defaults, own };
}

/** Seçeneklerin yazıldığı sıra: `sm, md, lg`. Derleyici birleşimi kendi sırasıyla verir. */
function writtenOrder(node: ts.Node, checker: ts.TypeChecker, found: string[] = []): string[] {
  const follow = (name: ts.Node) => {
    let symbol = checker.getSymbolAtLocation(name);
    if (symbol && symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
    const declaration = symbol?.declarations?.[0];
    if (declaration && ts.isTypeAliasDeclaration(declaration)) writtenOrder(declaration.type, checker, found);
    if (declaration && ts.isVariableDeclaration(declaration) && declaration.initializer) writtenOrder(declaration.initializer, checker, found);
  };
  const walk = (child: ts.Node): void => {
    if (ts.isStringLiteral(child)) found.push(`'${child.text}'`);
    else if (ts.isTypeReferenceNode(child)) follow(child.typeName);
    else if (ts.isTypeQueryNode(child)) follow(child.exprName);
    ts.forEachChild(child, walk);
  };
  walk(node);
  return found;
}

/** Kısa ve okunur tip. Sayılı seçenekler tek tek yazılır. */
function typeOf(symbol: ts.Symbol, checker: ts.TypeChecker): Pick<PropApi, 'type' | 'values'> {
  const declaration = symbol.valueDeclaration as ts.PropertySignature | undefined;
  const type = checker.getNonNullableType(checker.getTypeOfSymbol(symbol));
  if (type.isUnion() && type.types.length > 1 && type.types.every((part) => part.isStringLiteral() || part.isNumberLiteral())) {
    const values = type.types.map((part) => (part as ts.LiteralType).value as string | number).map((value) => (typeof value === 'string' ? `'${value}'` : String(value)));
    if (declaration?.type) {
      const order = writtenOrder(declaration.type, checker);
      values.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    }
    return { type: values.join(' | '), values };
  }
  const written = declaration?.type?.getText();
  return { type: clean(written ?? checker.typeToString(type, undefined, ts.TypeFormatFlags.NoTruncation)) };
}

function propsOf(type: ts.Type, checker: ts.TypeChecker): PropApi[] {
  return type.getProperties().map((symbol) => ({
    name: symbol.name,
    ...typeOf(symbol, checker),
    ...(symbol.flags & ts.SymbolFlags.Optional ? {} : { required: true as const }),
    ...(written(symbol) ? { default: written(symbol) } : {}),
    text: comment(symbol, checker),
    ...(hasTag(symbol, 'adult') ? { adult: true as const } : {}),
  }));
}

/** Prop tiplerinde adı geçen kendi tiplerimiz. Başka paketten gelen (ReactNode, IconData) atlanır. */
function helpers(from: ts.Node, checker: ts.TypeChecker, seen: Map<string, TypeApi>): void {
  ts.forEachChild(from, function walk(node) {
    if (ts.isTypeReferenceNode(node) && ts.isIdentifier(node.typeName)) {
      let symbol = checker.getSymbolAtLocation(node.typeName);
      if (symbol && symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
      const declaration = symbol?.declarations?.[0];
      if (symbol && declaration && declaration.getSourceFile().fileName.includes('/packages/core/src/') && !seen.has(symbol.name)) {
        if (ts.isInterfaceDeclaration(declaration) && !symbol.name.endsWith('Props')) {
          seen.set(symbol.name, { name: symbol.name, text: comment(symbol, checker), props: propsOf(checker.getDeclaredTypeOfSymbol(symbol), checker) });
          helpers(declaration, checker, seen);
        } else if (ts.isTypeAliasDeclaration(declaration)) {
          const type = checker.getDeclaredTypeOfSymbol(symbol);
          const literal = type.isUnion() ? type.types.every((part) => part.flags & (ts.TypeFlags.StringLiteral | ts.TypeFlags.NumberLiteral)) : !(type.flags & ts.TypeFlags.Object);
          if (!literal) {
            if (!type.isUnion() && type.getCallSignatures().length === 0 && type.getProperties().length > 0) seen.set(symbol.name, { name: symbol.name, text: comment(symbol, checker), props: propsOf(type, checker) });
            helpers(declaration, checker, seen);
          }
        }
      }
    }
    ts.forEachChild(node, walk);
  });
}

function read(name: string, { source, checker }: { source: ts.SourceFile; checker: ts.TypeChecker }): ComponentApi {
  const web = readImplementation(name, 'web');
  const native = readImplementation(name, 'native');
  const parts: TypeApi[] = [];
  const types = new Map<string, TypeApi>();
  for (const node of source.statements) {
    if (!ts.isInterfaceDeclaration(node) || !node.name.text.endsWith('Props')) continue;
    const symbol = checker.getSymbolAtLocation(node.name)!;
    const part = node.name.text.replace(/Props$/, '');
    const props = propsOf(checker.getDeclaredTypeOfSymbol(symbol), checker);
    for (const prop of props) {
      const value = web?.defaults.get(part)?.get(prop.name) ?? native?.defaults.get(part)?.get(prop.name);
      if (value) prop.default = value;
    }
    const known = new Set(props.map((prop) => prop.name));
    for (const implementation of [web, native]) for (const prop of implementation?.own.get(node.name.text) ?? []) if (!known.has(prop.name) || prop.only) props.push(prop);
    // Zorunlular başta, geri kalanı yazıldığı sırada; platforma özgü olanlar sonda.
    const rank = (prop: PropApi) => (prop.only ? 2 : prop.required ? 0 : 1);
    parts.push({ name: part, text: comment(symbol, checker), props: props.map((prop, index) => ({ prop, index })).sort((a, b) => rank(a.prop) - rank(b.prop) || a.index - b.index).map(({ prop }) => prop) });
    helpers(node, checker, types);
  }
  const css = `${root}packages/react/src/${name}/${name}.css`;
  const vars = existsSync(css) ? [...new Set(readFileSync(css, 'utf8').match(/--ds-[\w-]+/g))].sort() : [];
  return { name, parts: parts.sort((a, b) => Number(b.name === name) - Number(a.name === name)), types: [...types.values()], vars };
}

export function readApi(names = components.map((c) => c.name)): Record<string, ComponentApi> {
  const core = readCore();
  return Object.fromEntries(names.map((name) => [name, read(name, core.get(name)!)]));
}

/** Eski seçenekler kitapta ve yapay zekâ dosyalarında seçilecekler arasında durmaz, prop'un sözünde yerine ne yazılacağı durur. Kod onları çalıştırmayı sürdürür. */
export const withoutRetired = (api: ComponentApi, retired: Record<string, Record<string, string>> = {}): ComponentApi => ({
  ...api,
  parts: api.parts.map((part) => ({
    ...part,
    props: part.props.map((prop) => {
      const old = retired[prop.name];
      if (!old || !prop.values) return prop;
      const values = prop.values.filter((value) => !(value.replaceAll("'", '') in old));
      return { ...prop, values, type: values.join(' | '), text: [prop.text, ...Object.entries(old).map(([was, now]) => `\`${was}\` eskidir, yerine \`${now}\` yazın.`)].filter(Boolean).join(' ') };
    }),
  })),
});

/**
 * İki kütüphane aynı mı? Aynı prop'un varsayılanı farklıysa ya da ortak bir prop bir platformda hiç okunmuyorsa yazar.
 */
export function parity(names = components.map((c) => c.name)): string[] {
  const problems: string[] = [];
  const core = readCore();
  for (const { name, web: onWeb, native: onNative } of components.filter((c) => names.includes(c.name))) {
    const web = onWeb ? readImplementation(name, 'web') : null;
    const native = onNative ? readImplementation(name, 'native') : null;
    const { source, checker } = core.get(name)!;
    for (const node of source.statements) {
      if (!ts.isInterfaceDeclaration(node) || !node.name.text.endsWith('Props')) continue;
      const part = node.name.text.replace(/Props$/, '');
      if (web && native) {
        if (web.exported.has(part) !== native.exported.has(part)) problems.push(`${part}: yalnızca ${web.exported.has(part) ? 'web' : 'native'} kütüphanesinde var`);
        const a = web.defaults.get(part);
        const b = native.defaults.get(part);
        for (const key of new Set([...(a?.keys() ?? []), ...(b?.keys() ?? [])])) {
          const left = a?.get(key);
          const right = b?.get(key);
          if (left && right && left !== right) problems.push(`${part}.${key}: web'de ${left}, native'de ${right}`);
        }
      }
      for (const [platform, implementation] of [['web', web], ['native', native]] as const) {
        if (!implementation || implementation.forwards.has(part)) continue;
        const code = readFileSync(`${root}packages/${platform === 'web' ? 'react' : 'react-native'}/src/${name}/${name}.tsx`, 'utf8');
        for (const symbol of checker.getDeclaredTypeOfSymbol(checker.getSymbolAtLocation(node.name)!).getProperties()) {
          if (!new RegExp(`\\b${symbol.name}\\b`).test(code) && !comment(symbol, checker).startsWith(platform === 'web' ? 'Yalnızca native' : 'Yalnızca web')) problems.push(`${part}.${symbol.name}: ${platform} kütüphanesinde okunmuyor`);
        }
      }
    }
  }
  return problems;
}

/** Açıklaması ya da boyunun varsayılanı yazılmamış prop'lar. Belgedeki tablo ve düzenleyicideki ipucu buradan gelir. */
export function undescribed(names = components.map((c) => c.name)): string[] {
  const missing = (prop: PropApi) => [!prop.text?.trim() && 'açıklaması yok', prop.name === 'size' && !prop.required && !prop.default && 'verilmezse hangi boy çizilir, yazmıyor (@default)'].filter(Boolean);
  return Object.values(readApi(names)).flatMap(({ name, parts }) => parts.flatMap((part) => part.props.flatMap((prop) => missing(prop).map((what) => `${part.name === name ? name : `${name} › ${part.name}`}.${prop.name}: ${what}`))));
}

if (import.meta.main) {
  const names = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
  if (process.argv.includes('--parity')) {
    const problems = parity(names.length ? names : undefined);
    console.log(problems.length ? problems.join('\n') : 'İki kütüphane aynı prop ve varsayılanları kullanıyor.');
    process.exitCode = problems.length ? 1 : 0;
  } else if (process.argv.includes('--described')) {
    const problems = undescribed(names.length ? names : undefined);
    console.log(problems.length ? problems.join('\n') : 'Her prop açıklanmış.');
    process.exitCode = problems.length ? 1 : 0;
  } else console.log(JSON.stringify(readApi(names.length ? names : undefined), null, 2));
}
