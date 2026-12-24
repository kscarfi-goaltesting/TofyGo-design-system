// Bileşen kaynağında elle yazılmış renk, ölçü, süre ve yasak görünüşü listeler. Kuralların kendisi packages/lint içindedir.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { checkCode } from '@tofygo/lint/check';
import { root } from './components.ts';

const rules = new Set(['no-raw-value', 'no-forbidden-style', 'known-token']);
const labels: [RegExp, string][] = [
  [/^Raw color/, 'ham renk'],
  [/^Raw (?:size|breakpoint)/, 'ham ölçü ya da süre'],
  [/^Raw easing/, 'ham eğri'],
  [/^Raw stacking/, 'ham katman sırası'],
  [/^Raw font/, 'ham yazı tipi'],
  [/^Gradients/, 'gradyan yasak'],
  [/is a raw token/, 'ham token bileşende kullanılmaz'],
  [/not a TofyGo token/, 'böyle bir token yok'],
  [/./, 'gölge ya da efekt yasak'],
];

/** `token-dışı: neden` yazan satır atlanır; nedenini okuyan görür. */
export async function rawValues(names: string[]): Promise<string[]> {
  const files = ['react', 'react-native']
    .flatMap((pkg) => names.map((name) => `packages/${pkg}/src/${name}`))
    .filter((folder) => existsSync(root + folder))
    .flatMap((folder) => readdirSync(root + folder).map((file) => `${folder}/${file}`))
    .filter((file) => /\.(css|tsx?)$/.test(file) && !file.includes('.test.'));
  const found = await Promise.all(
    files.map(async (file) => {
      const findings = await checkCode(readFileSync(root + file, 'utf8'), { filename: file, preset: 'system' });
      return findings.filter(({ rule }) => rules.has(rule)).map(({ line, message, match }) => `${file}:${line}  ${labels.find(([pattern]) => pattern.test(message))![1]}: ${match}`);
    }),
  );
  return found.flat();
}
