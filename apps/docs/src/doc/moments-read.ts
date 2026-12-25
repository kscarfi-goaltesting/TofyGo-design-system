// Bileşenin istediği ses ve titreşim anları koddan okunur: `moment('select')`, `usePress({ moment })`, `<Choice moment=…>`.
// Yalnızca derlemede koşar (`links.ts`).
import ts from 'typescript';
import { momentNames } from '@ds/brand/names';

/** Bir bildirimin istediği anlar. */
export interface Asks {
  names: string[];
  /** İstek var ama anın adı koddan çıkmıyor: bileşenin prop değerlerinden aranır. */
  open: boolean;
  /** Anı söylenmeden kullanılan araçlar (`usePress`, `Choice`): kendi varsayılanlarını isterler. */
  tools: string[];
  /** Bu aracın varsayılanı. */
  usual?: string | undefined;
}

const isMoment = (name: string) => (momentNames as readonly string[]).includes(name);
export const momentsIn = (text: string) => momentNames.filter((name) => new RegExp(`['"]${name}['"]`).test(text));
export const inOrder = (names: Iterable<string>) => { const all = new Set(names); return momentNames.filter((name) => all.has(name)); };

const nameOf = (node: ts.Node | undefined) => (node && (ts.isIdentifier(node) || ts.isStringLiteral(node)) ? node.text : undefined);
const has = (list: Iterable<ts.Node & { name?: ts.Node }>) => [...list].some((entry) => nameOf(entry.name) === 'moment');

export function asksOf(root: ts.Node, toolsOf: (name: string) => string[]): Asks {
  const names = new Set<string>();
  const tools = new Set<string>();
  /** Anı dışarıdan alan parametre. İstek, onu verenindir. */
  const given = new Set<string>();
  /** Parametrenin tipinde yazan değerler: `(now: 'correct' | 'not-yet') => …`. */
  const typed = new Map<string, string[]>();
  /** `useRef(moment)`: sonradan `x.current('notice')` ile istenir. */
  const kept = new Set<string>();
  let open = false;
  let usual: string | undefined;

  const take = (value: ts.Node | undefined): void => {
    if (!value) return;
    if (ts.isStringLiteralLike(value)) names.add(value.text);
    else if (ts.isTemplateExpression(value)) for (const name of momentNames.filter((each) => each.startsWith(value.head.text))) names.add(name);
    else if (ts.isConditionalExpression(value)) [value.whenTrue, value.whenFalse].forEach(take);
    else if (ts.isBinaryExpression(value)) (value.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken ? [value.right] : [value.left, value.right]).forEach(take);
    else if (ts.isParenthesizedExpression(value) || ts.isAsExpression(value) || ts.isJsxExpression(value)) take(value.expression);
    else if (ts.isIdentifier(value) && value.text !== 'undefined' && !given.has(value.text)) {
      const values = typed.get(value.text) ?? [];
      values.forEach((name) => names.add(name));
      open ||= values.length === 0;
    }
  };
  const asks = (callee: ts.Expression): boolean => {
    if (ts.isIdentifier(callee)) return callee.text === 'moment';
    if (!ts.isPropertyAccessExpression(callee)) return false;
    return callee.name.text === 'moment' || (callee.name.text === 'current' && ts.isIdentifier(callee.expression) && kept.has(callee.expression.text));
  };
  // Önce adlar toplanır: çağrı, bildirimden önce de yazılmış olabilir.
  const learn = (node: ts.Node): void => {
    if (ts.isBindingElement(node) && nameOf(node.propertyName ?? node.name) === 'moment' && ts.isParameter(node.parent.parent)) {
      given.add(nameOf(node.name)!);
      if (node.initializer && ts.isStringLiteral(node.initializer)) usual = node.initializer.text;
    }
    if (ts.isParameter(node) && node.type && ts.isIdentifier(node.name)) typed.set(node.name.text, momentsIn(node.type.getText()));
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && /^useRef\(moment\)$/.test(node.initializer?.getText() ?? '')) kept.add(node.name.text);
    ts.forEachChild(node, learn);
  };
  const walk = (node: ts.Node): void => {
    if (ts.isCallExpression(node)) {
      if (asks(node.expression)) take(node.arguments[0]);
      const [options] = node.arguments;
      if (ts.isIdentifier(node.expression) && (!options || (ts.isObjectLiteralExpression(options) && !has(options.properties)))) toolsOf(node.expression.text).forEach((id) => tools.add(id));
    }
    if (ts.isPropertyAssignment(node) && nameOf(node.name) === 'moment') take(node.initializer);
    if (ts.isJsxAttribute(node) && nameOf(node.name) === 'moment') take(node.initializer);
    if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && ts.isIdentifier(node.tagName) && !has(node.attributes.properties)) toolsOf(node.tagName.text).forEach((id) => tools.add(id));
    ts.forEachChild(node, walk);
  };
  learn(root);
  walk(root);
  return { names: [...names].filter(isMoment), open, tools: [...tools], usual };
}
