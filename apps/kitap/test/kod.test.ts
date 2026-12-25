import { globSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { brand } from '@ds/brand';
import { neutralWith } from '../../../packages/brand/src/branded.ts';

/**
 * Kitaptaki her kod parçası kütüphanenin gerçek tipleriyle denetlenir: olmayan prop, yanlış değer, kaldırılmış ad.
 * Parça kendi sayfasında kısadır; anmadığı kütüphane adları içe aktarılmış, uygulamanın değerleri (`question`, `next`) var sayılır.
 */
const root = new URL('../../../', import.meta.url).pathname;
type Platform = 'web' | 'native';
interface Piece { at: string; platform: Platform; code: string }

const neutral = neutralWith(brand);
const pieces = globSync('kitap/**/*.md', { cwd: root }).sort().flatMap((file): Piece[] => {
  const text = readFileSync(root + file, 'utf8');
  return [...text.matchAll(/^```(?:tsx|ts|jsx)\n([\s\S]*?)\n```/gm)].map((match) => {
    const before = text.slice(0, match.index);
    const tab = [...before.matchAll(/\{% (?:tab title="([^"]+)"|endtabs) %\}/g)].at(-1)?.[1] ?? '';
    const native = /from '(?:[^']*react-native[^']*|expo[^']*)'|\/native'/.test(match[1]!) || /Native|Expo/.test(tab);
    return { at: `${file}:${before.split('\n').length + 1}`, platform: native ? 'native' : 'web', code: neutral(match[1]!) };
  });
});

const read = (path: string) => ts.sys.readFile(path);
const { config } = ts.readConfigFile(`${root}tsconfig.base.json`, read);
const base = ts.parseJsonConfigFileContent(config, ts.sys, root).options;
const home: Record<Platform, string> = { web: `${root}apps/docs/src/kitap/`, native: `${root}apps/mobile/src/kitap/` };
/** Parçanın içe aktarmadan andığı adlar buradan gelir. */
const sources: Record<Platform, string[]> = {
  web: ['@ds/react', '@ds/icons', '@ds/art', 'react'],
  native: ['@ds/react-native', '@ds/icons', '@ds/art/native', 'react', 'react-native'],
};

/** Yan yana duran JSX parçaları tek köke girer. Yalnızca açılış etiketini gösteren parça kapanır. */
function whole(code: string): string {
  const parts: { view: boolean; lines: string[] }[] = [{ view: false, lines: [] }];
  for (const line of code.split('\n')) {
    const last = parts.at(-1)!;
    if (last.view ? /^(?:const|function|export|import|type|interface)\b/.test(line) : line.startsWith('<')) parts.push({ view: !last.view, lines: [line] });
    else last.lines.push(line);
  }
  const text = parts.map(({ view, lines }, i) => {
    if (!view) return lines.join('\n');
    const [, opened] = (lines.length === 1 && /^<(\w+)[^<]*[^/]>$/.exec(lines[0]!)) || [];
    return `export const view${i} = (<>\n${lines.map((line) => line.replace(/^(<\/[\w.]+>|\/>|<.*\/>|<.*<\/[\w.]+>);$/, '$1')).join('\n')}${opened ? `{null}</${opened}>` : ''}\n</>);`;
  });
  return [...text, 'export {};'].join('\n');
}

function check(platform: Platform): string[] {
  const own = pieces.filter((piece) => piece.platform === platform);
  const options: ts.CompilerOptions = { ...base, noUnusedLocals: false, noUnusedParameters: false, noImplicitAny: false, isolatedModules: false, verbatimModuleSyntax: false, types: ['node', 'vite/client'], ...(platform === 'native' && { customConditions: ['react-native'], types: ['node'], lib: ['lib.es2022.d.ts'] }) };
  const files = new Map<string, string>();
  const host = ts.createCompilerHost(options);
  const { getSourceFile, fileExists, readFile } = host;
  host.fileExists = (path) => files.has(path) || fileExists(path);
  host.readFile = (path) => files.get(path) ?? readFile(path);
  host.getSourceFile = (path, ...rest) => (files.has(path) ? ts.createSourceFile(path, files.get(path)!, ts.ScriptTarget.ES2022, true, ts.ScriptKind.TSX) : getSourceFile(path, ...rest));
  // Kütüphanenin paketi örnek uygulamada kurulu olmayabilir; o zaman öbür uygulamadan bulunur.
  const homes = [home[platform], `${root}packages/react-native/src/`, `${root}apps/docs/src/`, `${root}apps/kitap/src/`];
  host.resolveModuleNameLiterals = (literals, from, redirected, settings) =>
    literals.map(({ text }) => {
      const places = files.has(from) ? homes.map((folder) => `${folder}yer.tsx`) : [from];
      return places.map((place) => ts.resolveModuleName(text, place, settings, host, undefined, redirected)).find(({ resolvedModule }) => resolvedModule) ?? { resolvedModule: undefined };
    });

  // Önce kütüphanelerin dışa açtığı adlar okunur.
  const index = `${home[platform]}adlar.tsx`;
  files.set(index, sources[platform].map((source, i) => `import * as m${i} from '${source}';\nexport { m${i} };`).join('\n'));
  const first = ts.createProgram([index], options, host);
  const checker = first.getTypeChecker();
  const names = new Map<string, string>();
  for (const statement of first.getSourceFile(index)!.statements) {
    if (!ts.isImportDeclaration(statement)) continue;
    const symbol = checker.getSymbolAtLocation(statement.moduleSpecifier);
    assert.ok(symbol, `${(statement.moduleSpecifier as ts.StringLiteral).text} bulunamadı`);
    for (const { name } of checker.getExportsOfModule(symbol)) if (!names.has(name)) names.set(name, (statement.moduleSpecifier as ts.StringLiteral).text);
  }

  const heads = new Map<string, number>();
  own.forEach(({ code }, i) => {
    const used = new Set(code.match(/\b[A-Za-z]\w*\b/g));
    const said = new Set([...code.matchAll(/\b(?:const|let|function|class|type|interface)\s+(\w+)/g), ...code.matchAll(/\b(?:const|let)\s+[{[]([^}\]]+)[}\]]/g), ...code.matchAll(/import\s+(?:type\s+)?([^;]+?)\s+from/g)].flatMap(([, list]) => list!.match(/\w+/g) ?? []));
    const missing = [...names].filter(([name]) => used.has(name) && !said.has(name));
    const head = missing.map(([name, source]) => `import { ${name} } from '${source}';`).join(' ');
    const path = `${home[platform]}parca-${i}.tsx`;
    files.set(path, `${head}\n${whole(code)}`);
    heads.set(path, i);
  });
  const program = ts.createProgram([...heads.keys()], options, host, first);
  const problems: string[] = [];
  for (const [path, i] of heads) {
    const source = program.getSourceFile(path)!;
    for (const { code, messageText, start = 0 } of [...program.getSyntacticDiagnostics(source), ...program.getSemanticDiagnostics(source)]) {
      const message = ts.flattenDiagnosticMessageText(messageText, ' ');
      const name = /Cannot find name '(\w+)'|No value exists in scope for the shorthand property '(\w+)'/.exec(message)?.slice(1).find(Boolean);
      // Uygulamanın kendi değeri küçük harfle başlar. Büyük harfli ad ya da kanca kütüphanede yoksa kusurdur; `App` uygulamanın köküdür.
      if (name && (name === 'App' || !/^(?:[A-Z]|use[A-Z])/.test(name))) continue;
      // Uygulamanın kendi dosyaları: `./` ya da `@/`.
      if (/Cannot find module (?:'(?:\.{1,2}|@)\/|or type declarations for side-effect import of '[^']+\.css')/.test(message)) continue;
      problems.push(`${own[i]!.at} (${source.getLineAndCharacterOfPosition(start).line}. satır) TS${code}: ${message.slice(0, 260)}`);
    }
  }
  return problems;
}

for (const platform of ['web', 'native'] as const)
  test(`kitaptaki kod kütüphanenin tipleriyle derlenir: ${platform}`, () => {
    assert.ok(pieces.filter((piece) => piece.platform === platform).length > 100);
    assert.deepEqual(check(platform), []);
  });
