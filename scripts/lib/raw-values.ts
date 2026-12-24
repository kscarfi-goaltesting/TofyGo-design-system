// Kodda elle yazılmış renk, ölçü ve süre arar. Bunların hepsi token'dan gelir.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { root } from './components.ts';

const css: [RegExp, string][] = [
  [/#[0-9a-f]{3,8}\b(?![-\w])/gi, 'ham renk'],
  [/\b(?:rgba?|hsla?|oklch|oklab|color-mix)\(/g, 'ham renk'],
  [/(?<![\w.-])(?!0px|1px)\d*\.?\d+(?:px|rem|em|ms|s|vh|vw|dvh|dvw)\b/g, 'ham ölçü ya da süre'],
  [/cubic-bezier\(|\bease(?:-in|-out|-in-out)?\b(?=\s*[;,)])/g, 'ham eğri'],
  [/\b(?:box-shadow|text-shadow|filter|backdrop-filter)\s*:(?!\s*none)/g, 'gölge ya da efekt yasak'],
  [/\b(?:linear|radial|conic)-gradient\(/g, 'gradyan yasak'],
  [/z-index:\s*-?\d{2,}/g, 'ham katman sırası'],
  [/--tg-ref-/g, 'ham token bileşende kullanılmaz'],
];
const code: [RegExp, string][] = [
  [/['"]#[0-9a-f]{3,8}['"]/gi, 'ham renk'],
  [/\b(?:shadowColor|shadowOffset|shadowOpacity|shadowRadius|elevation|boxShadow|textShadow\w*)\s*:/g, 'gölge yasak'],
  [/\b(?:padding|margin|gap|rowGap|columnGap|borderRadius|fontSize|lineHeight|minHeight|minWidth|width|height|top|left|right|bottom|start|end|borderWidth|duration|delay)(?:\w*)?:\s*-?(?!0\b|1\b)\d+(?:\.\d+)?\s*[,}]/g, 'ham ölçü ya da süre'],
  [/setTimeout\([^)]*,\s*\d{2,}\)/g, 'ham süre'],
];

/** Yorumlar atılır, satır numarası bozulmaz. */
const strip = (text: string) => text.replace(/\/\*[\s\S]*?\*\//g, (block) => block.replace(/[^\n]/g, ' ')).replace(/(^|\s)\/\/[^\n]*/g, (line) => line.replace(/[^\n]/g, ' '));

/** `token-dışı: neden` yazan satır atlanır; nedenini okuyan görür. */
export function rawValues(names: string[]): string[] {
  const found: string[] = [];
  for (const pkg of ['react', 'react-native'])
    for (const name of names) {
      const folder = `packages/${pkg}/src/${name}`;
      if (!existsSync(root + folder)) continue;
      for (const file of readdirSync(root + folder)) {
        if (!/\.(css|tsx?)$/.test(file) || file.includes('.test.')) continue;
        const source = readFileSync(`${root}${folder}/${file}`, 'utf8');
        const lines = source.split('\n');
        for (const [index, line] of strip(source).split('\n').entries()) {
          if (/token-dışı:/.test(`${lines[index - 1] ?? ''}${lines[index]}`)) continue;
          for (const [pattern, what] of file.endsWith('.css') ? css : code) for (const [match] of line.matchAll(pattern)) found.push(`${folder}/${file}:${index + 1}  ${what}: ${match}`);
        }
      }
    }
  return found;
}
